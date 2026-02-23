import mongoose from "mongoose";

export const connectDb = async () => {
    console.log(process.env.MONGO_URI)
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("connected to mongodb successfully !!")
    } catch (error) {
        console.log("error while connect to db", error)
        process.exit();
    }
}