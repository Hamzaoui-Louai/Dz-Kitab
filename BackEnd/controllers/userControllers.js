import * as z from "zod";
import prisma from "../prisma/prismaClient.js";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const updateInfoSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters"),
  bio: z.string().optional(),
});

const updateEmailSchema = z.object({
  email: z.string().email("Invalid email"),
});

// Helper to extract Cloudinary public_id from URL
function extractCloudinaryPublicId(url) {
  if (!url) return null;
  const match = url.match(/\/upload\/(?:v\d+\/)?(.+?)\.(?:jpg|jpeg|png|gif|webp)/i);
  return match ? match[1] : null;
}

// ===== READ =====
export async function getAllUserInfo(req, res) {
  try {
    const user = await prisma.users.findUnique({
      where: { id: req.tokenUserId },
      select: { fullName: true, bio: true, profilePictureLink: true },
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    console.error("Error in getAllUserInfo:", error);
    res.status(500).json({ message: "Server error" });
  }
}

export async function getUserPrivateInfo(req, res) {
  try {
    const user = await prisma.users.findUnique({
      where: { id: req.tokenUserId },
      select: { email: true },
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    console.error("Error in getUserPrivateInfo:", error);
    res.status(500).json({ message: "Server error" });
  }
}

export async function getUserPfp(req, res) {
  try {
    const user = await prisma.users.findUnique({
      where: { id: req.tokenUserId },
      select: { profilePictureLink: true },
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    console.error("Error in getUserPfp:", error);
    res.status(500).json({ message: "Server error" });
  }
}

// ===== UPDATE =====
export async function editUserInfo(req, res) {
  try {
    const parsed = updateInfoSchema.safeParse(req.body);
    if (!parsed.success)
      return res.status(400).json({ message: "Validation error", errors: parsed.error.errors });

    const updatedUser = await prisma.users.update({
      where: { id: req.tokenUserId },
      data: parsed.data,
      select: { fullName: true, bio: true },
    });
    res.json(updatedUser);
  } catch (error) {
    console.error("Error in editUserInfo:", error);
    res.status(500).json({ message: "Server error" });
  }
}

export async function editUserEmail(req, res) {
  try {
    const parsed = updateEmailSchema.safeParse(req.body);
    if (!parsed.success)
      return res.status(400).json({ message: "Validation error", errors: parsed.error.errors });

    const updatedUser = await prisma.users.update({
      where: { id: req.tokenUserId },
      data: { email: parsed.data.email, isVerified: false },
      select: { email: true, isVerified: true },
    });

    res.json({ message: "Email updated. Please verify your new email.", ...updatedUser });
  } catch (error) {
    console.error("Error in editUserEmail:", error);
    if (error.code === "P2002") return res.status(409).json({ message: "Email already in use" });
    res.status(500).json({ message: "Server error" });
  }
}

export async function editUserPfp(req, res) {
  let uploadResult = null;
  try {
    if (!req.file) return res.status(400).json({ message: "No image provided" });
    if (!["image/jpeg", "image/png", "image/webp"].includes(req.file.mimetype) || req.file.size > 5 * 1024 * 1024) {
      return res.status(400).json({ message: "Invalid file: must be JPEG/PNG/WebP under 5MB" });
    }

    const user = await prisma.users.findUnique({
      where: { id: req.tokenUserId },
      select: { profilePictureLink: true, profilePicturePublicId: true },
    });
    if (!user) return res.status(404).json({ message: "User not found" });

    const oldPublicId = user.profilePicturePublicId || extractCloudinaryPublicId(user.profilePictureLink);

    // Upload new image
    uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder: "profile_pictures", public_id: `user_${req.tokenUserId}_pfp`, overwrite: true, invalidate: true },
        (err, result) => (err ? reject(err) : resolve(result))
      ).end(req.file.buffer);
    });

    const updatedUser = await prisma.users.update({
      where: { id: req.tokenUserId },
      data: { profilePictureLink: uploadResult.secure_url, profilePicturePublicId: uploadResult.public_id },
      select: { profilePictureLink: true },
    });

    // Delete old image
    if (oldPublicId && oldPublicId !== uploadResult.public_id) {
      cloudinary.uploader.destroy(oldPublicId).catch((err) => {
        console.warn("Failed to delete old Cloudinary image:", err.message);
      });
    }

    res.json({ message: "Profile picture updated successfully", profilePictureLink: updatedUser.profilePictureLink });
  } catch (error) {
    console.error("Error in editUserPfp:", error);
    // Rollback Cloudinary if DB update failed
    if (uploadResult?.public_id) {
      cloudinary.uploader.destroy(uploadResult.public_id).catch((err) => {
        console.warn("Rollback failed for Cloudinary image:", err.message);
      });
    }
    res.status(500).json({ message: "Server error" });
  }
}

// ===== DELETE =====
export async function deleteUser(req, res) {
  try {
    const user = await prisma.users.findUnique({
      where: { id: req.tokenUserId },
      select: { profilePicturePublicId: true },
    });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Fetch announcement pictures for cleanup (cascades handle DB relations)
    const announcementPics = await prisma.announcementPictures.findMany({
      where: { announcement: { userId: req.tokenUserId } },
      select: { announcementPicturePublicId: true },
    });

    // Delete user (Prisma cascades handle related DB records)
    await prisma.users.delete({ where: { id: req.tokenUserId } });

    // Cleanup Cloudinary (async, non-blocking)
    if (user.profilePicturePublicId) {
      cloudinary.uploader.destroy(user.profilePicturePublicId).catch((err) => {
        console.warn("Failed to delete user PFP:", err.message);
      });
    }
    announcementPics.forEach(pic => {
      if (pic.announcementPicturePublicId) {
        cloudinary.uploader.destroy(pic.announcementPicturePublicId).catch((err) => {
          console.warn("Failed to delete announcement pic:", err.message);
        });
      }
    });

    res.clearCookie("token");
    res.clearCookie("refreshToken");
    res.clearCookie("sessionId");

    res.json({ message: "User and associated data deleted successfully" });
  } catch (error) {
    console.error("Error in deleteUser:", error);
    res.status(500).json({ message: "Server error" });
  }
}