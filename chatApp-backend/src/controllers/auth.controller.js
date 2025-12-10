import { genrateToken } from "../lib/utils.js";
import User from "../models/user.model.js";
import bcrypt, { hashSync } from "bcryptjs";

export const signup = async(req, resp)=>{
   try {
    const {fullName ,email,  password} = req.body;
   if(password<6) {
    return resp.status(400).json({message:"Password must be atleast 6 characters"});
    }
    const user = await User.findOne({email})
    if(user){
        resp.status(400).json({message:"Email already Exist"});
    }
    const salt = await bcrypt.genSalt(10) ;
    hashedPassword = await bcrypt.hash(password, salt);
    const newUser = new User({
        fullName,
        email,
        password: hashedPassword
    })
    if(newUser){
    genrateToken(newUser._id ,resp);
    await newUser.save();
    resp.status(400).json({
        _id:newUser._id, 
        fullName:newUser.fullName,
        email:newUser.email,
        profilePic:newUser.profilePic
    })


    }else {
        resp.status(400).json({message:"Invalid user data"});
    }

   } catch(err){
    console.log(err)
    resp.status(500).json({message:"Internal Server Error"})
   }
}

export const login =(req, resp)=>{
    resp.send("login route");
}
export const logout =(req, resp)=>{
    resp.send("logput route");
}