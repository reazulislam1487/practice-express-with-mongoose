import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGO_URI, {});
    console.log("Mongoose Connected");
  } catch (error) {
    console.error("error from Mongoose", error.message);
  }
};

export default connectDB;
