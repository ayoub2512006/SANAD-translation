
const express = require("express");
const router = express.Router();
const bookingController = require("./bookingController");

router.post("/", bookingController.create);

module.exports = router;