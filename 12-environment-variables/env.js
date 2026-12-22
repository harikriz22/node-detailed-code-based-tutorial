// TOPIC: Environment variables - settings such as ports and passwords that do not belong in code
//   1. Code goes to GitHub, and passwords must not.   2. Your laptop and the real server need different values.
// RUN: node 12-environment-variables/env.js

const path = require("path"); // path helper
const result = require("dotenv").config({ // read a .env file and copy its values into process.env; do this FIRST
  path: path.join(__dirname, ".env"), // use the .env next to this file (the default is the folder you ran node in)
  quiet: true, // do not print dotenv's own "loaded" message
}); // end of config
if (result.error) console.log("No .env file found: copy .env.example to .env"); // a helpful hint instead of a crash

const port = process.env.PORT || 3000; // use PORT when it is set, otherwise the default value 3000
console.log("Port is", port); // 5000, from the .env file
console.log("App name:", process.env.APP_NAME); // My Institute
console.log("Secret loaded:", Boolean(process.env.SECRET_KEY)); // true; never print the secret itself

// Every value is TEXT
process.env.MARKS = "50"; // set a value from code, only for this demonstration
process.env.DEBUG_MODE = "false"; // this is the text "false", not the value false
console.log(typeof process.env.MARKS); // string
console.log(process.env.MARKS + 10); // 5010: text + number joins them together
console.log(Number(process.env.MARKS) + 10); // 60: Number() converts the text first
console.log(process.env.DEBUG_MODE === "true"); // false: compare with the text "true"
// New Node.js versions can also load the file without dotenv: node --env-file=.env server.js
