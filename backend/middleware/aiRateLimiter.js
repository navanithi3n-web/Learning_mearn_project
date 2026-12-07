import {rateLimit } from "express-rate-limit";

const aiRateLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    limit:6,
    standardHeaders:true,
    legacyHeaders: false,
    message:{
        success: false,
        message:"Too many ai request, wait until i give"}
    });

export default aiRateLimiter;