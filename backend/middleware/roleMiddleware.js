 const roleMiddleware = (...allowedRoles) =>{                               // allowedroles
    return (req,res,next)=>{
        if(!allowedRoles.includes(req.user.roles))
        {
            return res.status(403).json({
                message: "Access denied",
                roles: req.user.roles,
            });
        }
        next();

 }};
 export default roleMiddleware;