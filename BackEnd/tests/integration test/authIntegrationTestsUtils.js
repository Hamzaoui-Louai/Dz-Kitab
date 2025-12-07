import prisma from "../../prisma/prismaClient.js";

import { hashPassword } from "../../controllers/authControllers.js";

export async function createNewUserWithIdNumber()
{
    const latestId = await prisma.users.findFirst({
        select:{
            id: true
        },
        orderBy:{
            id:'disc'
        }
    })
    const user = await prisma.users.create({
        data:{
            email:`User${latestId+1}@estin.dz`,
            fullName:`User ${latestId}`,
            passwordHash: hashPassword('VeryStrongPassword')
        }
    })
    return user
}

export async function findUserVerificationOTPIfNotVerified(userEmail)
{
    const userInfo = prisma.users.findFirst({
        where:{
            email: userEmail
        },
        select:{
            id:true,
            isVerified:true
        }
    })
    if (userInfo.isVerified === false)
    {
        const otp = prisma.oTPs.findFirst({
            where:{
                userId: userInfo.id
            },
            orderBy:{
                expirationDate:'desc'
            }
        })
        return otp;
    }
    else
    {
        return null
    }
}