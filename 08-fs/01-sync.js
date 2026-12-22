// TOPIC: fs module, synchronous methods (names end in Sync). Simple, but they BLOCK until finished.
// All fs examples work inside the 08-fs/sandbox folder, so your own files are never touched.
// RUN: node 08-fs/01-sync.js

const fs = require("fs"); // built-in File System module, nothing to install
const path = require("path"); // built-in helper for building file paths

const folder = path.join(__dirname, "sandbox"); // full path of our practice folder
fs.mkdirSync(folder, { recursive: true }); // create it; recursive: true = no error if it already exists
const file = path.join(folder, "sync-student.txt"); // full path of the file we will use

fs.writeFileSync(file, "Hello Node.js"); // create the file, or replace its content
console.log("File created"); // prints only after the writing has finished

const data = fs.readFileSync(file, "utf8"); // read it; "utf8" gives text instead of raw bytes
console.log(data); // Hello Node.js

console.log("Program completed"); // always last, because everything above waited
