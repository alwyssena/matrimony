const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const User = require("./models/users");
const connectDB = require("./config/db");
const app = express();
const PORT = process.env.PORT || 5000;
const homeRoute = require("./routes/home");
connectDB();

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/api/auth", require("./routes/auth"));
app.use("/api/home", homeRoute);
    

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});