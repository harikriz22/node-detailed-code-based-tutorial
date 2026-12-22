// TOPIC: Middleware - functions that run between the request and the response
//   Request -> logger -> body parser -> authentication -> route -> Response
// Each one receives (req, res, next). Calling next() passes control on; without it the request hangs.
// This also solves the slide task: static files + POST /submit + print the body + logger.
// RUN: node 13-express/05-middleware.js   then open http://localhost:3000

const express = require("express"); // load Express
const path = require("path"); // path helper
const app = express(); // create the application
const port = process.env.PORT || 3000; // port from the settings, or 3000

function logger(req, res, next) { // our own middleware
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`); // time, method and address
  next(); // continue with the next middleware or route
} // end of logger

app.use(logger); // register it for ALL requests; app.use() calls run from top to bottom
app.use(express.json()); // reads JSON bodies: collects the chunks, parses them, fills req.body
app.use(express.urlencoded({ extended: true })); // the same for HTML forms; extended allows nested values
app.use(express.static(path.join(__dirname, "public"))); // serve the files in "public": / gives index.html

app.post("/submit", (req, res) => { // receives the form from index.html
  console.log("Body:", req.body); // print the submitted fields
  res.json({ message: "Form received", data: req.body }); // send them back
}); // end of the route

app.post("/login", (req, res) => { // a login example
  const { username, password } = req.body || {}; // take two fields; || {} because the body is undefined if nothing was sent
  if (username !== "admin" || password !== "12345") { // demo check only: real apps store hashed passwords in a database
    return res.status(401).send("Invalid credentials"); // 401 = login failed; return stops the function
  } // end of if
  res.send("Login successful"); // correct details
}); // end of the route

function requireToken(req, res, next) { // authentication middleware
  if (req.headers.authorization === "Bearer demo-token") return next(); // allowed: continue to the route
  res.status(401).json({ message: "Please log in" }); // not allowed: answer here, and the route never runs
} // end of requireToken
app.get("/private", requireToken, (req, res) => { // middleware can also protect a single route
  res.send("Secret page"); // reached only with the correct token
}); // end of the route

app.get("/crash", () => { // a route with a bug, on purpose
  throw new Error("Something broke"); // Express catches it and passes it to the error middleware
}); // end of the route

app.use((req, res) => { // the 404 handler comes after all routes
  res.status(404).json({ message: "Route not found" }); // nothing matched
}); // end of the 404 handler

app.use((err, req, res, next) => { // FOUR parameters = error middleware; it must be the last one
  console.error("Error:", err.message); // details for the developer
  const status = err.status || 500; // broken JSON arrives with status 400; anything unknown becomes 500
  res.status(status).json({ message: status === 500 ? "Internal server error" : "Bad request" }); // no private details for the client
}); // end of the error handler

app.listen(port, (error) => { // start the server
  if (error) throw error; // for example: the port is already in use
  console.log("Server running on port " + port); // ready
}); // end of listen
