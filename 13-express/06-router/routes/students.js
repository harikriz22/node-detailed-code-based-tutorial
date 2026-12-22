// TOPIC: express.Router() - a mini app that only holds routes

const express = require("express"); // needed for Router
const router = express.Router(); // create the mini app

router.get("/", (req, res) => { // "/" here means /students, because server.js adds that part
  res.send("All students"); // answer for GET /students
}); // end of the route
router.post("/", (req, res) => { // POST /students
  res.status(201).send("Student created"); // 201 = created
}); // end of the route
router.get("/:id", (req, res) => { // GET /students/5
  res.type("text").send("Student " + req.params.id); // plain text, because the value comes from the user
}); // end of the route

module.exports = router; // share it with server.js
