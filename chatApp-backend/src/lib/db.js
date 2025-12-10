import mongoose from "mongoose";
export  const connectDb = async ()=>{
    try {
   
   const dbcon = await mongoose.connect(process.env.MONGODB_URL);
   console.log(`DB coonected : ${dbcon.connection.host}`);

    }catch(error) {
        console.log("error", error);

    }
} 