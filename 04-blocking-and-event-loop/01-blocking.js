// TOPIC: Blocking code - the next line waits until the current work is finished
// RUN: node 04-blocking-and-event-loop/01-blocking.js

console.log("Start"); // prints first
for (let i = 0; i < 1000000000; i++) { // count to one billion: this keeps the only thread busy
  // nothing to do inside; the counting itself takes the time
} // end of the loop; nothing else could run until now
console.log("Task Completed"); // prints second
console.log("End"); // prints third

function task() { // the same idea inside a function
  console.log("Task Started"); // announce the start
  for (let i = 0; i < 1000000000; i++) {} // busy work again, with an empty body { }
  console.log("Task Completed"); // announce the end
} // end of task

console.log("Before Task"); // runs before the function
task(); // JavaScript stays here until task() has finished
console.log("After Task"); // only now does this run
