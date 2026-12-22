// TOPIC: Complete example - simple student management server
// The students live in an array, so new ones disappear when the server restarts. A database solves this (folder 15).
// RUN: node 11-http/07-student-server.js

const http = require("http"); // built-in web module
const port = process.env.PORT || 3000; // port from the settings, or 3000

const students = [ // our pretend database
  { id: 1, name: "Rahul", age: 21 }, // student 1
  { id: 2, name: "Anu", age: 22 }, // student 2
  { id: 3, name: "Mohan", age: 20 }, // student 3
]; // end of the array

function sendJson(res, status, data) { // helper: the same three steps are needed in every route
  res.writeHead(status, { "Content-Type": "application/json" }); // status code and content type
  res.end(JSON.stringify(data)); // object -> text, then finish
} // end of sendJson

const server = http.createServer((req, res) => { // runs for every request
  if (req.method === "GET" && req.url === "/") { // home
    res.writeHead(200, { "Content-Type": "text/plain" }); // plain text
    res.end("Welcome to Student Management System"); // the welcome message
  } else if (req.method === "GET" && req.url === "/students") { // all students
    sendJson(res, 200, students); // send the whole array
  } else if (req.method === "GET" && req.url.startsWith("/students/")) { // one student, for example /students/2
    const id = Number(req.url.split("/")[2]); // "/students/2" splits into ["", "students", "2"]; take "2" as a number
    const student = students.find((s) => s.id === id); // the first student with this id, or undefined
    if (student) sendJson(res, 200, student); // found
    else sendJson(res, 404, { message: "Student not found" }); // not found
  } else if (req.method === "POST" && req.url === "/students") { // add a student
    let body = ""; // collects the chunks
    req.setEncoding("utf8"); // text chunks
    req.on("data", (chunk) => { body += chunk; }); // add every chunk
    req.on("end", () => { // the body is complete
      try { // the JSON may be broken
        const newStudent = JSON.parse(body); // text -> object
        newStudent.id = students.length + 1; // the next id (safe here, because we never delete)
        students.push(newStudent); // add it to the end of the array
        sendJson(res, 201, { message: "Student added successfully", student: newStudent }); // 201 = created
      } catch (error) { // broken JSON
        sendJson(res, 400, { message: "Invalid JSON data" }); // 400 = bad request
      } // end of try/catch
    }); // end of the end listener
  } else { // nothing matched
    sendJson(res, 404, { message: "Route Not Found" }); // unknown address
  } // end of the routes
}); // end of createServer

server.listen(port, () => console.log("Server running on port " + port)); // start the server
