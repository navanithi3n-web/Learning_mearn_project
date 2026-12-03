import jwt from "jsonwebtoken"
 
const authMiddleware=(req,res,next) =>
{
    // get the token
    const token =req.cookies.token;
    if(!token)
        {
            return res.status(401).json({
                message:"Please login first"
            });
        } 
    

  try{
    const decoded=jwt.verify(
        token,
        process.env.JWT_SECRET

    );
    // store the user information 
    req.user = decoded;
    next();

  }
  catch(error)
  {
    res.status(401).json({
        message:"Invalid token"
    })
  }};
  export default authMiddleware;

  