// PRACTICE: Events module questions
// RUN: node 07-events/practice.js

const EventEmitter = require("events"); // load the class
const app = new EventEmitter(); // create an emitter

app.on("start", () => console.log("Application started")); // 1. listen for start
app.emit("start"); // trigger it

app.on("login", (username) => console.log(`Welcome, ${username}!`)); // 2. listen for login and accept a username
app.emit("login", "Hari"); // Welcome, Hari!

app.on("logout", () => console.log("User logged out")); // 3. listen for logout
app.emit("logout"); // trigger it

app.once("welcome", () => console.log("Welcome to Node.js")); // 4. listen only one time
app.emit("welcome"); // prints
app.emit("welcome"); // ignored
app.emit("welcome"); // ignored
