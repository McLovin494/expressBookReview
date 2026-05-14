const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session');
const customer_routes = require('./router/auth_users.js').authenticated;
const genl_routes = require('./router/general.js').general;

const app = express();
const PORT = 5000;
const JWT_SECRET = "fingerprint_customer";

app.use(express.json());

// Session middleware
app.use(
  '/customer',
  session({
    secret: 'fingerprint_customer',
    resave: true,
    saveUninitialized: true
  })
);

// JWT Authentication middleware for protected routes
app.use('/customer/auth/*', function auth(req, res, next) {
  if (req.session.authorization) {
    const token = req.session.authorization['accessToken'];
    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (!err) {
        req.user = user;
        next();
      } else {
        return res.status(403).json({ message: "User not authenticated" });
      }
    });
  } else {
    return res.status(403).json({ message: "User not logged in" });
  }
});

// =====================================================================
// POST /register — Register a new user
// =====================================================================
app.post('/register', (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  const users = require('./router/auth_users.js').users;
  const isValid = require('./router/auth_users.js').isValid;

  if (isValid(username)) {
    return res.status(409).json({ message: "User already exists!" });
  }

  users.push({ username, password });
  return res.status(200).json({ message: "User successfully registered. Please login." });
});

// Mount routers
app.use('/customer', customer_routes);
app.use('/', genl_routes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`\nAvailable endpoints:`);
  console.log(`  GET    http://localhost:${PORT}/                        - Get all books`);
  console.log(`  GET    http://localhost:${PORT}/isbn/:isbn               - Get book by ISBN`);
  console.log(`  GET    http://localhost:${PORT}/author/:author           - Get books by author`);
  console.log(`  GET    http://localhost:${PORT}/title/:title             - Get books by title`);
  console.log(`  GET    http://localhost:${PORT}/review/:isbn             - Get book reviews`);
  console.log(`  POST   http://localhost:${PORT}/register                 - Register new user`);
  console.log(`  POST   http://localhost:${PORT}/customer/login           - Login`);
  console.log(`  PUT    http://localhost:${PORT}/customer/auth/review/:isbn - Add/modify review`);
  console.log(`  DELETE http://localhost:${PORT}/customer/auth/review/:isbn - Delete review`);
});
