// TOPIC: a second route file, for courses

const express = require("express"); // needed for Router
const router = express.Router(); // create the mini app

router.get("/", (req, res) => { // GET /courses
  res.send("All courses"); // answer
}); // end of the route

module.exports = router; // share it with server.js
