//imports
import bcrypt from "bcrypt"

import prisma from "../prisma/prismaClient.js";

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

//login utils
async function PasswordMatchesHash(password,hash)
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

//controllers
export async function signUp(req,res)
{
    /*
    * - validate the diffrent fields
    * - confirm the user doesn't already exist
    * - hash the password
    * - add the user to the data base
    * - send verification email with hashed OTP
    */
    try
    {
        const signUpInfo = {
            email : req?.body?.email,
            password : req?.body?.password,
            fullName : req?.body?.fullName
        }
        
        
        //will be added to valdiation function
        const signUpInfoHasNull = Object.values(signUpInfo).some(v => v == null);
        if (signUpInfoHasNull) {
            res.status(400).json({ message: "Missing fields" });
            return
        }
        /****************************************************************************/
        
        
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
    * - check if user is verified
    * - validate mail with password
    * - generate jwt
    * - send back jwt
    */
}