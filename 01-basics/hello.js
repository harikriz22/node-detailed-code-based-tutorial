// TOPIC: Your first Node.js program
// Node.js is NOT a language and NOT a framework. It is a runtime environment:
//   JavaScript = the language, V8 = the engine that executes it, Node.js = V8 + tools (files, servers...).
// RUN: node 01-basics/hello.js   (or: npm run hello)

console.log("Hello from Node.js!"); // console.log() prints text in the terminal, not in a browser
console.log("2 + 2 =", 2 + 2); // a comma prints several values with a space between them

let a = 10; // let creates a variable; a now holds the number 10
let b = 20; // b holds the number 20
console.log("Sum:", a + b); // + adds the two numbers, so this prints: Sum: 30
