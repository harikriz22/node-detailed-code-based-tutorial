// PRACTICE (Programs 1-10, 15, 16): reusable functions that accept callbacks
// Every callback is error-first. We pass "callback" on, never "callback()", because brackets would run it at once.

const fs = require("fs"); // File System module
const path = require("path"); // path helper

const folder = path.join(__dirname, "sandbox"); // every file lives in this folder
fs.mkdirSync(folder, { recursive: true }); // make sure that it exists before anything else
const inFolder = (name) => path.join(folder, name); // helper: file name -> full path

// 1. Write a file
function writeToFile(data, callback) { // the text and a callback
  fs.writeFile(inFolder("student.txt"), data, callback); // fs calls our callback with (err)
} // end of writeToFile

// 2. Read a file
function readFromFile(callback) { // only a callback
  fs.readFile(inFolder("students.txt"), "utf8", callback); // fs calls it with (err, data)
} // end of readFromFile

// 3. Append content
function appendToFile(data, callback) { // the text and a callback
  fs.appendFile(inFolder("students.txt"), data, callback); // creates the file when it is missing
} // end of appendToFile

// 4. Delete a file
function deleteFile(filename, callback) { // a name and a callback
  fs.unlink(inFolder(filename), callback); // unlink = delete
} // end of deleteFile

// 5. Copy a file
function copyFile(source, destination, callback) { // two names and a callback
  fs.copyFile(inFolder(source), inFolder(destination), callback); // copies the content
} // end of copyFile

// 6. Create a directory
function createFolder(folderName, callback) { // a name and a callback
  fs.mkdir(inFolder(folderName), { recursive: true }, (err) => callback(err)); // recursive = fine if it already exists
} // end of createFolder

// 7. Custom callback with error and data
function getStudent(callback) { // only a callback
  fs.readFile(inFolder("student.txt"), "utf8", (err, data) => { // read the file
    if (err) return callback(err, null); // failure: pass the error on
    callback(null, data); // success: no error, then the data
  }); // end of readFile
} // end of getStudent

// 8. Check whether a file exists
function checkFile(filename, callback) { // a name and a callback
  fs.access(inFolder(filename), (err) => callback(!err)); // !err turns "no error" into true, and "error" into false
} // end of checkFile

// 9 and 15. Student management: one name per line
function addStudent(name, callback) { // a name and a callback
  appendToFile(name + "\n", callback); // re-use our own function; \n ends the line
} // end of addStudent
const readStudents = readFromFile; // reading all students is the same job as program 2
function deleteStudents(callback) { // only a callback
  deleteFile("students.txt", callback); // removes the whole list
} // end of deleteStudents

// 10. Count characters
function countCharacters(filename, callback) { // a name and a callback
  fs.readFile(inFolder(filename), "utf8", (err, data) => { // read the text first
    if (err) return callback(err, null); // pass the failure on
    callback(null, data.length); // length = number of characters
  }); // end of readFile
} // end of countCharacters

// 16. Simple log system
function logMessage(message, callback) { // the text and a callback
  fs.appendFile(inFolder("logs.txt"), message + "\n", callback); // one message per line
} // end of logMessage

module.exports = { // share everything with practice.js
  inFolder, writeToFile, readFromFile, appendToFile, deleteFile, // helper and programs 1-4
  copyFile, createFolder, getStudent, checkFile, countCharacters, // programs 5-8 and 10
  addStudent, readStudents, deleteStudents, logMessage, // programs 9, 15 and 16
}; // end of the exports
