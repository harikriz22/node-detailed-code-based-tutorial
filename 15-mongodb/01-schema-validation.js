// TOPIC: Check data against a schema. This file works WITHOUT a running database.
// RUN: node 15-mongodb/01-schema-validation.js
//
// DATABASE THEORY
//   Database = organised collection of data. DBMS = the program that manages it.
//   SQL (relational): tables with fixed columns, linked by primary and foreign keys; grows mostly by using a bigger server.
//   NoSQL ("not only SQL"): flexible data (documents, key-value, columns, graphs); grows by adding more servers.
//
//   SQL word    MongoDB word         Example table row (SQL)            The same as a MongoDB document
//   database    database             id | name   | address | age        { _id: 1, name: "Billie",
//   table       collection            1 | Billie | NY      | 22           address: "NY", age: 22,
//   row         document (BSON)                                           cars: [{ model: "Bentley" }] }
//   column      field                (cars would need a second table)  (arrays and objects fit inside)
//
//   BSON = binary JSON: the compact format in which MongoDB stores documents. It adds types such as ObjectId, Date and Decimal128.
//   mongod = the database server. mongosh = its command line. MongoDB Compass = its graphical program.

const User = require("./models/user"); // our model

const good = new User({ name: "John", email: "JOHN@example.com", age: 22 }); // create a document in memory only
console.log("Problems:", good.validateSync()); // undefined = the document follows the schema
console.log("Email:", good.email); // john@example.com: lowercase was applied
console.log("Location:", good.location); // america: the default value
console.log("Has an id:", Boolean(good._id)); // true: every document gets a unique ObjectId

const bad = new User({ age: -5 }); // no name, no email, and a negative age
const problems = bad.validateSync().errors; // an object with one entry per wrong field
for (const field of Object.keys(problems).sort()) { // visit the field names in alphabetical order
  console.log(field, "->", problems[field].message); // explain each problem
} // end of the loop
