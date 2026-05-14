const express = require('express');
const jwt = require('jsonwebtoken');
let books = require('../books.js');
const regd_users = express.Router();

let users = require('../users.js');

const JWT_SECRET = "fingerprint_customer";

// Helper: check if username is valid (already registered)
const isValid = (username) => {
  let userswithsamename = users.filter((user) => user.username === username);
  return userswithsamename.length > 0;
};

// Helper: check if username + password match
const authenticatedUser = (username, password) => {
  let validusers = users.filter(
    (user) => user.username === username && user.password === password
  );
  return validusers.length > 0;
};

// =====================================================================
// POST /customer/login — Login as a registered user
// =====================================================================
regd_users.post('/login', (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  if (!isValid(username)) {
    return res.status(404).json({ message: "User not found. Please register first." });
  }

  if (!authenticatedUser(username, password)) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // Generate JWT token
  const accessToken = jwt.sign(
    { username: username },
    JWT_SECRET,
    { expiresIn: '1h' }
  );

  // Save token in session
  req.session.authorization = { accessToken, username };

  return res.status(200).json({
    message: "User successfully logged in.",
    token: accessToken
  });
});

// =====================================================================
// PUT /customer/auth/review/:isbn — Add or modify a book review
// =====================================================================
regd_users.put('/auth/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const review = req.query.review || (req.body && req.body.review);
  const username = req.session.authorization?.username;

  if (!username) {
    return res.status(403).json({ message: "User not logged in" });
  }

  if (!review) {
    return res.status(400).json({ message: "Review text is required" });
  }

  if (!books[isbn]) {
    return res.status(404).json({ message: "Book not found" });
  }

  // Add or update review keyed by username
  books[isbn].reviews[username] = review;

  return res.status(200).json({
    message: "Review added/updated successfully",
    reviews: books[isbn].reviews
  });
});

// =====================================================================
// DELETE /customer/auth/review/:isbn — Delete a book review
// =====================================================================
regd_users.delete('/auth/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const username = req.session.authorization?.username;

  if (!username) {
    return res.status(403).json({ message: "User not logged in" });
  }

  if (!books[isbn]) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (!books[isbn].reviews[username]) {
    return res.status(404).json({ message: "No review found for this user" });
  }

  // Delete only the current user's review
  delete books[isbn].reviews[username];

  return res.status(200).json({ message: "Book review deleted." });
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
