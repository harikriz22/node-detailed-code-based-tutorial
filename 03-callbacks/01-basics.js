// TOPIC: What is a callback?
// A callback is a function passed as an argument to another function, which runs it when it wants.
// RUN: node 03-callbacks/01-basics.js

// 1. Named function as a callback
function greet(callback) { // the main function receives another function in "callback"
  console.log("Hello!"); // do the main work first
  callback(); // the brackets execute the function that was passed in
} // end of greet

function sayBye() { // this function will be used as the callback
  console.log("Goodbye!"); // what the callback does
} // end of sayBye

greet(sayBye); // pass sayBye, NOT sayBye(): with brackets it would run immediately

// 2. Anonymous function as a callback (a function without a name)
greet(function () { // write the function directly inside the call
  console.log("Good morning!"); // runs when greet() calls callback()
}); // end of the callback and of the greet call

// 3. Arrow function as a callback (shorter syntax)
greet(() => { // () => { } is a function without the word "function"
  console.log("Hello Hari!"); // the callback's work
}); // end of the arrow callback

greet(() => console.log("Short arrow!")); // with one statement the { } can be left out

// 4. Passing a value to the callback
function greetUser(name, callback) { // receives a name and a function
  const message = "Hello " + name; // + joins two pieces of text
  callback(message); // hand the message to the callback
} // end of greetUser

greetUser("Hari", (message) => { // the callback receives the message as its parameter
  console.log(message); // Hello Hari
}); // end of the greetUser call

// 5. Callback with a calculation
function addNumbers(a, b, callback) { // two numbers and a function
  const sum = a + b; // calculate
  callback(sum); // send the result to the callback
} // end of addNumbers

addNumbers(10, 20, (result) => { // result receives the sum
  console.log("Sum:", result); // Sum: 30
}); // end of the addNumbers call

// 6. The function that CALLS the callback decides which arguments it gets
function test(callback) { // receives only a function
  callback(10, 20); // passes two values
} // end of test

test((a, b) => { // so the callback can accept two parameters
  console.log(a, b); // 10 20
}); // end of the test call
