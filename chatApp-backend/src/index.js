import express from "express";
import dotenv from "dotenv"; 
import authRoutes from "./routes/auth.route.js";
import cookieParser from "cookie-parser";
import { connectDb } from "./lib/db.js";
dotenv.config();
const PORT = process.env.PORT;
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth",authRoutes)


app.listen(PORT,()=>{
    console.log(`server running on port : ${PORT}`);
    connectDb();
})
