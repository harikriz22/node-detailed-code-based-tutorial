// TOPIC: Complete practical - institute management server
// RUN: node 13-express/08-institute-server.js

const express = require("express"); // load Express
const app = express(); // create the application
const port = process.env.PORT || 3000; // port from the settings, or 3000

app.get("/", (req, res) => { // home route
  res.send("Welcome to our Institute"); // text answer
}); // end of the route
app.get("/students", (req, res) => { // students route
  const students = [ // the data
    { id: 1, name: "Arun", course: "Python" }, // student 1
    { id: 2, name: "Rahul", course: "MERN" }, // student 2
    { id: 3, name: "John", course: "Django" }, // student 3
  ]; // end of the array
  res.status(200).json(students); // JSON answer
}); // end of the route
app.get("/courses", (req, res) => { // courses route
  const courses = ["Python Full Stack", "MERN Stack", "Java Full Stack"]; // an array of texts
  res.status(200).json(courses); // JSON answer
}); // end of the route
app.post("/students", (req, res) => { // create a student
  res.status(201).json({ message: "Student registered successfully" }); // only a message, nothing is saved
}); // end of the route
app.delete("/students/:id", (req, res) => { // delete a student; :id matches any id
  res.status(200).json({ message: "Student deleted successfully" }); // only a message, nothing is deleted
}); // end of the route
app.use((req, res) => { // unknown routes; must be last
  res.status(404).json({ message: "Route not found" }); // 404 answer
}); // end of the 404 handler

app.listen(port, (error) => { // start the server
  if (error) throw error; // for example: the port is already in use
  console.log("Server running on port " + port); // ready
}); // end of listen
