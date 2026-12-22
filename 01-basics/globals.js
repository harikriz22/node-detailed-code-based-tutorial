// TOPIC: Things Node.js gives you for free (no require needed)
// Browser JS has window and document (the DOM). Node.js has global, process, __filename and __dirname.
// RUN: node 01-basics/globals.js hello world

console.log("Node version:", process.version); // process describes the running program; version is Node's version
console.log("Platform:", process.platform); // operating system id, for example win32 on Windows
console.log("Current working directory:", process.cwd()); // cwd = the folder the terminal was in when you ran node
console.log("This file:", __filename); // __filename = full path of this file
console.log("This folder:", __dirname); // __dirname = folder this file lives in (can differ from cwd)
console.log("Arguments:", process.argv); // argv = words typed in the terminal; your own words start at position 2
console.log("window:", typeof window); // undefined, because there is no browser window here
console.log("document:", typeof document); // undefined, because Node.js has no web page (DOM)
console.log("process:", typeof process); // object, because Node.js provides process
console.log("global:", typeof global); // object, Node's version of the browser's window object
console.error("This is console.error"); // like console.log, but writes to the separate "error" output
