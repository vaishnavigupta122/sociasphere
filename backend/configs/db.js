import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // connection events
    mongoose.connection.on("connected", () =>
      console.log("Database Connected with mongodb ")
    );

    await mongoose.connect(`${process.env.MONGODB_URL}/SociaSphere `);
  }
  catch (error) {
    console.log("MongoDB connection error:", error.message);
  }
};

export default connectDB;
