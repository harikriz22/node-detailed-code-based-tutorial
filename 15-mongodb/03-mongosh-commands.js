// TOPIC: MongoDB shell commands. This is for mongosh, NOT for node.
// RUN: mongosh 15-mongodb/03-mongosh-commands.js   (needs MongoDB and mongosh)
// Typed by hand in mongosh you can also use:  db (current database)   show databases   use <database_name>

db = db.getSiblingDB("node_notes_demo"); // the same as "use node_notes_demo", but works in a file; created on first insert
print("Database:", db.getName()); // show the current database
db.myCollection.drop(); // remove the whole collection, so that we start clean

// CREATE
db.createCollection("myCollection"); // make an empty collection (inserting would also create it)
db.myCollection.insertOne({ name: "john", age: 22, location: "america" }); // insert one document
db.myCollection.insertMany([ // insert several documents
  { name: "jack", age: 22, location: "colombo" }, // document 1
  { name: "jim", age: 20 }, // document 2: other fields are allowed
  { name: "james", age: 40 }, // document 3
]); // end of insertMany

// READ
printjson(db.myCollection.find().toArray()); // every document
printjson(db.myCollection.find({ name: "james" }).toArray()); // all documents that match
printjson(db.myCollection.findOne({ name: "james" })); // only the first match

// Comparison: $lt less than, $lte less or equal, $gt greater than, $gte greater or equal, $ne not equal
printjson(db.myCollection.find({ age: { $lt: 25 } }).toArray()); // younger than 25

// Logical operators
printjson(db.myCollection.find({ $and: [{ age: { $lte: 25 } }, { location: "colombo" }] }).toArray()); // both are true
printjson(db.myCollection.find({ $or: [{ name: "jim" }, { age: 40 }] }).toArray()); // at least one is true
printjson(db.myCollection.find({ $nor: [{ name: "jim" }, { age: 40 }] }).toArray()); // none is true
printjson(db.myCollection.find({ age: { $not: { $gt: 25 } } }).toArray()); // reverses one condition

// UPDATE (the slides also show update(), which is deprecated: use updateOne or updateMany)
db.myCollection.updateOne({ name: "john" }, { $set: { location: "dubai" } }); // change the first match
db.myCollection.updateMany({ age: { $lte: 25 } }, { $set: { location: "america" } }); // change every match
db.myCollection.updateOne({ name: "john" }, { $unset: { location: "" } }); // remove one field

// DELETE (the slides also show remove(), which is deprecated: use deleteOne or deleteMany)
db.myCollection.deleteOne({ name: "john" }); // remove the first match
db.myCollection.deleteMany({ name: "jack" }); // remove every match
db.myCollection.deleteMany({}); // remove all documents but keep the collection
db.myCollection.drop(); // remove the collection itself
