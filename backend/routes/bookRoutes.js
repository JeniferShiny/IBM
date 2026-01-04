// backend/routes/bookRoutes.js
const express = require("express");
const Book = require("../models/bookModel");
const router = express.Router();

// ➕ CREATE
router.post("/", async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 📖 READ All Books
router.get("/", async (req, res) => {
  const books = await Book.find({});
  res.json(books);
});

// 📖 Books by Category
router.get("/category/:cat", async (req, res) => {
  const books = await Book.find({ category: req.params.cat });
  res.json(books);
});

// 📖 Books After Year 2015
router.get("/after2015", async (req, res) => {
  const books = await Book.find({ publishedYear: { $gt: 2015 } });
  res.json(books);
});

// 📍 Get book by ID
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: "Invalid book ID" });
  }
});

// ✏️ UPDATE increase or decrease availableCopies or change category
router.put("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: "Book not found" });

    if (req.body.availableCopies < 0)
      return res.status(400).json({ error: "Copies cannot be negative" });

    Object.assign(book, req.body);
    await book.save();
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 🗑 DELETE if copies = 0
router.delete("/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ error: "Book not found" });

  if (book.availableCopies > 0)
    return res.status(400).json({ error: "Cannot delete book with copies > 0" });

  await book.remove();
  res.json({ message: "Book deleted" });
});

module.exports = router;
