import { describe, it, expect, vi } from 'vitest';

vi.mock('../../prisma/prismaClient.js', () => {
  return {
    default: {
      users: {
        findUnique: vi.fn(), 
      },
    },
  };
});

import prisma from '../../prisma/prismaClient.js';
import { getAllUserInfo } from '../../controllers/userControllers.js';

describe('getAllUserInfo', () => {
  it('returns user info when user exists', async () => {
  
    prisma.users.findUnique.mockResolvedValue({
      fullName: 'Ikram',
      bio: 'Hello',
      profilePictureLink: 'https://example.com/pfp.png',
    });

    const req = { tokenUserId: 1 };
    const json = vi.fn();
    const status = vi.fn(() => ({ json }));
    const res = { status, json };

    await getAllUserInfo(req, res);

    expect(prisma.users.findUnique).toHaveBeenCalledWith({
      where: { id: 1 },
      select: { fullName: true, bio: true, profilePictureLink: true },
    });

    expect(json).toHaveBeenCalledWith({
      fullName: 'Ikram',
      bio: 'Hello',
      profilePictureLink: 'https://example.com/pfp.png',
    });
  });
});
