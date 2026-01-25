//lists
import users from './usersList.json' with { type: 'json' };

import books from './booksList.json' with { type: 'json' };


//prisma
import prisma from "../prisma/prismaClient.js";

//external util functions
import { hashPassword } from '../controllers/authControllers.js'

//internal util functions
async function addUser(
    email,
    passwordHash,
    fullName,
    bio = null,
    profilePictureLink = null,
    profilePicturePublicId = null,
    phoneNumber = null,
    dateOfBirth = null,
    address = null,
    city = null,
    country = null,
    isVerified = true
)
{
    try {
        const newUser = await prisma.users.create({
            data: {
                email: email,
                passwordHash: passwordHash,
                fullName: fullName,
                bio: bio,
                profilePictureLink: profilePictureLink,
                profilePicturePublicId: profilePicturePublicId,
                phoneNumber: phoneNumber,
                dateOfBirth: dateOfBirth,
                address: address,
                city: city,
                country: country,
                isVerified: isVerified
            }
        })
        return newUser;
    }
    catch(error)
    {
        console.log(error)
        throw {message : 'an error occured while creating the user'}
    }
}

async function addBook(
    ISBN,
    title,
    author,
    publisher = null,
    description = null,
    publishDate = null,
    language = null,
    coverPictureLink = null
    ) {
    try {
        const newBook = await prisma.books.create({
        data: {
            ISBN: ISBN,
            title: title,
            author: author,
            publisher: publisher,
            description: description,
            publishDate: publishDate,
            language: language,
            coverPictureLink: coverPictureLink
        }
        });
        return newBook;
    } catch (error) {
        console.log(error);
        throw { message: "An error occurred while creating the book" };
    }
}

async function seedUsersTable(users)
{
    for(let i=0;i<users.length;i++)
    {
        await addUser(
            users[i]?.email,
            await hashPassword(users[i]?.passwordHash),
            users[i]?.fullName,
            users[i]?.bio,
            users[i]?.profilePictureLink,
            users[i]?.profilePicturePublicId,
            users[i]?.phoneNumber,
            users[i]?.dateOfBirth ? new Date(users[i].dateOfBirth) : null,
            users[i]?.address,
            users[i]?.city,
            users[i]?.country,
            users[i]?.isVerified
        );
        console.log(`added user n°${i+1}`)
    }
}

async function seedBooksTable(users)
{
    for(let i=0;i<users.length;i++)
    {
        await addBook(
            books[i].ISBN,
            books[i].title,
            books[i].author,
            books[i].publisher,
            books[i].description,
            books[i].publishDate,
            books[i].language,
            books[i].coverPictureLink
        );
        console.log(`added book n°${i+1}`)
    }
}

async function seedDataBase()
{
    //await seedUsersTable(users); //already seeded
    //await seedBooksTable(books); //already seeded
}

await seedDataBase();