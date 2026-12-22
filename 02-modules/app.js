// TOPIC: require() brings in what another file shared
// RUN: node 02-modules/app.js

const greet = require("./greet"); // ./ means "this folder"; the .js ending is optional
const math = require("./math"); // receives the whole { add, subtract, PI } object
const { add, PI } = require("./math"); // destructuring: take only the parts you need
const students = require("./students"); // receives the array
const shorthand = require("./shorthand"); // receives the object built with exports.x
const os = require("os"); // built-in module: no ./ and no install

console.log(greet("Arun")); // Hello, Arun!
console.log(greet("Anu")); // Hello, Anu!
console.log(math.add(5, 3)); // 8
console.log(math.subtract(5, 3)); // 2
console.log(math.PI); // 3.14
console.log("Sum:", add(2, 3)); // Sum: 5 (used without "math." thanks to destructuring)
console.log("PI:", PI); // PI: 3.14
console.log(students.length); // 2, the number of students
console.log(students[0].name); // Arun; counting starts at 0
console.log(shorthand.sayCourse()); // Learning Node.js
console.log("My computer:", os.platform()); // for example win32

// Three kinds of modules:
//   require("./math")    your own file        starts with ./ or ../ (../ = one folder up)
//   require("os")        built into Node.js   nothing to install
//   require("express")   package from npm     run "npm install express" first
