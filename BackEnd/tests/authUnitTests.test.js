const { hashPassword } = require("../controllers/authControllers.js");

//unit tests
describe('auth unit tests',async ()=> {
    test('hashPassword util returns the hash instaed of the original password',async ()=>{
        const password = 'example of a password'
        const hashedPassword = hashPassword(password)
        expect(hashedPassword).not.toBe(password)
    })
})
//hashPassword test
