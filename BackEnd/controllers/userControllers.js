// imports
import * as z from "zod";
import prisma from "../prisma/prismaClient.js";

// Zod for validation
const updateInfoSchema = z.object({
  fullName: z.string().min(1),
  bio: z.string().optional()
});

const updatePfpSchema = z.object({
  profilePictureLink: z.string().url()
});

const updateEmailSchema = z.object({
  email: z.string().email()
});

// READ
export async function getUserInfo(req, res) {
  try {
    const userId = req.user.id;
    const user = await prisma.users.findUnique({
      where: { id: userId },
      select: { fullName: true, bio: true },
    });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}

export async function getUserPfp(req, res) {
  try {
    const userId = req.user.id;
    const user = await prisma.users.findUnique({
      where: { id: userId },
      select: { profilePictureLink: true },
    });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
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
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}

export async function getUserPrivateInfo(req, res) {
  try {
    const userId = req.user.id;
    const user = await prisma.users.findUnique({
      where: { id: userId },
      select: { email: true },
    });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}

// UPDATE
export async function editUserInfo(req, res) {
  try {
    const userId = req.user.id;
    const parsed = updateInfoSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.errors });
    }

    const updatedUser = await prisma.users.update({
      where: { id: userId },
      data: parsed.data,
    });
    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}
