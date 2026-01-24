import express from 'express';
import dotenv from 'dotenv';
import authRouter from './routes/authRoutes.js'
import announcementRouter from './routes/announcementRoutes.js'
import purchaseRequestsRouter from './routes/purchaseRequestsRoutes.js';
import { uploadNewImage } from './utils/picturesUtils.js';
import { uploadPfpMiddleware } from './middleware/picturesMiddleware.js';

dotenv.config();

export const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json())

app.use('/api/auth',authRouter)

app.use(express.json())

app.use('/api/auth',authRouter)

app.use('/api/announcement',announcementRouter)

app.use('/api/purchase-request', purchaseRequestsRouter)


//catching invalid routes and http methods 
function catchInvalidRouteOrHttpMethod(req,res)
{
    res.status(404).send({message:'invalid url or http method'})
}

app.use(catchInvalidRouteOrHttpMethod)

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});


import prisma from "./prisma/prismaClient.js";

const test = async () => {
  const users = await prisma.users.findMany();
  console.log(users);
};

test();
