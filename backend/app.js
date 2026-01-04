// backend/app.js
const express = require("express");
const mongoose = require("mongoose");
const bookRoutes = require("./routes/bookRoutes");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/libraryDB");

app.use("/api/books", bookRoutes);

app.listen(5000, () => console.log("Server running on 5000"));
