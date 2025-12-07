import crypto from 'crypto';
import nodemailer from 'nodemailer'
import dotenv from 'dotenv';

import prisma from "../prisma/prismaClient.js";

import {findUserIdByEmail} from "../controllers/authControllers.js"

dotenv.config();

function generateOtp(length = 8) {
    const alphabet = '0123456789';
    const alphaLen = alphabet.length;
    const out = [];
    const maxUnbiased = 256 - (256 % alphaLen);

    while (out.length < length) {
        const buf = crypto.randomBytes(1);
        const val = buf[0];
        if (val >= maxUnbiased) continue;            
        out.push(alphabet[val % alphaLen]);
    }

return out.join('');
}

async function storeNewOtp(otp,userId,type)
{
    const expirationTime = new Date(Date.now() + 5 * 60 * 1000);

    await prisma.oTPs.create({data:{
        userId:userId,type:type,otp:otp,expirationDate:expirationTime
    }})
}

async function removeExpiredOtps() {
    const now = new Date();

    await prisma.oTPs.deleteMany({
        where: {
            expirationDate: {
                lt: now, 
            },
    },
});
}

function sendEmail(recipient,subject,htmlBody)
{
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
            user: process.env.SMTP_APP_USER,
            pass: process.env.SMTP_APP_PASSWORD
        }
    });
    
    // Mail options
    const mailOptions = {
        from: `"Dz-Kitab" <${process.env.SMTP_APP_USER}>`,
        to: recipient,
        subject: subject,
        html: htmlBody
    };
    
    // Send email
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            return console.log('Error sending mail:', error);
        }
        console.log('Mail sent:', info.response);
    });
}

export async function findUserInfoByUserId(userId){
    const user = await prisma.users.findUnique({
        where: {
            id : userId
        }
    })
    return user
}

export async function sendVerificationEmail(email,userId)
{
/*
    * - generate verification otp 
    * - send email 
    * - store verification otp 
    * - remove expired OTPs from OTPs table
*/
    const otp = generateOtp()
    const mailHtmlTemplate = `<!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>OTP Verification</title>
                </head>
                <body style="font-family: Arial, sans-serif; background-color: #f7f7f7; margin: 0; padding: 0;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 40px auto; background-color: #ffffff; border: 1px solid #dddddd; padding: 20px; border-radius: 8px;">
                        <tr>
                            <td style="text-align: center; padding-bottom: 20px;">
                                <h2 style="color: #333333;">OTP Verification</h2>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding-bottom: 20px; color: #555555; font-size: 16px;">
                            Dear User,<br><br>
                            You have requested to verify your email address. Please use the following One-Time Password (OTP) to complete the verification process:
                            </td>
                        </tr>
                        <tr>
                            <td style="text-align: center; padding: 20px;">
                                <span style="display: inline-block; padding: 15px 25px; font-size: 24px; font-weight: bold; color: #ffffff; background-color: #3BADCD; border-radius: 6px; text-decoration: none;">
                                    ${otp}
                                </span>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding-top: 20px; color: #555555; font-size: 14px;">
                            Best regards,<br>
                            Dz-Kitab Team
                            </td>
                        </tr>
                    </table>
                </body>
                </html>
                `
    const mailSubject = "Verify your Email address to access your Dz-Kitab Account"
    sendEmail(email,mailSubject,mailHtmlTemplate)
    await storeNewOtp(otp,userId,'emailVerification')
    await removeExpiredOtps()
}

//for testing only !!!
export async function getUserLatestVerificationOtp(email)
{
    const userId = await findUserIdByEmail(email)
    const otp = await prisma.oTPs.findFirst({
        where: {
            userId: userId, 
            type:'emailVerification'
        },
        orderBy: {
            expirationDate: 'desc',
        },
    });
}