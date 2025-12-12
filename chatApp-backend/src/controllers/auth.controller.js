import cloudinary from "../lib/cloudinary.js";
import { genrateToken } from "../lib/utils.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

export const signup = async (req, resp) => {
    try {
        const { fullName, email, password } = req.body;

        if (!fullName || !email || !password) {
            return resp.status(400).json({ message: "All fields are required" });
        }
        if (password.length < 6) {
            return resp.status(400).json({ message: "Password must be atleast 6 characters" });
        }
        const user = await User.findOne({ email })
        if (user) {
            return resp.status(400).json({ message: "Email already Exist" });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = new User({
            fullName,
            email,
            password: hashedPassword
        })
        if (newUser) {
            genrateToken(newUser._id, resp);
            await newUser.save();
            return resp.status(201).json({
                _id: newUser._id,
                fullName: newUser.fullName,
                email: newUser.email,
                profilePic: newUser.profilePic
            })


        } else {
            return resp.status(400).json({ message: "Invalid user data" });
        }

    } catch (err) {
        console.log(err)
        return resp.status(500).json({ message: "Internal Server Error" })
    }
}

export const login = async (req, resp) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email: email });
        if (!user) {
            return resp.status(400).json({ message: "Invalid Credentials" });
        }
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return resp.status(400).json({ message: "Invalid Credentials" });
        }
        genrateToken(user._id, resp);
        return resp.status(200).json({
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            profilePic: user.profilePic

        })

    } catch (error) {
        console.log(error, "error");
        return resp.status(500).json({ mesaage: "Internal Server Error" })
    }
}

export const logout = (req, resp) => {
    try {
        resp.cookie("jwt", "", { maxAge: 0 });
        return resp.status(200).json({ message: "Logged out Sucessfully" });


    } catch (err) {
        console.log(err, "error");
        return resp.status(500).json({ message: "Internal Server Error" });
    }
}

export const updateProfile = async (req, resp) => {
    try {
        const { profilePic } = req.body;
        const userId = req.user._id;
        if (!profilePic) {
            return resp.status(400).json({ message: "Profile Picture is required" });
        }
        const uploadResponse = await cloudinary.uploader(profilePic);
        const updatedUser = await User.findByIdAndUpdate(userId, { profilePic: uploadResponse.secure_url }, { new: true });


        resp.status(200).json(updatedUser);
    }
    catch (error) {
        console.log(error, "error");
        return resp.status(500).json({ message: "Internal Server Error" });
    }

}
export const checkAuth = (req, resp)=>{
    try {
        resp.status(200).json({message:"User Verified"})

    }catch(error){
        console.log(error, "error in checking auth");
        resp.status(500).json({message:"Internal Server Error"});

    }
}