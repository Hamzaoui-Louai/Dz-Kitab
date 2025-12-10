//imports
import * as z from "zod"

//announcement controllers util functions
function isAnnouncementInfoValid(announcementInfo)
{
    const announcementInfoSchema = z.object({
        email: z.string().min(5).regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/),
        bookISBN: z.string().length(13),
        title: z.string(),
        author: z.string(),
        publisher: z.string().optional(),
        description: z.string().optional(),
        publishDate: z.string().length(4).optional(), //just the year
        language: z.string().optional(),
        state: z.int(),
        price: z.float32(),
        sellerMessage: z.string().optional()
        /*
        bookISBN String 
        userId Int 
        title String
        author String
        publisher String?
        description String?
        publishDate String? @db.Char(4)
        language String?
        coverPictureLink String?
        state Int 
        price Float
        sellerMessage String?
        */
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


//controllers
export async function addAnnouncement(req,res)
{
/*
    * - get textual details from request
    * - invalidate details
    * - get pictures from request 
    * - create a new announcement in db and get its id
    * - call api to store pictures 
    * - store their url in db
*/
    try{
        const announcementInfo = {
            email: req?.body?.email,
            bookISBN: req?.body?.bookISBN,
            title: req?.body?.title,
            author: req?.body?.author,
            publisher: req?.body?.publisher,
            description: req?.body?.description,
            publishDate: req?.body?.publishDate, //just the year
            language: req?.body?.language,
            state: req?.body?.state,
            price: req?.body?.price,
            sellerMessage: req?.body?.sellerMessage
        }
        if(!isAnnouncementInfoValid(announcementInfo))
        {
            res.status(400).send({message:'missing fields'})
            return;
        }
    }
    catch (error)
    {
        console.log(error)
        res.status(500).send({message:'something went wrong , please try again'})
    }
}

export async function getUserAnnouncements(req,res)
{

}

export async function getAnnouncementDetails(req,res)
{
    
}

export async function getAllAnnouncements(req,res)
{
    
}

export async function editUserAnnouncement(req,res)
{

}

export async function deleteAnnouncement(req,res)
{

}

export async function getBookByISBN(req,res)
{

}

export async function getPriceIndex(req,res)
{

}