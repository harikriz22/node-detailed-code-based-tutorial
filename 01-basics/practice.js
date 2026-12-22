// PRACTICE: Day 1 exercises
// RUN: node 01-basics/practice.js Rahul

// Exercise 1 - Basic calculator
const x = 20; // const creates a variable that cannot be re-assigned
const y = 5; // the second number
console.log("Addition:", x + y); // 25
console.log("Subtraction:", x - y); // 15
console.log("Multiplication:", x * y); // * means multiply: 100
console.log("Division:", x / y); // / means divide: 4

// Exercise 2 - Personal information (change these to your own details)
console.log("Name:", "Your name"); // prints a label and a value
console.log("Age:", 21); // numbers do not need quotes
console.log("Role:", "Student"); // text needs quotes
console.log("Favourite language:", "JavaScript"); // more text

// Exercise 3 - System information
console.log("Node.js version:", process.version); // for example v24.x.x
console.log("Platform:", process.platform); // for example win32
console.log("Working directory:", process.cwd()); // the folder you ran the command from

// Exercise 4 - Which objects exist in Node.js?
console.log("window:", typeof window); // undefined: only browsers have it
console.log("document:", typeof document); // undefined: only browsers have it
console.log("process:", typeof process); // object: Node.js has it
console.log("global:", typeof global); // object: Node.js has it

// Task 3 - Command-line greeting
const name = process.argv[2] || "friend"; // take the first typed word; || uses "friend" when it is missing
console.log(`Hello, ${name}!`); // backticks let us put a variable inside text with ${ }
