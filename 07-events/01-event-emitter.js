// TOPIC: Event-driven programming with EventEmitter
//   Event = something that happens. Event handler (listener) = callback that runs when it happens.
//   Radio analogy: EventEmitter = the station, emit() = broadcasting, on() = tuning in.
// HTTP servers, streams and many other Node.js features are built on EventEmitter.
// RUN: node 07-events/01-event-emitter.js

const EventEmitter = require("events"); // load the built-in class
const event = new EventEmitter(); // create one emitter object; it remembers all listeners

// 1. on() listens, emit() triggers
event.on("greet", () => { // "when greet happens, do this"
  console.log("Hello! Welcome to Node.js"); // the listener's work
}); // end of the listener
event.emit("greet"); // "greet just happened": runs the listener now

// 2. Pass data with the event
event.on("login", (username) => { // the listener receives the data as a parameter
  console.log(username, "logged in successfully"); // Hari logged in successfully
}); // end of the listener
event.emit("login", "Hari"); // everything after the event name goes to the listeners

// 3. once() listens only the first time
event.once("welcome", () => { // this listener removes itself after one run
  console.log("Welcome!"); // prints a single time
}); // end of the listener
event.emit("welcome"); // prints Welcome!
event.emit("welcome"); // prints nothing

// 4. off() removes a listener
function onNews(text) { // it needs a name, so that we can point at the same function later
  console.log("News:", text); // print the news
} // end of onNews
event.on("news", onNews); // start listening
event.emit("news", "Node.js is fun"); // News: Node.js is fun
event.off("news", onNews); // stop listening
event.emit("news", "nobody hears this"); // prints nothing

// 5. Real-world example: one event, several independent listeners (they run in order)
event.on("userRegistered", (name) => { // job 1
  console.log("Registration successful:", name); // show a message
}); // end of listener 1
event.on("userRegistered", (name) => { // job 2
  console.log("Welcome notification sent to", name); // pretend to send a notification
}); // end of listener 2
event.on("userRegistered", (name) => { // job 3
  console.log("Activity recorded for", name); // pretend to write a log
}); // end of listener 3
event.emit("userRegistered", "Hari"); // triggers all three
