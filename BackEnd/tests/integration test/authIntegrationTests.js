import app from '../../server.js'
import request from 'supertest'

import { createNewUserWithIdNumber , findUserVerificationOTPIfNotVerified } from './authIntegrationTestsUtils'
import { expect } from 'vitest'
/*
describe('sign up diffrent test cases', ()=>{
    const invalidUserFields = {
        email:"invalid.user@dz",
        password:"notsostrongpassword",
        fullName:"invalid user"
    }
    test('sign up should return an error when provided with invalid fields',async ()=>{
        const res = await request(app).post('/api/auth/signup').send(
            invalidUserFields
        )
        expect(true)
    })
})
    */