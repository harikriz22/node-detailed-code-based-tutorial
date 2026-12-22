// Routes for /students. REST idea: the URL names the resource, and the HTTP method says what to do with it.

const express = require("express"); // needed for Router
const students = require("../data/students"); // ../ = one folder up
const router = express.Router(); // a mini app that holds only these routes

router.get("/", (req, res) => { // GET /students
  res.json(students); // send all students
}); // end of the route

router.get("/:id", (req, res) => { // GET /students/1
  const student = students.find((s) => s.id === Number(req.params.id)); // the id in the URL is text, so convert it
  if (!student) return res.status(404).json({ message: "Student not found" }); // unknown id
  res.json(student); // send this student
}); // end of the route

router.post("/", (req, res) => { // POST /students
  const { name, course } = req.body || {}; // take the two fields; || {} because the body may be missing
  if (!name || !course) return res.status(400).json({ message: "name and course are required" }); // check the input
  const student = { id: students.length + 1, name, course }; // { name } is short for { name: name }
  students.push(student); // save it in the array
  res.status(201).json(student); // 201 = created
}); // end of the route

module.exports = router; // share it with server.js
