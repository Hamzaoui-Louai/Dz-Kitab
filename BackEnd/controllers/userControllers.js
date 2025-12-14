// imports
import * as z from "zod";
import prisma from "../prisma/prismaClient.js";

// Zod schemas
const updateInfoSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  bio: z.string().min(1).optional(),
});

const updatePfpSchema = z.object({
  profilePictureLink: z.string().url("Invalid URL"),
});

const updateEmailSchema = z.object({
  email: z.string().email("Invalid email"),
});

// READ
export async function getUserInfo(req, res) {
  try {
    const userId = req.user.id;

    const user = await prisma.users.findUnique({
      where: { id: userId },
      select: { fullName: true, bio: true },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}

export async function getUserPfp(req, res) {
  try {
    const userId = req.user.id;

    const user = await prisma.users.findUnique({
      where: { id: userId },
      select: { profilePictureLink: true },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}

export async function getAllUserInfo(req, res) {
  try {
    const userId = req.user.id;

    const user = await prisma.users.findUnique({
      where: { id: userId },
      select: {
        fullName: true,
        bio: true,
        profilePictureLink: true,
        email: true,
      },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}

export async function getUserPrivateInfo(req, res) {
  try {
    const userId = req.user.id;

    const user = await prisma.users.findUnique({
      where: { id: userId },
      select: { email: true },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}

// UPDATE
export async function editUserInfo(req, res) {
  try {
    const userId = req.user.id;

    const parsed = updateInfoSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        message: "Validation error",
        errors: parsed.error.errors,
      });
    }

    const updatedUser = await prisma.users.update({
      where: { id: userId },
      data: parsed.data,
      select: {
        fullName: true,
        bio: true,
      },
    });

    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}
export async function editUserPfp(req, res) {
  try {
    const userId = req.user.id;

    const parsed = updatePfpSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        message: "Validation error",
        errors: parsed.error.errors,
      });
    }

    const updatedUser = await prisma.users.update({
      where: { id: userId },
      data: parsed.data,
      select: { profilePictureLink: true },
    });

    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}
