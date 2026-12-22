// TOPIC: Create, Read, Update, Delete with Mongoose
// NEEDS a running MongoDB: https://www.mongodb.com/docs/manual/tutorial/install-mongodb-on-windows/
// It uses its own database "node_notes_demo" and empties the "users" collection in it.
// RUN: node 15-mongodb/02-mongoose-crud.js

const mongoose = require("mongoose"); // the library
const User = require("./models/user"); // our model
const url = process.env.DB_URL || "mongodb://127.0.0.1:27017"; // the address of the MongoDB server

async function main() { // async, because every database call returns a promise
  await mongoose.connect(url, { // connect to the server
    dbName: "node_notes_demo", // ALWAYS use this demo database, even if DB_URL names another one, so real data is never deleted
    serverSelectionTimeoutMS: 3000, // give up after 3 seconds
  }); // end of connect
  console.log("Connected to MongoDB"); // success
  await User.deleteMany({}); // {} matches everything: start with an empty collection

  // CREATE
  const john = await User.create({ name: "John", email: "john@example.com", age: 22 }); // insert one document
  await User.insertMany([ // insert several
    { name: "Jack", email: "jack@example.com", age: 22, location: "colombo" }, // document 1
    { name: "Jim", email: "jim@example.com", age: 30 }, // document 2
  ]); // end of insertMany
  console.log("Created:", await User.countDocuments()); // 3

  // READ
  console.log("All:", (await User.find()).map((u) => u.name)); // find() without a filter gives everything
  console.log("One:", (await User.findOne({ name: "Jim" })).age); // the first match: 30
  console.log("Under 25:", (await User.find({ age: { $lt: 25 } })).map((u) => u.name)); // $lt = less than
  console.log("Colombo:", await User.countDocuments({ $and: [{ age: { $lte: 25 } }, { location: "colombo" }] })); // both conditions: 1

  // UPDATE
  john.age = 23; // change the object...
  await john.save(); // ...and save it to the database
  await User.updateOne({ name: "Jack" }, { $set: { location: "dubai" } }); // filter first, then the change
  console.log("Jack lives in:", (await User.findOne({ name: "Jack" })).location); // dubai

  // DELETE
  await User.deleteOne({ name: "Jim" }); // remove the first match
  console.log("Left:", await User.countDocuments()); // 2
} // end of main

main() // start
  .catch((error) => { // any failure from above arrives here
    console.log("Database error:", error.message); // print the reason
    console.log("Is MongoDB installed and running?"); // the most common cause
    process.exitCode = 1; // tell the terminal that the program failed
  }) // end of catch
  .finally(() => mongoose.disconnect()); // always close the connection, otherwise the program never ends
