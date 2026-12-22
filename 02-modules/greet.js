// TOPIC: Share ONE function from a file
// Every file is a module. Everything in it is private until you export it.

function greet(name) { // create a function that receives a name
  return `Hello, ${name}!`; // give the finished text back to the caller
} // end of greet

module.exports = greet; // share the function itself (no brackets, because greet() would run it)
