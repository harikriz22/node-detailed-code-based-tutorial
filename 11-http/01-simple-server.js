// TOPIC: The smallest web server with the built-in http module
// HTTP = the rules a client (browser) and a server use to talk: the client sends a request, the server sends a response.
// RUN: node 11-http/01-simple-server.js   then open http://localhost:3000   (stop it with Ctrl + C)

const http = require("http"); // built-in module, nothing to install
const port = process.env.PORT || 3000; // a port identifies one program on a computer; 3000 is a common choice

const server = http.createServer((req, res) => { // runs for EVERY request: req = what came in, res = what we send back
  res.end("Hello World!"); // send this text and finish the response
}); // end of createServer

server.listen(port, () => { // start waiting for requests on this port
  console.log("Server running on port " + port); // runs once, when the server is ready
}); // end of listen
// localhost means "this computer" (its address is 127.0.0.1)
