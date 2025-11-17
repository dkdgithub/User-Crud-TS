import mongoose from "mongoose";

export const connectDB = async() => {
    try {
        await mongoose.connect("mongodb://localhost:27017/userdb");
        console.log("DB connected successfully");
    } catch (error) {
        console.error("Error in connection: ", error);
    }
};