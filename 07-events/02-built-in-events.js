// TOPIC: Built-in events - Node.js objects emit events, and you only listen
//   'data' / 'end' / 'close'  streams     'request'   HTTP servers
//   'response'                HTTP clients 'timeout'   slow network operations
//   'error'                   almost everything: always listen to it on streams and servers
// RUN: node 07-events/02-built-in-events.js

const fs = require("fs"); // built-in file module
const http = require("http"); // built-in web module

// 1. Stream events: read THIS file piece by piece
const stream = fs.createReadStream(__filename); // __filename = this file; reading starts by itself
stream.on("data", (chunk) => console.log("data: received", chunk.length, "bytes")); // a piece arrived
stream.on("end", () => console.log("end: no more data")); // everything was read
stream.on("close", () => console.log("close: file closed")); // the file was released
stream.on("error", (error) => console.log("error:", error.message)); // for example: file not found

// 2. HTTP events: a small server and a client in one program
const server = http.createServer(); // no callback this time, because we use the event instead
server.on("request", (req, res) => { // fires for each incoming request
  console.log("request:", req.method, req.url); // request: GET /hello
  res.end("Hi from the server"); // answer it
}); // end of the request listener

server.listen(0, "127.0.0.1", () => { // port 0 = let the computer choose any free port
  const { port } = server.address(); // ask which port was chosen
  const request = http.get({ port, host: "127.0.0.1", path: "/hello", agent: false }); // act as a client; agent: false = close afterwards
  request.setTimeout(5000); // emit 'timeout' if nothing happens for 5 seconds
  request.on("timeout", () => request.destroy()); // give up when it is too slow
  request.on("response", (res) => { // fires when the server answers
    console.log("response: status", res.statusCode); // response: status 200
    res.resume(); // throw the body away, we do not need it
    res.on("end", () => server.close()); // stop the server, so that the program can finish
  }); // end of the response listener
  request.on("error", (error) => console.log("error:", error.message)); // connection problems
}); // end of listen

// 3. Process event: runs just before the program ends
process.on("exit", (code) => console.log("exit: code", code)); // code 0 means "no problems"
