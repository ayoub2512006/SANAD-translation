
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// =========================
// PORT (IMPORTANT for Render)
// =========================
const PORT = process.env.PORT || 5000;
const SECRET_KEY = "supersecretkey";

// =========================
// Serve frontend
// =========================
app.use(express.static(path.join(__dirname, "../client")));

// =========================
// Admin Account (Demo)
// =========================
const admin = {
  username: "admin",
  password: '$2b$08$qwXctD3cNWyw0/oSdha2FeYPaLp8zH2G8Ymw9O16xBlVaWFarDgnq'

};

// =========================
// Fake Database
// =========================
let bookings = [
  {
    id: 1,
    name: "Ali",
    service: "Translation",
    date: "2026-03-10",
    status: "pending"
  }
];

let users = [];

// =========================
// JWT Middleware
// =========================
function verifyToken(req, res, next) {
  const bearerHeader = req.headers["authorization"];

  if (!bearerHeader) {
    return res.status(403).json({ message: "Access denied" });
  }

  const token = bearerHeader.split(" ")[1];

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Invalid token" });
    }

    req.user = decoded;
    next();
  });
}

// =========================
// LOGIN ADMIN
// =========================
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (username !== admin.username) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const isValid = bcrypt.compareSync(password, admin.password);

  if (!isValid) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { username: admin.username },
    SECRET_KEY,
    { expiresIn: "2h" }
  );

  res.json({ token });
});

// =========================
// REGISTER CLIENT
// =========================
app.post("/api/register", (req, res) => {
  const { email, password } = req.body;

  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = bcrypt.hashSync(password, 8);

  const newUser = {
    id: users.length + 1,
    email,
    password: hashedPassword
  };

  users.push(newUser);

  res.status(201).json({ message: "Account created" });
});

// =========================
// CLIENT LOGIN
// =========================
app.post("/api/client-login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const isValid = bcrypt.compareSync(password, user.password);

  if (!isValid) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: "client" },
    SECRET_KEY,
    { expiresIn: "2h" }
  );

  res.json({ token });
});

// =========================
// BOOKINGS (USER)
// =========================
app.get("/api/my-bookings", verifyToken, (req, res) => {
  const userBookings = bookings.filter(b => b.userId === req.user.id);
  res.json(userBookings);
});

// =========================
// GET BOOKINGS
// =========================
app.get("/api/bookings", verifyToken, (req, res) => {
  res.json(bookings);
});

// =========================
// CREATE BOOKING
// =========================
app.post("/api/bookings", verifyToken, (req, res) => {
  const newBooking = {
    id: bookings.length + 1,
    userId: req.user.id,
    service: req.body.service,
    language: req.body.language,
    date: req.body.date,
    time: req.body.time,
    name: req.body.name,
    phone: req.body.phone,
    notes: req.body.notes,
    status: "pending"
  };

  bookings.push(newBooking);

  res.status(201).json({ message: "Booking created" });
});

// =========================
// UPDATE BOOKING
// =========================
app.put("/api/bookings/:id", verifyToken, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  bookings = bookings.map(b =>
    b.id == id ? { ...b, status } : b
  );

  res.json({ message: "Updated" });
});

// =========================
// START SERVER
// =========================
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});