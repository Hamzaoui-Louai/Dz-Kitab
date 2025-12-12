import {app} from '../../server.js'
import request from 'supertest'
import path from "path";

import { describe, test , expect } from "vitest";

describe('add announcement diffrent test cases', ()=>{
    const announcementDetailsWithMissingNecessaryFields = 
    {
        bookISBN: '9789778567168',
        title: 'animal farm',
        author: '',
        publisher: '',
        description: '',
        publishDate: '', //just the year
        language: '',
        state: 9,
        price: 3.0,
        sellerMessage:''
    }
    const announcementDetailsWithNecessaryFieldsAndExtraFields = 
    {
        bookISBN: '9789778567168',
        title: 'animal farm',
        author: 'George Orwell',
        publisher: 'Secker & Warburg',
        description: 'A satirical allegorical novella reflecting events leading up to the Russian Revolution of 1917 and then on into the Stalinist era of the Soviet Union.',
        publishDate: '1945', //just the year
        language: 'English',
        state: 9,
        price: 3.0,
        sellerMessage:'I really enjoyed this book'
    }
    test('add announcement should return an error when provided with missing necessary fields',async ()=>{
        const loginInfo = await request(app)
        .post('/api/auth/login')
        .send({
            email:"l_hamzaoui@estin.dz",
            password:"VeryStrongPassword"
        })
        const token = loginInfo.body.token;
        const res = await request(app)
        .post('/api/announcement/addAnnouncement')
        .set("Authorization", `Bearer ${token}`)
        .send(announcementDetailsWithMissingNecessaryFields)
        expect(res.status).toBe(400)
        expect(res.body.message).toBe('missing fields')
    },20*1000)

    test('add announcement should return a success when provided with necessary fields',async ()=>{
        const loginInfo = await request(app)
        .post('/api/auth/login')
        .send({
            email:"l_hamzaoui@estin.dz",
            password:"VeryStrongPassword"
        })
        const token = loginInfo.body.token;
        const res = await request(app)
        .post('/api/announcement/addAnnouncement')
        .set("Authorization", `Bearer ${token}`)
        .send(announcementDetailsWithNecessaryFieldsAndExtraFields)
        expect(res.status).toBe(201)
        expect(res.body.message).toBe('successfuly added a new announcement')
    },20*1000)

    test('add announcement should return a success when provided with necessary fields and pictures',async ()=>{
        const loginInfo = await request(app)
        .post('/api/auth/login')
        .send({
            email:"l_hamzaoui@estin.dz",
            password:"VeryStrongPassword"
        })
        const token = loginInfo.body.token;
        const res = await request(app)
        .post('/api/announcement/addAnnouncement')
        .set("Authorization", `Bearer ${token}`)
        .field("bookISBN", announcementDetailsWithNecessaryFieldsAndExtraFields.bookISBN)
        .field("title", announcementDetailsWithNecessaryFieldsAndExtraFields.title)
        .field("author", announcementDetailsWithNecessaryFieldsAndExtraFields.author)
        .field("state", announcementDetailsWithNecessaryFieldsAndExtraFields.state)
        .field("price", announcementDetailsWithNecessaryFieldsAndExtraFields.price)
        .attach("announcementPictures", path.join(__dirname, "dummyPicture.png"))

        expect(res.status).toBe(201)
        expect(res.body.message).toBe('successfuly added a new announcement')
    },20*1000)
})