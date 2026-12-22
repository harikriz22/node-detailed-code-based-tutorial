// TOPIC: Routing (different URLs) and HTTP methods (different actions)
//   GET = read, POST = create, PUT = replace everything, PATCH = change a part, DELETE = remove
// A browser address bar only sends GET. For the other methods use Postman, or in PowerShell:
//   Invoke-RestMethod -Method Post http://localhost:3000/method
// RUN: node 11-http/03-routing-and-methods.js

const http = require("http"); // built-in web module
const port = process.env.PORT || 3000; // port from the settings, or 3000

const server = http.createServer((req, res) => { // runs for every request
  if (req.url === "/method") { // this address reports which method was used
    const known = ["GET", "POST", "PUT", "PATCH", "DELETE"]; // the methods we support
    if (known.includes(req.method)) res.end(req.method + " Request Received"); // for example: POST Request Received
    else res.end("Unsupported Method"); // anything else
  } else if (req.url === "/") { // the home page
    res.end("Welcome to Home Page"); // its answer
  } else if (req.url === "/about") { // the about page
    res.end("Welcome to About Page"); // its answer
  } else if (req.url === "/services") { // the services page
    res.end("Welcome to Services Page"); // its answer
  } else if (req.url === "/contact") { // the contact page
    res.end("Welcome to Contact Page"); // its answer
  } else { // no route matched
    res.statusCode = 404; // tell the browser that the page does not exist (the default is 200 = OK)
    res.end("404 Page Not Found"); // a message for people
  } // end of the routes
}); // end of createServer

server.listen(port, () => console.log("Server running on port " + port)); // start the server
