import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const protectRoute = async(req, resp , next)=>{
    try {
        const token = req.cookies.jwt;
        if(!token){
            return resp.status(401).json({message:"Unauthorized - No Token Provided"});

        }
        const decoded =  jwt.verify(token, process.env.JWT_SECRET);
         if(!decoded){
            return resp.status(401).json({message:"Unauthorized - Invalid Token"});
        }
        const user = await User.findById(decoded.userId).select("-password");
        if(!user){
           return resp.status(400).json({message:"User not found"}); 
        }
        req.user = user ;
        next()
        }catch (error){
       console.log(error, "error");
       return resp.status(500).json({message:"Internal Server Error"}); 
    }
}