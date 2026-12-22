// TOPIC: path module - work with file and folder paths safely on every operating system
// RUN: node 09-path-os-url/01-path.js

const path = require("path"); // built-in module
const fs = require("fs"); // used in the last example

console.log(path.join("folder", "images", "photo.jpg")); // joins the parts with \ on Windows or / on Mac and Linux
console.log(path.join("/users", "john", "documents", "file.txt")); // also cleans up extra slashes
console.log(path.basename("C:/projects/node/app.js")); // app.js: the last part, the file name
console.log(path.dirname("C:/projects/node/app.js")); // C:/projects/node: everything except the last part
console.log(path.dirname("/users/john/documents/file.txt")); // /users/john/documents
console.log(path.extname("photo.png")); // .png: the file extension
console.log(path.resolve("files", "message.txt")); // absolute path, starting from the folder you ran node in

const filePath = path.join(__dirname, "files", "message.txt"); // starts from THIS file's folder, so it always works
console.log(filePath); // the complete path

fs.readFile(filePath, "utf8", (error, data) => { // use the path to read the file
  if (error) { // for example: file not found
    console.log(error.message); // print the reason
    return; // stop here
  } // end of if
  console.log("File Content:", data.trim()); // Welcome to Node.js callback programming!
}); // end of readFile
