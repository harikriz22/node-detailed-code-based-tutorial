// TOPIC: Streams - data that arrives piece by piece (chunks), like watching a video while it loads
//   fs.readFile()          loads the WHOLE file into memory: fine for small files
//   fs.createReadStream()  gives you pieces: uses little memory, good for big files
// RUN: node 10-buffers-and-streams/02-streams.js

const fs = require("fs"); // File System module
const path = require("path"); // path helper
const { pipeline } = require("stream"); // connects streams and reports errors

const folder = path.join(__dirname, "sandbox"); // practice folder
fs.mkdirSync(folder, { recursive: true }); // create it when it is missing
const note = path.join(folder, "note.txt"); // the file to read
fs.writeFileSync(note, "Hello students"); // make a small file, so that we have something to read

const stream = fs.createReadStream(note, { highWaterMark: 5 }); // 5 bytes at a time, only to see the pieces (normally leave it out)

stream.on("data", (chunk) => { // runs for each piece; chunk is a Buffer
  console.log("Piece:", chunk.toString()); // "Hello", then " stud", then "ents"
}); // end of the data listener

stream.on("end", () => { // runs once, after the last piece
  console.log("Finished"); // all the data has arrived
  copyWithStreams(); // now start the second example
}); // end of the end listener

stream.on("error", (err) => { // runs if something goes wrong
  console.log("Error:", err.message); // for example: file not found
}); // end of the error listener

function copyWithStreams() { // move the text from one file to another, chunk by chunk
  const source = fs.createReadStream(note); // where the data comes from
  const target = fs.createWriteStream(path.join(folder, "note-copy.txt")); // where the data goes
  pipeline(source, target, (err) => { // sends every chunk from source to target, then runs the callback
    if (err) console.log("Copy failed:", err.message); // a problem on either side
    else console.log("Copied with streams"); // everything arrived
  }); // end of pipeline
} // end of copyWithStreams
