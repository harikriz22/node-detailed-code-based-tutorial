// TOPIC: os module - information about the computer
// RUN: node 09-path-os-url/02-os.js

const os = require("os"); // built-in module

console.log("OS:", os.type()); // operating system name, for example Windows_NT
console.log("Platform:", os.platform()); // platform id, for example win32
console.log("Architecture:", os.arch()); // processor type, for example x64
console.log("Hostname:", os.hostname()); // the computer's name
console.log("Total Memory:", os.totalmem(), "bytes"); // all RAM, in bytes
console.log("Free Memory:", os.freemem(), "bytes"); // unused RAM, in bytes
console.log("Total Memory:", (os.totalmem() / 1024 ** 3).toFixed(1), "GB"); // 1024 ** 3 bytes = 1 GB; toFixed(1) = one decimal
console.log("CPU Cores:", os.cpus().length); // cpus() returns one item per core, so length counts them
console.log("CPU Model:", os.cpus()[0]?.model); // details of the first core; ?. avoids an error if there is none
console.log("Home Directory:", os.homedir()); // your user folder
console.log("Temp Directory:", os.tmpdir()); // folder for temporary files
console.log("Networks:", Object.keys(os.networkInterfaces())); // names of the network connections
// This file also answers the six OS practice questions.
