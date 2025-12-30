import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("MONGO URL = ", process.env.MONGODB_URL); // DEBUG

    await mongoose.connect(process.env.MONGODB_URL, {
      dbName: "menu",
    });

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("MongoDB Connection Failed:", error.message);
    throw error; // important
  }
};

export default connectDB;
