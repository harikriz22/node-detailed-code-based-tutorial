// PRACTICE: HTTP tasks 4-7 - full student API (GET, POST, PUT, DELETE) with only the http module
// (Task 1 is 01-simple-server.js with different text; tasks 2 and 3 are in 03-routing-and-methods.js.)
// RUN: node 11-http/practice-student-api.js

const http = require("http"); // built-in web module
const port = process.env.PORT || 3000; // port from the settings, or 3000
const MAX_BODY = 10000; // refuse bodies longer than this many characters, so nobody can fill our memory

let students = [ // let, because DELETE replaces the array
  { id: 1, name: "Rahul", age: 21, course: "Node.js" }, // student 1
  { id: 2, name: "Anu", age: 22, course: "Python" }, // student 2
  { id: 3, name: "Mohan", age: 20, course: "MERN" }, // student 3
]; // end of the array
let nextId = 4; // counts upwards; "length + 1" would repeat an id after a delete

function sendJson(res, status, data) { // helper to answer with JSON
  res.writeHead(status, { "Content-Type": "application/json" }); // status and type
  res.end(JSON.stringify(data)); // send and finish
} // end of sendJson

function readStudent(req, res, callback) { // collects and checks the body, then calls callback(student)
  let body = ""; // the text so far
  req.setEncoding("utf8"); // text chunks
  req.on("data", (chunk) => { // a piece arrived
    if (body.length <= MAX_BODY) body += chunk; // stop storing once it is too long
  }); // end of the data listener
  req.on("end", () => { // everything has arrived
    if (body.length > MAX_BODY) return sendJson(res, 413, { message: "Body too large" }); // 413 = too large
    let data; // declared outside try, so that we can use it afterwards
    try { // may be invalid
      data = JSON.parse(body); // text -> object
    } catch (error) { // broken JSON
      return sendJson(res, 400, { message: "Invalid JSON data" }); // answer and stop
    } // end of try/catch
    if (!data || !data.name) return sendJson(res, 400, { message: "name is required" }); // check the content too
    callback({ name: data.name, age: data.age, course: data.course }); // keep only the fields that we know
  }); // end of the end listener
} // end of readStudent

const server = http.createServer((req, res) => { // runs for every request
  const [, resource, idText] = req.url.split("/"); // "/students/2" -> resource "students", idText "2"; the first part is empty
  if (resource !== "students") return sendJson(res, 404, { message: "Route Not Found" }); // we only know /students

  if (idText === undefined) { // the address is /students, without an id
    if (req.method === "GET") return sendJson(res, 200, students); // all students
    if (req.method === "POST") { // create one
      return readStudent(req, res, (data) => { // wait for the body
        const student = { id: nextId++, ...data }; // take the id, then raise the counter; ... copies all the fields
        students.push(student); // save it
        sendJson(res, 201, { message: "Student added", student }); // 201 = created
      }); // end of readStudent
    } // end of POST
    return sendJson(res, 405, { message: "Method not allowed" }); // 405 = this address exists, but not for this method
  } // end of the /students part

  const student = students.find((s) => s.id === Number(idText)); // the address is /students/:id, so look it up
  if (!student) return sendJson(res, 404, { message: "Student not found" }); // unknown id

  if (req.method === "GET") return sendJson(res, 200, student); // one student
  if (req.method === "PUT") { // replace the student
    return readStudent(req, res, (data) => { // wait for the body
      Object.assign(student, data); // copy the new values over the old ones; the id stays
      sendJson(res, 200, { message: "Student updated", student }); // done
    }); // end of readStudent
  } // end of PUT
  if (req.method === "DELETE") { // remove the student
    students = students.filter((s) => s !== student); // keep everyone except this one
    return sendJson(res, 200, { message: "Student deleted" }); // done
  } // end of DELETE
  sendJson(res, 405, { message: "Method not allowed" }); // any other method
}); // end of createServer

server.listen(port, () => console.log("Server running on port " + port)); // start the server
