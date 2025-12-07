//imports
import bcrypt from "bcrypt"
import * as z from "zod"
import jwt from 'jsonwebtoken';

import prisma from "../prisma/prismaClient.js";

import { findUserInfoByUserId, sendVerificationEmail } from "../utils/authUtils.js";

//auth controllers util functions
//sign up utils
export async function hashPassword(password) //exported for unit test
{
    const saltRounds = 10;
    console.time('hashFunction')
    const passwordHash = await bcrypt.hash(password, saltRounds); 
    console.timeEnd('hashFunction')
    return passwordHash;
}

export async function isSignUpInfoValid(signUpInfo)
{
    const signUpInfoSchema = z.object({
        email: z.string().min(5).regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/),
        password: z.string().min(8).regex(/^(?=.*[a-z])(?=.*[A-Z]).*$/),
        fullName: z.string().min(1)
    })
    try{
        signUpInfoSchema.parse({
            email: signUpInfo?.email,
            password: signUpInfo?.password,
            fullName: signUpInfo?.fullName
        })
        return true;
    }
    catch (err)
    {
        return false;
    }
}

async function addUser(email,passwordHash,fullName)
{
    try {
        const newUser = await prisma.users.create({
            data: {email:email, passwordHash:passwordHash, fullName:fullName}
        })
        return newUser;
    }
    catch(error)
    {
        console.log(error)
        throw {message : 'an error occured while creating the user'}
    }
}

//login utils
async function PasswordMatchesHash(password,hash)
{
    return await bcrypt.compare(password, hash);
}

export async function findUserIdByEmail(email)
{
    const user = await prisma.users.findUnique({
        where: {
            email : email 
        }
    })
    return user?.id
}

export async function isLoginInfoValid(loginInfo)
{
    const loginInfoSchema = z.object({
        email: z.string().min(5).regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/),
        password: z.string().min(8).regex(/^(?=.*[a-z])(?=.*[A-Z]).*$/),
    })
    try{
        loginInfoSchema.parse({
            email: loginInfo?.email,
            password: loginInfo?.password,
        })
        return true;
    }
    catch (err)
    {
        return false;
    }
}

export function generateJwt(payload, expiresIn = '1h') {
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });
}

//confirmation utils
async function isConfirmationOtpValid(otp,userId)
{
    const now = new Date();
    const correctOtp = await prisma.oTPs.findFirst({
        select:{
            otp:true,
            expirationDate:true
        },
        where:{
            userId: userId,
            type: 'emailVerification'
        }
    })
    if(correctOtp)
    {
        if(correctOtp.expirationDate<now)
        {
            return false;
        }
        if(correctOtp.otp == otp)
        {
            return true;
        }
        return false;
    }
    else
    {
        return false;
    }
}

async function setUserToVerified(userId)
{
    await prisma.users.update({
        where: {
            id: userId
        }, 
        data:{
            isVerified:true
        }
    })
}

async function deleteUserVerificationOtp(userId)
{
    await prisma.oTPs.deleteMany({
        where: {
            userId: userId,
            type:'emailVerification'
        }
    })
}

//controllers
export async function signUp(req,res)
{
    /*
    * - recover the data from the request body ✅
    * - validate the diffrent fields ✅
    * - confirm the user doesn't already exist ✅
    * - hash the password ✅
    * - add the user to the data base ✅
    * - send verification email with hashed OTP ✅
    */
    try
    {
        const signUpInfo = {
            email : req?.body?.email,
            password : req?.body?.password,
            fullName : req?.body?.fullName
        }
        console.log(isSignUpInfoValid(signUpInfo))

        if(! await isSignUpInfoValid(signUpInfo))
        {
            console.log('inside validation')
            res.status(400).send({message: 'invalid fields'})
            return
        }  
        console.log('after validation')     
        if(await findUserIdByEmail(signUpInfo.email))
        {
            res.status(409).send({message:'user already exists'})
            return
        }
        const passwordHash = await hashPassword(signUpInfo.password)
        const newUserInfo = await addUser(signUpInfo.email,passwordHash,signUpInfo.fullName)      
        await sendVerificationEmail(newUserInfo.email,newUserInfo.id)
        res.status(201).send({message:'user added successfully\n check your email to confirm your account \n the link will expire in 5 minutes'})
    }
    catch (error)
    {
        console.log(error)
        res.status(500).send({message:'something went wrong , please try again'})
    }
}

export async function confirmEmail(req,res)
{
    /*
    * - get email and otp from the request
    * - get the userId from email address 
    * - check if user is already verified
    * - compare the OTP with the user
    * - redirect user to login page 
    * - make the user verified
    * - remove the OTP
    */
    try{
        const emailAndOtp = {
            email: req?.body?.email, 
            otp: req?.body?.otp
        }
        const userId = await findUserIdByEmail(emailAndOtp.email)
        const userInfo = await findUserInfoByUserId(userId)
        if(userInfo.isVerified)
            {
                res.status(409).send({message: "user is already verified"})
                return 
            }
        if(await isConfirmationOtpValid(emailAndOtp.otp,userId))
        {
            await setUserToVerified(userId);
            await deleteUserVerificationOtp(userId);
            res.status(200).send({message: "your email has been successfully verified"})
        }
        else
        {
            res.status(401).send({message: 'the OTP you sent is either expired or invalid'})
        }
    }
    catch (error)
    {
        console.log(error)
        res.status(500).send({message:'something went wrong , please try again'})
    }
}

export async function resendConfirmationEmail(req,res)
{
    /*
    * - get email address from request
    * - get user id using the email address
    * - delete the old verification OTPs
    * - send a new confirmation email
    */
    try{
        const email = req?.body?.email;
        const userId = await findUserIdByEmail(email)
        if(!userId)
        {
            res.status(404).send({message:"this user doesn't exist"})
        }
        await deleteUserVerificationOtp(userId)
        await sendVerificationEmail(email,userId)
        res.status(200).send({message: "confirmation OTP got resent , check your inbox"})
    }
    catch (error)
    {
        console.log(error)
        res.status(500).send({message:'something went wrong , please try again'})
    }
}

export async function login(req,res)
{
    /*
    * - get user email and password from request
    * - validate email and password
    * - compare email with password
    * - check if user is verified
    * - generate jwt
    * - send back jwt
    */
    try{
        const loginInfo = {
            email: req?.body?.email,
            password: req?.body?.password
        }    
        if(! await isLoginInfoValid(loginInfo))
        {
            res.status(400).send({message:"invalid fields"})
            return
        }
        const userId = await findUserIdByEmail(loginInfo.email)
        if(!userId)
        {
            res.status(401).send({message:"The email or password you entered is incorrect"})
            return 
        }
        const userInfo = await findUserInfoByUserId(userId)
        if(await PasswordMatchesHash(loginInfo.password,userInfo.passwordHash))
        {
            if(userInfo.isVerified===false)
            {
                res.status(403).send({message: "your email is not verified , please verify your email"})
                return
            }
            const token = generateJwt({ userId: userId }, '6h');
            res.status(200).send({
                message: 'Login successful',
                token: token
            })
            return
        }
        else
        {
            res.status(401).send({message:"The email or password you entered is incorrect"})
            return
        }
    }
    catch (error)
    {
        console.log(error)
        res.status(500).send({message:'something went wrong , please try again'})
    }
}