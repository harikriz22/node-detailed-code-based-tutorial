// TOPIC: The request object (req)
// RUN: node 11-http/02-request-info.js   then open http://localhost:3000/anything

const http = require("http"); // built-in web module
const port = process.env.PORT || 3000; // port from the settings, or 3000

const server = http.createServer((req, res) => { // runs for every request
  console.log("URL:", req.url); // the path after the port, for example /anything
  console.log("Method:", req.method); // GET when you type an address in the browser
  console.log("Headers:", req.headers); // extra information sent by the browser
  console.log("HTTP version:", req.httpVersion); // usually 1.1
  res.end("Request received successfully!"); // always answer, otherwise the browser keeps waiting
}); // end of createServer

server.listen(port, () => console.log("Server running on port " + port)); // start the server
