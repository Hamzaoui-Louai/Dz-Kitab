import express from 'express';
import dotenv from 'dotenv';
import authRouter from './routes/authRoutes.js'
import announcementRouter from './routes/announcementRoutes.js'
import userRouter from './routes/userRoutes.js'
import purchaseRequestRouter from './routes/purchaseRequestsRoutes.js'
import { uploadNewImage } from './utils/picturesUtils.js';
import { uploadPfpMiddleware } from './middleware/picturesMiddleware.js';
import cors from "cors";

dotenv.config();

export const app = express();
const PORT = process.env.PORT || 3000;
console.log(process.env.FRONT_END_URL)
app.use(
  cors({
    origin: process.env.FRONT_END_URL, // your frontend URL
    //origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // optional, if you use cookies
  }),
);

app.use(express.json())

app.use('/api/auth',authRouter)

app.use('/api/announcement',announcementRouter)

app.use('/api/user',userRouter)

app.use('/api/purchaseRequest',purchaseRequestRouter)

app.get("/health", (_, res) => res.send("ok"));

//catching invalid routes and http methods
function catchInvalidRouteOrHttpMethod(req, res) {
  res.status(404).send({ message: "invalid url or http method" });
}

app.use(catchInvalidRouteOrHttpMethod);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
