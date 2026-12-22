// TOPIC: Under the hood - how one thread can serve many users
//   Call stack  : functions running right now. JavaScript has ONE, so it does one thing at a time.
//   Libuv       : C library (the slides say C++) that handles slow work (timers, files, network) outside the JavaScript thread.
//   Event queue : callbacks of finished slow work wait here.
//   Event loop  : when the call stack is empty, moves the next waiting callback onto it.
// RUN: node 04-blocking-and-event-loop/04-event-loop.js

const db = { // a pretend database, so that you do not need to install one
  query(sql, callback) { // query() takes the SQL text and a callback, like real database libraries
    setTimeout(() => callback(null, ["car 1", "car 2"]), 1000); // answer after 1 second: null = no error, then the rows
  }, // end of query
}; // end of the db object

console.log("Starting Node.js"); // 1. goes on the call stack, prints, and leaves it

db.query("SELECT * FROM public.cars", function (err, res) { // 2. handed over to Libuv; we do not wait
  console.log("Query executed", err || res); // 4. runs once the result is ready AND the stack is empty
}); // end of the query call

console.log("Before query result"); // 3. prints while the query is still running
