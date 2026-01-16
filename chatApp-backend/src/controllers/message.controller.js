import User from "../models/user.model.js";
import Message from "../models/message.model.js";
import cloudinary from "../lib/cloudinary.js";
import { getReceiverSocketId } from "../lib/socket.js";
import { io } from "../lib/socket.js";
export const getUsersForSidebar = async (req, resp) => {
    try {
        const loggedInUserID = req.user._id;
        const filteredUsers = await User.find({ _id: { $ne: loggedInUserID } }).select("-password");
        resp.status(200).json(filteredUsers);

    } catch (error) {
        console.error("Error in getUsersForSidebar", error.message);
        resp.status(500).json({ error: "Internal Server EROOR" });

    }
};


export const getMessages = async(req, resp)=>{
    try {
        const {id:userToChatId} = req.params;
        const myId = req.user._id;
        const messages  = await Message.find({
            $or : [
                {senderId:myId , reciverId : userToChatId},
                {senderId:userToChatId , reciverId:myId}
            ]
        });

        resp.status(200).json(messages);


    }catch(error){
    console.error(error.message);
    resp.status(500).json({message:"Internal Server Eroor"});
    }

}

export const sendMessage = async(req, resp)=>{
    try{
        const {text , image} = req.body;
        const { id:  reciverId} = req.params;
        const senderId =req.user._id;
        let imageUrl;
        if(image){
            const uploadResponse = await cloudinary.uploader.upload(image);
            imageUrl = uploadResponse.secure_url;
        }
        const newMessage = new Message({
            senderId,
            reciverId, 
            text, 
            image:imageUrl,
        })


   await newMessage.save();
   //Socket for realtime message functionality = socket.io

   const receiverSocketId=getReceiverSocketId(reciverId);
   if(receiverSocketId){
    io.to(receiverSocketId).emit("newMessage",newMessage);

   }

   resp.status(201).json(newMessage);

    } catch(error){
        console.error(error, "error");
        resp.status(500).json({message:"Internal Server Error"});
    }
}

