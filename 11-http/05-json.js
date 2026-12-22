// TOPIC: JSON - a light text format for exchanging data between client and server
// RUN: node 11-http/05-json.js

const person = { // a normal JavaScript object
  name: "John Doe", // text
  age: 30, // number
  isStudent: false, // true or false
  hobbies: ["reading", "playing guitar"], // array
  address: { city: "New York", country: "USA" }, // an object inside an object
}; // end of the object

const text = JSON.stringify(person, null, 2); // object -> JSON text; null, 2 = indent with 2 spaces so it is easy to read
console.log(text); // JSON uses double quotes around names and texts
console.log(typeof text); // string

const back = JSON.parse(text); // JSON text -> object
console.log(back.address.city); // New York: we can use it as an object again

try { // JSON.parse throws an error when the text is not valid JSON
  JSON.parse("{ name: 'no double quotes' }"); // invalid on purpose
} catch (error) { // handle it
  console.log("Invalid JSON:", error.message); // print the reason
} // end of try/catch
