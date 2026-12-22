// TOPIC: Non-blocking code - JavaScript moves on, and the callback runs later
// EXPECTED ORDER: Program Started, Task Started, Program Ended, Task 2, Task Completed, Callback Executed, Task 1
// RUN: node 04-blocking-and-event-loop/02-non-blocking.js

console.log("Program Started"); // prints first

setTimeout(() => { // schedule work; this line itself finishes at once
  console.log("Task 1 Completed"); // runs last, because it has the longest delay
}, 3000); // after 3 seconds

setTimeout(() => { // a second timer, running at the same time as the first
  console.log("Task 2 Completed"); // runs BEFORE task 1: shorter delay wins, not position in the file
}, 1000); // after 1 second

function task(callback) { // a non-blocking function that accepts a callback
  console.log("Task Started"); // prints immediately
  setTimeout(() => { // the slow part
    console.log("Task Completed"); // prints after the delay
    callback(); // tell the caller that we are done
  }, 2000); // after 2 seconds
} // end of task

task(() => { // start the task and pass what should happen afterwards
  console.log("Callback Executed"); // prints right after Task Completed
}); // end of the task call

console.log("Program Ended"); // prints before every timer: nothing above made us wait
