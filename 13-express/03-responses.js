// TOPIC: The response object: text, JSON, arrays, HTML, files, redirects and status codes
// More codes: 409 Conflict, 422 Unprocessable Content, 503 Service Unavailable
// Send only ONE response per request, or you get "Cannot set headers after they are sent to the client".
// RUN: node 13-express/03-responses.js

const express = require("express"); // load Express
const path = require("path"); // path helper
const app = express(); // create the application
const port = process.env.PORT || 3000; // port from the settings, or 3000

app.get("/message", (req, res) => { // text
  res.send("Welcome to Express"); // send() accepts text, HTML or objects
}); // end of the route
app.get("/student", (req, res) => { // one object
  const student = { id: 1, name: "Arun", course: "Python" }; // the data
  res.json(student); // json() converts it to JSON and sets the Content-Type for us
}); // end of the route
app.get("/students", (req, res) => { // an array
  const students = [ // the list
    { id: 1, name: "Arun" }, // student 1
    { id: 2, name: "Rahul" }, // student 2
    { id: 3, name: "John" }, // student 3
  ]; // end of the list
  res.status(200).json(students); // status() sets the code (200 is also the default), json() sends
}); // end of the route
app.get("/home", (req, res) => { // HTML
  res.send("<h1>Welcome to our Institute</h1>"); // the browser shows this as a heading
}); // end of the route
app.get("/file", (req, res) => { // send a file
  res.sendFile(path.join(__dirname, "public", "index.html")); // needs a full path, so we build one
}); // end of the route
app.get("/old-home", (req, res) => { // redirect
  res.redirect("/home"); // tells the browser to go to another address
}); // end of the route
app.get("/header", (req, res) => { // set the parts separately
  res.statusCode = 200; // the same as status(200)
  res.setHeader("X-App-Name", "Institute"); // add one header
  res.end("Done"); // end() also works, because Express is built on http
}); // end of the route
app.get("/empty", (req, res) => { // success without a body
  res.sendStatus(204); // sets the status and finishes; 204 = no content
}); // end of the route
app.get("/missing", (req, res) => { // an error answer
  res.status(404).json({ message: "Student not found" }); // 404 = not found
}); // end of the route
app.get("/error", (req, res) => { // a server error
  res.status(500).json({ message: "Internal server error" }); // 500 = a problem on our side
}); // end of the route

app.listen(port, (error) => { // start the server
  if (error) throw error; // for example: the port is already in use
  console.log("Server running on port " + port); // ready
}); // end of listen
