import { hashPassword } from "../../controllers/authControllers.js";
import { isTokenValid } from "../../middleware/authMiddleware.js";
import { isSignUpInfoValid } from "../../controllers/authControllers.js";
import { describe, test , expect } from "vitest";


//unit tests
describe('auth unit tests', ()=> {
    //hashPassword test
    test('hashPassword util returns the hash instaed of the original password',async ()=>{
        const password = 'example of a password'
        const hashedPassword = hashPassword(password)
        expect(hashedPassword).not.toBe(password)
    })
    //isTokenValid tests
    /*
    test('isTokenValid util returns true if the token is valid',() => {
        const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJPbmxpbmUgSldUIEJ1aWxkZXIiLCJpYXQiOjE3NjM2NzAxNDcsImV4cCI6MTc5NTIwNjE0NywiYXVkIjoid3d3LmV4YW1wbGUuY29tIiwic3ViIjoianJvY2tldEBleGFtcGxlLmNvbSJ9.it0GxpZxsZ-9E9a10j2QDwBVrw-Uac8EhErPTKAxpZc"
        const requestBody = {
            headers: {
                authorization: `Bearer ${token}`
            }}
        const isValid = isTokenValid(requestBody)
        expect(isValid).toBe(true)
    })

    test('isTokenValid util returns false if the token is not valid',() => {
        const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6Ikp{invalid_token}XVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30"
        const requestBody = {
            headers: {
                authorization: `Bearer ${token}`
            }}
        const isValid = isTokenValid(requestBody)
        expect(isValid).toBe(false)
    })

    test('isTokenValid util returns false if the token is missing',() => {
        const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30"
        const requestBody = {
            headers: {
                authorization: `Bearer`
            }}
        const isValid = isTokenValid(requestBody)
        expect(isValid).toBe(false)
    })

    test('isTokenValid util returns false if the authorization header is missing',() => {
        const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30"
        const requestBody = {
            headers: {
            }}
        const isValid = isTokenValid(requestBody)
        expect(isValid).toBe(false)
    })
    */
    
    //isSignUpInfoValid tests
    test('isSignUpInfoValid util returns true if all the info is valid',async ()=> {
        const signUpInfo = {
            email: 'l_hamzaoui@estin.dz',
            password: 'ThisPasswordIsLongEnoughAnd5TrongEnough',
            fullName: 'example name'
        }
        const isValid = await isSignUpInfoValid(signUpInfo)
        expect(isValid).toBe(true)
    })

    test('isSignUpInfoValid util returns false if the email is not valid',async ()=> {
        const signUpInfo = {
            email: 'example@notValid',
            password: 'ThisPasswordIsLongEnoughAnd5TrongEnough',
            fullName: 'example name'
        }
        const isValid = await isSignUpInfoValid(signUpInfo)
        expect(isValid).toBe(false)
    })

    test('isSignUpInfoValid util returns false if the email is empty',async ()=> {
        const signUpInfo = {
            email: '',
            password: 'ThisPasswordIsLongEnoughAnd5TrongEnough',
            fullName: 'example name'
        }
        const isValid = await isSignUpInfoValid(signUpInfo)
        expect(isValid).toBe(false)
    })

    test('isSignUpInfoValid util returns false if the password is too short',async ()=> {
        const signUpInfo = {
            email: 'example@estin.dz',
            password: 'ThisPas',
            fullName: 'example name'
        }
        const isValid = await isSignUpInfoValid(signUpInfo)
        expect(isValid).toBe(false)
    })

    test('isSignUpInfoValid util returns false if the password is not strong enough',async ()=> {
        const signUpInfo = {
            email: 'example@estin.dz',
            password: 'thispasswordislongenough',
            fullName: 'example name'
        }
        const isValid = await isSignUpInfoValid(signUpInfo)
        expect(isValid).toBe(false)
    })

    test('isSignUpInfoValid util returns false if the name is not empty',async ()=> {
        const signUpInfo = {
            email: 'example@estin.dz',
            password: 'ThisPasswordIsLongEnoughAnd5TrongEnough',
            fullName: ''
        }
        const isValid = await isSignUpInfoValid(signUpInfo)
        expect(isValid).toBe(false)
    })
})
