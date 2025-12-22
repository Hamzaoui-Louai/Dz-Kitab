//imports
import bcrypt from "bcrypt"

import * as z from "zod"

import prisma from "../prisma/prismaClient.js";
=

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
        email: z.email(),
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
        await prisma.users.create({
            data: {email:email, passwordHash:passwordHash, fullName:fullName}
        })
    }
    catch(error)
    {
        console.log(error)
        throw {message : 'an error occured while creating the user'}
    }
}

//login utils
async function PasswordMatchesHash(password,hash)

    return await bcrypt.hash(password, saltRounds);
}

//login utils
async function comparePasswordWithHash(password,hash)

{
    return await bcrypt.compare(password, hash);
}


async function findUserIdByEmail(email)
{
    const userId = await prisma.users.findUnique({
        where: {
            email : email 
        }
    })
    return userId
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
    * - send verification email with hashed OTP
    */
    try
    {
        const signUpInfo = {
            email : req?.body?.email,
            password : req?.body?.password,
            fullName : req?.body?.fullName
        }
        
        if(!isSignUpInfoValid(signUpInfo))
        {
            res.status(400).send({message: 'invalid fields'})
        }       
        if(await findUserIdByEmail(signUpInfo.email))
        {
            res.status(409).send({message:'user already exists'})
            return
        }
        const passwordHash = await hashPassword(signUpInfo.password)
        await addUser(signUpInfo.email,passwordHash,signUpInfo.fullName)        
    }
    catch (error)
    {
        console.log(error)
        res.status(500).send({message:'something went wrong , please try again'})
    }

//controllers
export function signUp(req,res)
{
    /*
    * - confirm the request has no token attached
    * - validate the diffrent fields
    * - confirm the user doesn't already exist
    * - hash the password
    * - add the user to the data base
    * - send verification email with hashed OTP
    */

}

export function confirmEmail(req,res)
{
    /*
    * - validate the OTP 
    * - redirect user to login page 
    */
}

export function login(req,res)
{
    /*
