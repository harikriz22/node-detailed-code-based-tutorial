// TOPIC: HTTP methods in Express: one function per method
// These routes only send messages. Real create/read/update/delete is in 11-http/practice-student-api.js and folder 15.
// RUN: node 13-express/02-methods.js   (test with Postman)

const express = require("express"); // load Express
const app = express(); // create the application
const port = process.env.PORT || 3000; // port from the settings, or 3000

app.get("/students", (req, res) => { // GET = read
  console.log(req.method, req.url); // prints: GET /students
  res.send("Getting all students"); // answer
}); // end of GET
app.post("/students", (req, res) => { // POST = create
  res.status(201).send("Student registered successfully"); // 201 = created
}); // end of POST
app.put("/students/1", (req, res) => { // PUT = replace everything about student 1
  res.send("Student details replaced"); // answer
}); // end of PUT
app.patch("/students/1", (req, res) => { // PATCH = change only some fields
  res.send("Student details updated"); // answer
}); // end of PATCH
app.delete("/students/1", (req, res) => { // DELETE = remove
  res.send("Student deleted successfully"); // answer
}); // end of DELETE

app.listen(port, (error) => { // start the server
  if (error) throw error; // for example: the port is already in use
  console.log("Server running on port " + port); // ready
}); // end of listen
