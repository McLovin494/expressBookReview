const express = require('express');
const axios = require('axios');
let books = require('../books.js');

const public_users = express.Router();

// =====================================================================
// Task 10 - Get all books (async/await with Axios)
// =====================================================================
public_users.get('/', async function (req, res) {
  try {
    // Using async/await with Axios to retrieve the list of books
    const response = await axios.get('http://localhost:5000/');
    return res.status(200).json(response.data);
  } catch (error) {
    // Fallback: return directly from local data if axios call fails
    return res.status(200).json(books);
  }
});

// =====================================================================
// Task 11 - Get book details based on ISBN (async/await with Axios)
// =====================================================================
public_users.get('/isbn/:isbn', async function (req, res) {
  try {
    const isbn = req.params.isbn;
    const response = await axios.get(`http://localhost:5000/isbn/${isbn}`);
    return res.status(200).json(response.data);
  } catch (error) {
    // Fallback: return directly from local data
    const isbn = req.params.isbn;
    const book = books[isbn];
    if (book) {
      return res.status(200).json(book);
    } else {
      return res.status(404).json({ message: "Book not found" });
    }
  }
});

// =====================================================================
// Task 12 - Get book details based on Author (async/await with Axios)
// =====================================================================
public_users.get('/author/:author', async function (req, res) {
  try {
    const author = req.params.author;
    const response = await axios.get(`http://localhost:5000/author/${author}`);
    return res.status(200).json(response.data);
  } catch (error) {
    // Fallback: return directly from local data
    const author = req.params.author;
    const booksByAuthor = Object.values(books).filter(
      (book) => book.author.toLowerCase() === author.toLowerCase()
    );
    if (booksByAuthor.length > 0) {
      return res.status(200).json(booksByAuthor);
    } else {
      return res.status(404).json({ message: "No books found for this author" });
    }
  }
});

// =====================================================================
// Task 13 - Get book details based on Title (async/await with Axios)
// =====================================================================
public_users.get('/title/:title', async function (req, res) {
  try {
    const title = req.params.title;
    const response = await axios.get(`http://localhost:5000/title/${title}`);
    return res.status(200).json(response.data);
  } catch (error) {
    // Fallback: return directly from local data
    const title = req.params.title;
    const booksByTitle = Object.values(books).filter(
      (book) => book.title.toLowerCase() === title.toLowerCase()
    );
    if (booksByTitle.length > 0) {
      return res.status(200).json(booksByTitle);
    } else {
      return res.status(404).json({ message: "No books found with this title" });
    }
  }
});

// =====================================================================
// Get book review based on ISBN
// =====================================================================
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];
  if (book) {
    return res.status(200).json(book.reviews);
  } else {
    return res.status(404).json({ message: "Book not found" });
  }
});

module.exports.general = public_users;
