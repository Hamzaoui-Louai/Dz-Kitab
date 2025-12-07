import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export function isTokenValid(req)
{
    //check if the authorization header exists -> check if the token exists -> invalidate the token 
    const header = req?.headers['authorization']
    console.log(header)
    const token = header?.split(' ')[1]
    console.log(token)
    if(header && token)
    {
        try 
        {
            if(jwt.verify(token,process.env.JWT_SECRET))
            {
                return true
            }
        }
        catch
        {
            return false
        }
    }
    else
    {
        return false
    }
} 

function getTokenData(req)
{
    const header = req?.headers['authorization']
    const token = header?.split(' ')[1]
    const data = jwt.decode(token)
    return data;
}

export function preventUserWithValidToken(req,res,next) //for sign up and login
{
    if (isTokenValid(req))
    {
        res.status(409).send({message:'you are already logged in'})
        return;
    }
    else
    {
        next();
    }
}

export function getUserIdByToken(req,res,next)
{
    if(! isTokenValid(req))
    {
        res.status(401).send({message:"your token is invalid or expired"})
        return
    }
    const tokenData = getTokenData(req)
    const tokenUserId = tokenData?.userId
    if(! tokenUserId)
    {
        res.status(401).send({message:"your token is missing fields"})
        return
    }
    req.tokenUserId = tokenUserId
    console.log(tokenUserId)
    next()
}