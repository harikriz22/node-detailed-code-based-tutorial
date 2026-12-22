// FINAL PROJECT: modules + npm + nodemon + environment variables + Express together
// REST API basics:
//   Client and server are separate programs that talk over HTTP.
//   Stateless: every request contains everything that the server needs to understand it.
//   Uniform interface: resources have URLs (/students, /students/1), and methods act on them.
//   A request has: URL, method, headers, sometimes a body and query parameters. A response has: status, headers, body.
// RUN: npm start   or   npm run dev   (restarts by itself when you save a file)

const path = require("path"); // path helper
require("dotenv").config({ path: path.join(__dirname, ".env"), quiet: true }); // load the settings BEFORE using them

const express = require("express"); // load Express
const studentRoutes = require("./routes/students"); // the student routes
const courseRoutes = require("./routes/courses"); // the course routes
const app = express(); // create the application
const port = process.env.PORT || 3000; // 5000 from .env, otherwise 3000

app.use(express.json()); // parse JSON bodies into req.body
app.get("/", (req, res) => res.send("Welcome to our Institute")); // home page
app.use("/students", studentRoutes); // connect the student routes
app.use("/courses", courseRoutes); // connect the course routes

app.use((req, res) => { // unknown routes, after all the others
  res.status(404).json({ message: "Route not found" }); // 404 answer
}); // end of the 404 handler

app.use((err, req, res, next) => { // error handler: four parameters, last of all
  console.error(err.message); // details for the developer
  const status = err.status || 500; // invalid JSON has status 400
  res.status(status).json({ message: status === 500 ? "Internal server error" : "Bad request" }); // a safe message
}); // end of the error handler

app.listen(port, (error) => { // start the server
  if (error) throw error; // for example: the port is already in use
  console.log((process.env.APP_NAME || "Institute app") + " running on port " + port); // practice exercise 5: print both settings
}); // end of listen
