// TOPIC: The response object (res): text, headers, status codes, HTML and JSON
// Status codes: 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized,
//               403 Forbidden, 404 Not Found, 500 Internal Server Error
// RUN: node 11-http/04-responses.js   then open /write /head /header /html /json

const http = require("http"); // built-in web module
const port = process.env.PORT || 3000; // port from the settings, or 3000

const server = http.createServer((req, res) => { // runs for every request
  if (req.url === "/write") { // res.write(): send the body in pieces
    res.write("Hello Students!"); // piece 1; the response stays open
    res.write(" Welcome to Node.js."); // piece 2
    res.write(" Let's learn HTTP."); // piece 3
    res.end(); // finish: call this exactly once per response
  } else if (req.url === "/head") { // res.writeHead(): status and headers together
    res.writeHead(200, { "Content-Type": "text/plain" }); // 200 = success; the content is plain text
    res.end("Welcome to Node.js"); // the body
  } else if (req.url === "/header") { // res.setHeader(): one header at a time
    res.setHeader("Content-Type", "text/plain"); // the kind of content
    res.setHeader("X-App-Name", "Student Management"); // a header that we invented ourselves
    res.end("Hello World"); // the body
  } else if (req.url === "/html") { // send a web page
    res.writeHead(200, { "Content-Type": "text/html" }); // text/html makes the browser draw a page
    res.end(` <!-- backticks allow text on several lines -->
      <html> <!-- start of the page -->
        <head><title>Node Server</title></head> <!-- the title shown on the browser tab -->
        <body> <!-- the visible part -->
          <h1>Welcome to Node.js</h1> <!-- a big heading -->
          <p>This HTML is coming from our server.</p> <!-- a paragraph -->
        </body> <!-- end of the visible part -->
      </html> <!-- end of the page -->
    `); // end of the HTML text
  } else if (req.url === "/json") { // send data
    const student = { id: 101, name: "Rahul", age: 21, course: "Node.js" }; // a JavaScript object
    res.writeHead(200, { "Content-Type": "application/json" }); // tell the client that this is JSON
    res.end(JSON.stringify(student)); // end() needs text, so stringify() turns the object into JSON text
  } else { // every other address
    res.writeHead(404, { "Content-Type": "text/plain" }); // 404 = not found
    res.end("Page Not Found"); // a message for people
  } // end of the routes
}); // end of createServer

server.listen(port, () => console.log("Server running on port " + port)); // start the server
