const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Contact Routes (THIS IS ROUTE LINE)
app.use("/api/contacts", require("./contactRoutes"));

console.log("Server is running..."); // 👈 ADD THIS HERE

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});