// TOPIC: setTimeout, clearTimeout, setInterval, clearInterval
// RUN: node 04-blocking-and-event-loop/03-timers.js

console.log("Program started."); // prints immediately

setTimeout(() => { // run a function ONCE after a delay
  console.log("Delayed message after 3 seconds."); // the delayed work
}, 3000); // delay in milliseconds

function sayHello() { // a normal named function
  console.log("Hello!"); // its work
} // end of sayHello
setTimeout(sayHello, 1500); // named functions work too: pass the name without brackets

const cancelled = setTimeout(() => { // setTimeout returns an id; keep it if you may want to cancel
  console.log("You will never see this"); // this never runs, see the next statement
}, 1000); // it was planned for 1 second
clearTimeout(cancelled); // cancel the timer before it fires

let ticks = 0; // counts how many times the interval has run
const interval = setInterval(() => { // run a function AGAIN AND AGAIN; keep its id
  ticks++; // ++ adds 1
  console.log("Tick", ticks); // Tick 1, Tick 2, Tick 3
  if (ticks === 3) clearInterval(interval); // stop after 3, otherwise the program would never end
}, 500); // every half second

console.log("Program ended."); // prints before all the timers
