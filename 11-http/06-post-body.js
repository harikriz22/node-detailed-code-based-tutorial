// TOPIC: Receive data from the client (request body)
// req is a stream: the body arrives in chunks. Collect them in 'data' and use them in 'end'.
// TEST with Postman: POST http://localhost:3000/students, Body -> raw -> JSON:
//   { "name": "Rahul", "age": 21, "course": "Node.js" }
// RUN: node 11-http/06-post-body.js

const http = require("http"); // built-in web module
const port = process.env.PORT || 3000; // port from the settings, or 3000

const server = http.createServer((req, res) => { // runs for every request
  if (req.method === "POST" && req.url === "/students") { // && = both must be true
    let body = ""; // start with empty text
    req.setEncoding("utf8"); // give us text chunks, so letters such as é are never cut in half
    req.on("data", (chunk) => { // a piece arrived (this can happen many times)
      body += chunk; // add it to what we already have
    }); // end of the data listener
    req.on("end", () => { // everything has arrived (this happens once)
      try { // the client may have sent broken JSON
        const student = JSON.parse(body); // text -> object; only safe here, because now the body is complete
        console.log("Received:", student); // show it in the terminal
        res.writeHead(201, { "Content-Type": "application/json" }); // 201 = created
        res.end(JSON.stringify({ message: "Student registered successfully", student })); // send a JSON answer
      } catch (error) { // without this, one bad request would crash the whole server
        res.writeHead(400, { "Content-Type": "application/json" }); // 400 = the request is wrong
        res.end(JSON.stringify({ message: "Invalid JSON data" })); // explain the problem
      } // end of try/catch
    }); // end of the end listener
  } else { // any other method or address
    res.writeHead(404); // not found
    res.end("Route Not Found"); // a message for people
  } // end of the routes
}); // end of createServer

server.listen(port, () => console.log("Server running on port " + port)); // start the server
