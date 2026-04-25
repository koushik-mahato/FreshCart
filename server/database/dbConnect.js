const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("✅ MongoDB connected");
    });

    mongoose.connection.on("error", (err) => {
      console.error("❌ MongoDB connection error:", err);
    });

    mongoose.connection.on("disconnected", () => {
      console.log("⚠️ MongoDB disconnected");
    });

    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "GroceryStore",
    });
  } catch (error) {
    console.error("❌ Failed to connect MongoDB:", error.message);
  }
};

module.exports = connectDB;
