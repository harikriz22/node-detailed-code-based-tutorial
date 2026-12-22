// TOPIC: URL parameters, query parameters and the order of routes
//   Params: part of the path      /users/25            -> req.params.id
//   Query : after the ? sign      /search?q=keyword    -> req.query.q
// RUN: node 13-express/04-params-and-query.js

const express = require("express"); // load Express
const app = express(); // create the application
const port = process.env.PORT || 3000; // port from the settings, or 3000

app.get("/users/me", (req, res) => { // ORDER MATTERS: this must come before /users/:id
  res.send("This is your own profile"); // otherwise :id would match the word "me" first
}); // end of the route
app.get("/users/:id", (req, res) => { // :id is a placeholder that matches any value
  const userId = req.params.id; // read it; it is always text
  res.type("text").send(`User ID: ${userId}`); // plain text, so that HTML typed into the URL is not executed
}); // end of the route
app.get("/search", (req, res) => { // the query is not part of the route path
  const searchTerm = req.query.q; // the value after ?q= (undefined when it is missing)
  res.type("text").send(`Search query: ${searchTerm}`); // plain text again, for the same reason
}); // end of the route

app.use((req, res) => { // no path = matches everything that was not answered above
  res.status(404).json({ message: "Route not found" }); // so it must be the LAST one
}); // end of the 404 handler

app.listen(port, (error) => { // start the server
  if (error) throw error; // for example: the port is already in use
  console.log("Server running on port " + port); // ready
}); // end of listen
