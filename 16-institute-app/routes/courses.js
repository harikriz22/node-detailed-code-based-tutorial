// Routes for /courses (practice exercise 6: one GET and one POST)

const express = require("express"); // needed for Router
const courses = require("../data/courses"); // the data
const router = express.Router(); // create the router

router.get("/", (req, res) => { // GET /courses
  res.json(courses); // send all courses
}); // end of the route

router.post("/", (req, res) => { // POST /courses
  const { title } = req.body || {}; // take the title
  if (!title) return res.status(400).json({ message: "title is required" }); // check the input
  const course = { id: courses.length + 1, title }; // build the new course
  courses.push(course); // save it
  res.status(201).json(course); // 201 = created
}); // end of the route

module.exports = router; // share it with server.js
