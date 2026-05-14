# Express Book Review API
## IBM Full Stack Developer Certification — Final Project

A RESTful API built with Node.js and Express for managing book reviews.

---

## Setup & Run

```bash
npm install
npm start
```

Server runs on **http://localhost:5000**

---

## All cURL Commands (for submission)

### Task 1 — githubrepo
```bash
curl -s https://api.github.com/repos/YOUR_USERNAME/expressBookReview | python3 -m json.tool
```

### Task 2 — getallbooks
```bash
curl -s localhost:5000/ | python3 -m json.tool
```

### Task 3 — getbooksbyISBN
```bash
curl -s localhost:5000/isbn/8 | python3 -m json.tool
```

### Task 4 — getbooksbyauthor
```bash
curl -s localhost:5000/author/unknown | python3 -m json.tool
```

### Task 5 — getbooksbytitle
```bash
curl -s "localhost:5000/title/pride%20and%20prejudice" | python3 -m json.tool
```

### Task 6 — getbookreview
```bash
curl -s localhost:5000/review/8 | python3 -m json.tool
```

### Task 7 — register
```bash
curl -s -X POST localhost:5000/register \
  -H "Content-Type: application/json" \
  -d '{"username": "darthvader", "password": "iamyourfather"}' | python3 -m json.tool
```

### Task 8 — login
```bash
curl -s -X POST localhost:5000/customer/login \
  -H "Content-Type: application/json" \
  -d '{"username": "darthvader", "password": "iamyourfather"}' \
  -c cookies.txt | python3 -m json.tool
```
> Copy the token from the response for Tasks 9 and 10.

### Task 9 — reviewadded
```bash
curl -s -X PUT "localhost:5000/customer/auth/review/1?review=This%20is%20the%20worst%20book%20ever" \
  -b cookies.txt | python3 -m json.tool
```

### Task 10 — deletereview
```bash
curl -s -X DELETE localhost:5000/customer/auth/review/1 \
  -b cookies.txt | python3 -m json.tool
```

### Task 11 — general.js GitHub URL
```
https://github.com/YOUR_USERNAME/expressBookReview/blob/main/router/general.js
```

---

## Project Structure

```
expressBookReview/
├── index.js              # Main entry point
├── books.js              # Book data (10 books)
├── users.js              # Registered users store
├── package.json
├── README.md
└── router/
    ├── general.js        # Public routes with async/await + Axios (Task 11)
    └── auth_users.js     # Authenticated routes (login, add/delete review)
```
