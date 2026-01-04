// backend/seeder.js
const mongoose = require("mongoose");
const Book = require("./models/bookModel");

mongoose.connect("mongodb://localhost:27017/libraryDB");

const books = [
  { title:"1984", author:"George Orwell", category:"Fiction", publishedYear:1949, availableCopies:5 },
  { title:"Sapiens", author:"Yuval Noah Harari", category:"History", publishedYear:2011, availableCopies:3 },
  { title:"Atomic Habits", author:"James Clear", category:"Self Help", publishedYear:2018, availableCopies:4 },
  { title:"Rich Dad Poor Dad", author:"Robert Kiyosaki", category:"Finance", publishedYear:1997, availableCopies:2 },
  { title:"The Alchemist", author:"Paulo Coelho", category:"Fiction", publishedYear:1988, availableCopies:6 },
  { title:"Clean Code", author:"Robert C. Martin", category:"Programming", publishedYear:2008, availableCopies:1 },
  { title:"Deep Work", author:"Cal Newport", category:"Productivity", publishedYear:2016, availableCopies:3 }
];

Book.insertMany(books).then(() => {
  console.log("Books added");
  mongoose.connection.close();
});
