// PRACTICE: Path module questions
// RUN: node 09-path-os-url/practice.js

const path = require("path"); // path helper
const fs = require("fs"); // needed for question 6

console.log(path.join("images", "profile", "photo.png")); // 1. build a path
console.log(path.basename("C:/projects/node/index.js")); // 2. index.js
console.log(path.extname("document.pdf")); // 3. .pdf
console.log(path.dirname("C:/users/hari/projects/app.js")); // 4. C:/users/hari/projects
console.log(path.resolve("uploads", "image.jpg")); // 5. absolute path from the current folder

fs.readFile(path.join(__dirname, "data", "info.txt"), "utf8", (error, data) => { // 6. read a file from the data folder
  if (error) return console.log(error.message); // print the problem and stop
  console.log(data.trim()); // show the text without the final line break
}); // end of readFile
