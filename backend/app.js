import express from 'express';
import helmet from 'helmet';
import errorHandler from './middleware/errorHandler.js';
import studentRouter from './route/studentRouter.js';
import cors from 'cors';
import cookieParser from "cookie-parser";
import aiRouter from './route/aiRouter.js';
const app = express();
const CLIENT_URL = process.env.CLIENT_URL?.replace(/\/+$/, "");

app.use(cors({
    origin: CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json()) 
//cookieParser
app.use(cookieParser());
app.use(helmet())
app.use("/api/students", studentRouter)

app.get('/api/student',(req,res)=>{
    res.json({message:"Student API Route"})
});
app.get("/health",(req,res)=>{
    res.status(200).json(
        {
            success:true,
            message:"Backend is running"
        }
    )
})
app.get('/api/test',(req,res,next)=>{
    next(new Error("Internal Server Error(Demo)"))
})
app.use(express.json());
app.use("/api/ai", aiRouter)
app.use(errorHandler)
export default app;