// TOPIC: Express - a framework (a ready-made structure) on top of Node.js that makes servers easier
// With plain http we needed if/else for every URL. In Express each route is one app.get(...) call.
// RUN: node 13-express/01-first-server.js

const express = require("express"); // package from npm (npm install express)
const app = express(); // create the application; we add routes and middleware to it
const port = process.env.PORT || 3000; // port from the settings, or 3000

app.get("/", (req, res) => { // answer GET requests for the home address
  res.send("Home Page"); // send() sends the text and finishes the response
}); // end of the route
app.get("/about", (req, res) => { // the URL path comes first, then the handler function
  res.send("About Page"); // the answer for /about
}); // end of the route
app.get("/contact", (req, res) => { // another route
  res.send("Contact Page"); // its answer
}); // end of the route
app.get("/services", (req, res) => { // another route
  res.send("Our Services"); // its answer
}); // end of the route

app.listen(port, (error) => { // start the server
  if (error) throw error; // Express 5 reports start problems here, for example "port already in use"
  console.log("Server running on port " + port); // ready
}); // end of listen
