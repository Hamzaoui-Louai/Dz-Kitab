import express from 'express';
import dotenv from 'dotenv';
import authRouter from './routes/authRoutes.js'
import { getUserIdByToken } from './middleware/authMiddleware.js';

dotenv.config();

export const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json())

app.use('/api/auth',authRouter)

//catching invalid routes and http methods 
function catchInvalidRouteOrHttpMethod(req,res)
{
    res.status(404).send({message:'invalid url or http method'})
}

app.use(catchInvalidRouteOrHttpMethod)

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});