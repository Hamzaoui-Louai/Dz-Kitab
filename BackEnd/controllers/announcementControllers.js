//imports
import * as z from "zod"
import { uploadNewImage , deleteImage } from '../utils/picturesUtils.js'
import axios from "axios";

import prisma from "../prisma/prismaClient.js";

//announcement controllers util functions
function isAnnouncementInfoValid(announcementInfo)
{
    const announcementInfoSchema = z.object({
        bookISBN: z.string().length(13),
        title: z.string().min(1),
        author: z.string().min(1),
        publisher: z.string().optional(),
        description: z.string().optional(),
        publishDate: z.string().length(4).optional(), //just the year
        language: z.string().optional(),
        state: z.int(),
        price: z.float32(),
        sellerMessage: z.string().optional()
    })
    try{
        announcementInfoSchema.parse(announcementInfo)
        return true;
    }
    catch (err)
    {
        return false;
    }
}

async function createAnnouncement(userId,announcementInfo)
{
    try {
        const {bookISBN,...otherAnnouncementInfo} = announcementInfo
        const newAnnouncement = await prisma.announcements.create({
            data: {
                ...otherAnnouncementInfo,
                book: {
                    connect: { ISBN: announcementInfo.bookISBN }
                },
                user: {
                    connect: { id: userId }
                }
            }
        })
        return newAnnouncement.id;
    }
    catch(error)
    {
        console.log(error)
        throw {message : 'an error occured while creating the announcement'}
    }
}

async function readAnnouncements(index=0,count=20,filters,search)
{
    try{
        /*
        const announcements = await prisma.$queryRaw`
        SELECT 
            title,
            author,
            price,
            "coverPictureLink",
            ts_rank(
            setweight(to_tsvector('english', title), 'A') ||
            setweight(to_tsvector('english', author), 'B'),
            plainto_tsquery('english', ${search})
            ) AS rank
        FROM "Announcements"
        WHERE
            (${search} IS NULL OR
            (
                setweight(to_tsvector('english', title), 'A') ||
                setweight(to_tsvector('english', author), 'B')
            ) @@ plainto_tsquery('english', ${search})
            )
            AND (${filters.publishDateMin} IS NULL OR price >= ${filters.publishDateMin})
            AND (${filters.publishDateMax} IS NULL OR price <= ${filters.publishDateMax})
            AND (${filters.state} IS NULL OR state = ${filters.state})
            AND (${filters.language} IS NULL OR language = ${filters.language})
            AND (${filters.priceMin} IS NULL OR price >= ${filters.priceMin})
            AND (${filters.priceMax} IS NULL OR price <= ${filters.priceMax})
        ORDER BY
            CASE WHEN ${search} IS NULL THEN 0 ELSE rank END DESC,
            id DESC
        LIMIT ${count}
        OFFSET ${count*index};
    `;
    */
    
    const announcements = await prisma.announcements.findMany({
        where: {
            AND: [
            // publish date range
            (filters.publishDateMin || filters.publishDateMax) ? {
                AND: [
                    filters.publishDateMin ? { publishDate: { gte: filters.publishDateMin } } : {},
                    filters.publishDateMax ? { publishDate: { lte: filters.publishDateMax } } : {},
                ]
            } : {},
            // state filter
            filters.state ? { state: { equals: filters.state } } : {},
            // price range
            (filters.priceMin || filters.priceMax) ? {
                AND: [
                    filters.priceMin ? { price: { gte: filters.priceMin } } : {},
                    filters.priceMax ? { price: { lte: filters.priceMax } } : {},
                ]
            } : {},
            // language filter
            filters.language ? { language: { equals: filters.language } } : {},
            // search on title + author
            search ? {
                OR: [
                    { title: { contains: search, mode: "insensitive" } },
                    { author: { contains: search, mode: "insensitive" } },
                ]
            } : {},
        ],
        },
        take: Number(count),
        skip: Number(index*count),
        orderBy: [
          { id: 'desc' } // fallback order
        ],
        select: {
            id: true,
            title: true,
            author: true,
            price: true,
            coverPictureLink: true,
        },
    });


    return announcements;
    }
    catch(error)
    {
        throw(error)
    }
}

async function readUserAnnouncements(userId,isDetailed)
{
    try {
        if(isDetailed)
        {
            const userAnnouncements = await prisma.announcements.findMany({
                where: {
                    userId: userId
                },
                select:{
                    title:true,
                    author:true,
                    coverPictureLink:true,
                    description:true,
                    price:true
                }
            })
            return userAnnouncements
        }
        else
        {
            const userAnnouncements = await prisma.announcements.findMany({
                where: {
                    userId: userId
                },
                select:{
                    title:true,
                    author:true,
                    coverPictureLink:true
                }
            })
            return userAnnouncements
        }
    }
    catch(error)
    {
        console.log(error)
        throw {message : 'an error occured while reading the announcement'}
    }
}

async function readAnnouncementDetails(announcementId)
{
    try {
        const userAnnouncements = await prisma.announcements.findUnique({
            where: {
                id: announcementId
            },
            select:{
                title: true,
                author: true,
                publisher: true,
                description: true,
                publishDate: true,
                language: true,
                coverPictureLink: true,
                state: true,
                price: true,
                sellerMessage: true
            }
        })
        return userAnnouncements
    }
    catch(error)
    {
        throw(error)
    }
}

async function getAnnouncementPicturesLinks(announcementId)
{
    try {
        const userAnnouncements = await prisma.announcementPictures.findMany({
            where: {
                announcementId: announcementId
            },
            select:{
                announcementPictureLink: true
            }
        })
        return userAnnouncements
    }
    catch(error)
    {
        throw(error)
    }
}

async function updateAnnouncement(userId,announcementId,announcementInfo)
{
    try {
        const {bookISBN,...otherAnnouncementInfo} = announcementInfo
        const newAnnouncement = await prisma.announcements.update({
            where: {
                id: announcementId
            },
            data: {
                ...otherAnnouncementInfo,
                book: {
                    connect: { ISBN: announcementInfo.bookISBN }
                },
                user: {
                    connect: { id: userId }
                }
            }
        })
        return newAnnouncement.id;
    }
    catch(error)
    {
        console.log(error)
        throw {message : 'an error occured while updating the announcement'}
    }
}

async function deleteAnnouncement(announcementId)
{
    try {
        const newAnnouncement = await prisma.announcements.delete({
            where: {
                id: announcementId
            }
        })
        return newAnnouncement.id;
    }
    catch(error)
    {
        console.log(error)
        throw {message : 'an error occured while deleting the announcement'}
    }
}

async function storeAnnouncementPicture(announcementId,announcementPictureLink,announcementPicturePublicId) {
    try {
        const newAnnouncement = await prisma.announcementPictures.create({
            data: {
                announcementId:announcementId,
                announcementPictureLink:announcementPictureLink,
                announcementPicturePublicId:announcementPicturePublicId
            }
        })
        return newAnnouncement.id;
    }
    catch(error)
    {
        console.log(error)
        throw {message : 'an error occured while creating the announcement'}
    }
}

async function uploadAnnouncementPicturesAndStoreThem(announcementPictures,announcementId)
{
    try{
        for(let i = 0;i<announcementPictures?.length;i++)
        {
            const imageInfo = await uploadNewImage(announcementPictures[i].buffer)
            await storeAnnouncementPicture(announcementId,imageInfo.url,imageInfo.public_id)
        }
    }
    catch(error)
    {
        throw(error)
    }
}

async function getImagePublicIdFromUrl(announcementPictureLink)
{
    try{
        const publicId = await prisma.announcementPictures.findFirst({
            where:{
                announcementPictureLink:announcementPictureLink
            },
            select:{
                announcementPicturePublicId:true
            }
        })
        return publicId;
    }
    catch (error)
    {
        throw(error)
    }
}

async function deleteAnnouncementPicture(announcementPictureLink)
{
    try{
        const announcementPicturePublicId = await getImagePublicIdFromUrl(announcementPictureLink)
        await deleteImage(announcementPicturePublicId)
        await prisma.announcementPictures.delete({
            where:{
                announcementPicturePublicId:announcementPicturePublicId
            }
        })
    }
    catch (error)
    {
        throw(error)
    }
}

async function tokenUserIdMatchesAnnouncementUserId(tokenUserId,announcementId)
{
    try{
        const announcementInfo = await prisma.announcements.findUnique({
            where: {
                id : announcementId
            }
        })
        const announcementUserId = announcementInfo.userId;
        if(tokenUserId===announcementUserId)
        {
            return true
        }
        else
        {
            return false
        }
    }
    catch(error)
    {
        throw(error)
    }
}

async function canAddNewAnnouncementPictures(announcementId)
{
    try{
        const announcementPicturesCount = await prisma.announcementPictures.count({
            where: {
                announcementId:announcementId
            }
        })
        if(announcementPicturesCount<5)
        {
            return true;
        }
        else
        {
            return false;
        }
    }
    catch(error)
    {
        throw(error)
    }
}



async function isIsbnValid(isbn)
{
    const isbnSchema = z.object({
        isbn: z.string().length(13),
    })
    try{
        isbnSchema.parse({isbn:isbn})
        return true;
    }
    catch (err)
    {
        return false;
    }
}

async function storeBookInDb(isbn,bookInfo)
{
    try{
        await prisma.books.create({
            data:{
                ISBN: isbn,
                ...bookInfo
            }
        })
    }
    catch(error)
    {
        throw(error)
    }
}

async function fetchBookFromDb(isbn)
{
    try{
        const book = await prisma.books.findUnique({
            where: {
                ISBN: isbn
            },
            select: {
                title: true,
                author: true,
                publisher: true,
                description: true,
                publishDate: true,
                language: true,
                coverPictureLink: true
            }
        })
        return book;
    }
    catch(error)
    {
        throw(error)
    }
}

async function fetchBookFromOpenLibrary(isbn)
{
    const url = `https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`
    const res = await axios.get(url)
    const bookData = res.data[`ISBN:${isbn}`]

    if(!bookData)
    {
        return null
    }

    const bookInfo = {
        title: bookData?.title || null,
        author: bookData?.authors?.[0]?.name || null,
        publisher: bookData?.publishers?.[0]?.name || null,
        description: bookData?.description?.value || bookData?.notes || null,
        publishDate: bookData?.publish_date?.match(/\d{4}/)?.[0] || null, // just the year
        language: bookData?.languages?.[0]?.key || null,
        coverPictureLink: bookData?.cover?.large || bookData?.cover?.medium || bookData?.cover?.small || null,
    }

    //make sure necessary fields are available otherwise drop 
    if (bookInfo.title && bookInfo.author)
    {
        return bookInfo
    }
    return null
}

async function fetchBook(isbn)
{
    const dbBook = await fetchBookFromDb(isbn)
    if(dbBook)
    {
        return dbBook
    }
    const apiBook = await fetchBookFromOpenLibrary(isbn)
    if(apiBook)
    {
        await storeBookInDb(isbn,apiBook)
        return apiBook
    }
    return null
}

async function getPricesFromAnnouncements(isbn)
{
    try
    {    
        const prices = await prisma.announcements.findMany({
            where: {
                bookISBN: isbn
            },
            select:
            {
                price: true
            }
        })
        return prices;
    }
    catch(error)
    {
        throw(error)
    }
}

async function getPricesFromSoldBooks(isbn)
{
    try
    {    
        const prices = await prisma.soldBooks.findMany({
            where: {
                bookISBN: isbn
            },
            select:
            {
                price: true
            }
        })
        return prices;
    }
    catch(error)
    {
        throw(error)
    }
}

function calculateAveragePrice(prices)
{
    if(prices.length === 0)
    {
        return 0;
    }
    let sum = 0;
    for (let i = 0; i< prices.length; i++)
    {
        sum += prices[i].price;
    }
    const average = sum/prices.length
    return average;
}

async function calculatePriceIndex(isbn)
{
    const announcementsPrices = await getPricesFromAnnouncements(isbn)
    const soldBooksPrices = await getPricesFromSoldBooks(isbn)
    console.log(announcementsPrices)
    console.log(soldBooksPrices)
    const announcementsPricesAverage = calculateAveragePrice(announcementsPrices);
    const soldBooksPricesAverage = calculateAveragePrice(soldBooksPrices);
    let sum = 0;
    let coefficientSum = 0;
    if(announcementsPricesAverage)
    {
        sum += announcementsPricesAverage;
        coefficientSum += 1;
    }
    if(soldBooksPricesAverage)
    {
        sum += soldBooksPricesAverage * 2;
        coefficientSum += 2;
    }
    const priceAverage = sum/coefficientSum;
    return priceAverage;
}

//controllers
export async function addAnnouncement(req,res)
{
/*
    * - get user id from token ✅
    * - get textual details from request ✅
    * - invalidate details ✅
    * - get pictures from request ✅
    * - look for book in api if it doesn't already exist in db and store it or use details from request ❓
    * - create a new announcement in db and get its id ✅
    * - call api to store pictures ✅
    * - store their url in db ✅
*/
    try{
        const userId = req?.tokenUserId;
        const announcementInfo = {
            bookISBN: req?.body?.bookISBN,
            title: req?.body?.title,
            author: req?.body?.author,
            publisher: req?.body?.publisher,
            description: req?.body?.description,
            publishDate: req?.body?.publishDate, //just the year
            language: req?.body?.language,
            state: parseInt(req?.body?.state,10),
            price: parseFloat(req?.body?.price),
            sellerMessage: req?.body?.sellerMessage
        }
        if(!isAnnouncementInfoValid(announcementInfo))
        {
            res.status(400).send({message:'missing fields'})
            return;
        }
        const announcementPictures = req?.files
        if(!await fetchBook(announcementInfo.bookISBN))
        {
            await storeBookInDb(announcementInfo.bookISBN,{
                title: announcementInfo.title,
                author: announcementInfo.author,
                publisher: announcementInfo.publisher,
                description: announcementInfo.description,
                publishDate: announcementInfo.publishDate,
                language: announcementInfo.language
            })
        }
        const announcementId = await createAnnouncement(userId,announcementInfo)
        await uploadAnnouncementPicturesAndStoreThem(announcementPictures,announcementId)
        res.status(201).send({message:'successfuly added a new announcement'})
    }
    catch (error)
    {
        console.log(error)
        res.status(500).send({message:'something went wrong , please try again'})
    }
}

export async function getUserAnnouncements(req,res)
{
/*
    * - get user id from token ✅
    * - if it matches params user id it shows less detailed version ✅
    * - else it shows just the cover ,the title and the author ✅
*/
try{
    const tokenUserId = req?.tokenUserId;
    const paramsUserId = parseInt(req?.query?.userId,10)
    if(tokenUserId===paramsUserId)
    {
        const userAnnouncements = await readUserAnnouncements(paramsUserId,false)
        res.status(200).send({ announcements: userAnnouncements })
    }
    else
    {
        const userAnnouncements = await readUserAnnouncements(paramsUserId,true)
        res.status(200).send({ announcements: userAnnouncements })
    }
}
catch (error)
{
    console.log(error)
    res.status(500).send({message:'something went wrong , please try again'})
}
}

export async function getAnnouncementDetails(req,res)
{
    /*
    * - get announcement id from token ✅
    * - get the pictures of the announcement 
    * - return announcement details
*/
try{
    const announcementId = parseInt(req?.query?.announcementId,10)
    const announcementDetails = await readAnnouncementDetails(announcementId)
    const announcementPictures = await getAnnouncementPicturesLinks(announcementId)
    res.status(200).send({ announcementDetails: announcementDetails, announcementPictures: announcementPictures })
}
catch (error)
{
    console.log(error)
    res.status(500).send({message:'something went wrong , please try again'})
}
}

export async function getAllAnnouncements(req,res)
{
    /*
    * - get index , count , filters , and search query from request
    * - get announcements from database
    * - resend them
    */
    try{
        const index = req?.query?.index
        const count = req?.query?.count
        const filters = {
            publishDateMin : req?.query?.publishDateMin,
            publishDateMax : req?.query?.publishDateMax,
            priceMin : req?.query?.priceMin,
            priceMax : req?.query?.priceMax,
            language : req?.query?.language,
            state : req?.query?.state
        }
        const search = req?.query?.search
        const announcements = await readAnnouncements(index,count,filters,search)
        res.status(200).send({announcements:announcements})
    }
    catch (error)
    {
        console.log(error)
        res.status(500).send({message:'something went wrong , please try again'})
    }
}

export async function editUserAnnouncement(req,res)
{
    /*
    * - get user id from token ✅
    * - get textual details from request ✅
    * - invalidate details ✅
    * - confirm user id matches the user id of the announcement ✅ 
    * - look for book in api if it doesn't already exist in db and store it or use details from request ❓
    * - store the new values in the db ✅
*/
try{
    const userId = req?.tokenUserId;
    const announcementId = req?.body?.announcementId
    const announcementInfo = {
        bookISBN: req?.body?.bookISBN,
        title: req?.body?.title,
        author: req?.body?.author,
        publisher: req?.body?.publisher,
        description: req?.body?.description,
        publishDate: req?.body?.publishDate, //just the year
        language: req?.body?.language,
        state: parseInt(req?.body?.state,10),
        price: parseFloat(req?.body?.price),
        sellerMessage: req?.body?.sellerMessage
    }
    if(!isAnnouncementInfoValid(announcementInfo))
    {
        res.status(400).send({message:'missing fields'})
        return;
    }
    if(!tokenUserIdMatchesAnnouncementUserId(userId,announcementId))
    {
        res.status(403).send({message:'you have to own the announcement to perform this action'})
        return;
    }
    if(!await fetchBook(announcementInfo.bookISBN))
    {
        await storeBookInDb(announcementInfo.bookISBN,{
            title: announcementInfo.title,
            author: announcementInfo.author,
            publisher: announcementInfo.publisher,
            description: announcementInfo.description,
            publishDate: announcementInfo.publishDate,
            language: announcementInfo.language
        })
    }
    await updateAnnouncement(userId,announcementId,announcementInfo)
    res.status(200).send({message:'successfuly modified the announcement'}) 
}
catch (error)
{
    console.log(error)
    res.status(500).send({message:'something went wrong , please try again'})
}
}

export async function addPictureToUserAnnouncement(req,res)
{
    /*
    * - get announcement id and picture from request 
    * - check if the user owns the announcement
    * - confirm the number of pictures that the announcement already has
    * - upload the image 
    * - add its info to the db 
    */
    try{
        const announcementId = req?.body?.announcementId;
        const userId = req?.tokenUserId;
        const announcementPictures = req?.files
        if(!tokenUserIdMatchesAnnouncementUserId(userId,announcementId))
        {
            res.status(403).send({message:'you have to own the announcement to perform this action'})
            return;
        }
        if(!canAddNewAnnouncementPictures(announcementId))
        {
            res.status(409).send({message:'this announcement already has the max number of pictures'})
            return;
        }
        await uploadAnnouncementPicturesAndStoreThem(announcementPictures,announcementId)
        res.status(201).send({message:'successfuly added the picture to the announcement'})
    }
    catch(error)
    {
        console.log(error)
        res.status(500).send({message:'something went wrong , please try again'})
    }
}

export async function deletePictureFromUserAnnouncement(req,res)
{
    /*
    * - get announcement id and picture url from request 
    * - check if the user owns the announcement 
    * - delete it from image storage 
    * - delete its info from the database
    */
    try{
        const announcementId = req?.body?.announcementId;
        const userId = req?.tokenUserId;
        const pictureLink = req?.pictureLink;
        if(!tokenUserIdMatchesAnnouncementUserId(userId,announcementId))
        {
            res.status(403).send({message:'you have to own the announcement to perform this action'})
            return;
        }
        await deleteAnnouncementPicture(pictureLink)
        res.status(201).send({message:'successfuly deleted the picture from the announcement'})
    }
    catch(error)
    {
        console.log(error)
        res.status(500).send({message:'something went wrong , please try again'})
    }
}

export async function deleteUserAnnouncement(req,res)
{
    /*
    * - get user id from token ✅
    * - get announcement id from request ✅
    * - confirm user id matches the user id of the announcement ✅ 
    * - delete pictures of the announcement ❓
    * - delete the announcement ✅
*/
try{
    const userId = req?.tokenUserId;
    const announcementId = req?.query?.announcementId
    if(!tokenUserIdMatchesAnnouncementUserId(userId,announcementId))
    {
        res.status(403).send({message:'you have to own the announcement to perform this action'})
        return;
    }
    await deleteAnnouncement(announcementId)
    res.status(200).send({message:'successfuly modified the announcement'}) 
}
catch (error)
{
    console.log(error)
    res.status(500).send({message:'something went wrong , please try again'})
}
}

export async function getBookByISBN(req,res)
{
    /*
    * - get isbn from request
    * - invalidate isbn
    * - fetch book 
    * -- seek book in db
    * -- return if found
    * -- fetch openLibrary api if not
    * -- store in as a book in db 
    * -- return final result
*/
    try{
        const isbn = req?.query?.isbn
        if(!await isIsbnValid(isbn))
        {
            res.status(400).send({message:'isbn is invalid'})
            return;
        }
        const book = await fetchBook(isbn)
        console.log(book)
        if(book)
        {
            res.status(200).send({book:book})
            return;
        }
        res.status(404).send({message:'couldn\'t find this book'})
        return;
    }
    catch (error)
    {
        console.log(error)
        res.status(500).send({message:'something went wrong , please try again'})
    }
}

export async function getPriceIndex(req,res)
{
    /* 
    * - get isbn and price
    * - check if book is in db 
    * - get the average of prices for this book from announcements with coefficient of 1 and sold books with coefficient of 2 which is the price index
    */
    try{
        const isbn = req?.query?.isbn
        if(!isIsbnValid(isbn))
        {
            res.status(400).send({message:'isbn is invalid'})
            return;
        }
        const book = await fetchBookFromDb(isbn)
        if(!book)
        {
            res.status(404).send({message:'can\'t calculate the price index for this book'})
            return;
        }
        const priceIndex = await calculatePriceIndex(isbn)
        console.log(priceIndex)
        if(!priceIndex)
        {
            res.status(404).send({message:'can\'t calculate the price index for this book'})
            console.log('price index is 0')
            return;
        }
        res.status(200).send({priceIndex:priceIndex})
    }
    catch (error)
    {
        console.log(error)
        res.status(500).send({message:'something went wrong , please try again'})
    }
}