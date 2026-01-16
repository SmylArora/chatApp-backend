import express from "express";
import dotenv from "dotenv"; 
import authRoutes from "./routes/auth.route.js";
import messageRoutes from './routes/message.routes.js'
import cookieParser from "cookie-parser";
import cors from "cors";
import { app  , server} from "./lib/socket.js";
import { connectDb } from "./lib/db.js";
dotenv.config();
const PORT = process.env.PORT;
// app.use(express.json());
app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());

app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use("/api/auth",authRoutes);
app.use("/api/messages",messageRoutes);


server.listen(PORT,()=>{
    console.log(`server running on port : ${PORT}`);
    connectDb();
})
