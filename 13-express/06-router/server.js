// TOPIC: Split routes into files, so that server.js stays short
// RUN: node 13-express/06-router/server.js

const express = require("express"); // load Express
const studentRoutes = require("./routes/students"); // our own route files
const courseRoutes = require("./routes/courses"); // the second one
const app = express(); // create the application
const port = process.env.PORT || 3000; // port from the settings, or 3000

app.use("/students", studentRoutes); // everything in that file now starts with /students
app.use("/courses", courseRoutes); // and everything in this one with /courses
// Common mistake: router.get("/students") inside the route file would become /students/students

app.listen(port, (error) => { // start the server
  if (error) throw error; // for example: the port is already in use
  console.log("Server running on port " + port); // ready
}); // end of listen
