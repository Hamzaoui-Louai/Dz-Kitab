//imports 
import { v2 as cloudinary } from 'cloudinary';
import streamifier from 'streamifier';
import dotenv from 'dotenv';

dotenv.config();

//cloudinary config
    cloudinary.config({ 
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
        api_key: process.env.CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET
    });
    

//upload a picture
async function uploadImage(imageBuffer,uploadSettings)
{
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
        uploadSettings,
        (error, result) => {
            if (error) return reject(error);
            resolve(result);
        }
    );

    streamifier.createReadStream(imageBuffer).pipe(uploadStream);
    });
}
//Create (upload an image)

export async function uploadNewImage(imageBuffer) {
    try
    {
        const result = await uploadImage(imageBuffer,{ folder: "Dz-Kitab" })
        return result;
    }
    catch(error)
    {
        throw(error)
    }
}

//Update (modify an image)

export async function modifyImage(imageBuffer,imagePublicId) {
    try
    {
        const result = await uploadImage(imageBuffer,{ folder: "Dz-Kitab" ,public_id: imagePublicId, overwrite: true})
        return result;
    }
    catch(error)
    {
        throw(error)
    }
}

//Delete (delete an image)

export async function deleteImage(imagePublicId) {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.destroy(imagePublicId, (error, result) => {
            if (error) return reject(error);
            resolve(result);
        });
    });
}