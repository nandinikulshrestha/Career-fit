const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      process.env.MongoDB_Url || "mongodb://127.0.0.1:27017/myDatabase"
    );

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log("Database Connection Failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
