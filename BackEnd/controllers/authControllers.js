//imports

//auth controllers util functions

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
    * - validate mail with password
    * - generate jwt
    * - send back jwt
    */
}