const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect( process.env.MONGO_URI ||
      "mongodb+srv://indrasena:Indra%40321@cluster0.trgvqbz.mongodb.net/mern_auth?retryWrites=true&w=majority"
    );

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("Database connection error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;