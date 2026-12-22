// TOPIC: Mongoose schema and model
//   Schema = the blueprint: which fields a document has, and their types and rules.
//   Model  = a class made from the schema. It represents one collection and has find(), create() and so on.
//   Mongoose lets you work with JavaScript objects instead of raw queries (the notes call this ORM; for documents it is also called ODM).

const mongoose = require("mongoose"); // package from npm (npm install mongoose)

const userSchema = new mongoose.Schema({ // describe one user
  name: { type: String, required: true }, // text; must be present
  email: { type: String, required: true, lowercase: true }, // text; must be present; saved in small letters
  age: { type: Number, min: 0 }, // a number that cannot be negative
  location: { type: String, default: "america" }, // used when no location is given
}); // end of the schema

module.exports = mongoose.model("User", userSchema); // create and share the model; the collection is called "users"
