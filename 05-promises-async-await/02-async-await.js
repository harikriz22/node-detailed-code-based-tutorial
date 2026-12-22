// TOPIC: async / await - a simpler way to write promise code (it is built on top of promises)
// RUN: node 05-promises-async-await/02-async-await.js

// 1. An async function always returns a promise
async function greet() { // the word async goes before function
  return "Hello World"; // JavaScript wraps this text in a promise automatically
} // end of greet
greet().then((result) => console.log(result)); // so we can use .then() on it

// 2. await waits for a promise
function getData() { // a normal function that returns a promise
  return new Promise((resolve) => { // create the promise
    setTimeout(() => resolve("Data received"), 2000); // fulfil it after 2 seconds
  }); // end of new Promise
} // end of getData

async function displayData() { // await is used inside async functions
  const result = await getData(); // pause THIS function until the promise settles; the rest of Node.js keeps running
  console.log(result); // Data received
} // end of displayData

// 3. Errors: try/catch replaces .catch()
function checkAge(age) { // returns a promise that may fail
  return new Promise((resolve, reject) => { // we need both functions here
    if (age >= 18) resolve("Eligible"); // success
    else reject("Not eligible"); // failure
  }); // end of new Promise
} // end of checkAge

async function verifyUser() { // an async function with error handling
  try { // code that might fail goes here
    const result = await checkAge(16); // this promise is rejected, so we jump to catch
    console.log(result); // skipped
  } catch (error) { // error holds the value given to reject()
    console.log("Error:", error); // Error: Not eligible
  } // end of try/catch
} // end of verifyUser

// 4. The same job written both ways
const getStudent = () => Promise.resolve("Mohan"); // a promise that is already fulfilled

getStudent() // way 1: promise chaining
  .then((student) => console.log("With then:", student)) // success
  .catch((error) => console.log(error)); // failure

async function displayStudent() { // way 2: async/await
  try { // success path
    const student = await getStudent(); // reads like normal, line-by-line code
    console.log("With await:", student); // print the name
  } catch (error) { // failure path
    console.log(error); // print the problem
  } // end of try/catch
} // end of displayStudent

displayData(); // start the 2-second example
verifyUser(); // start the error example
displayStudent(); // start the comparison
console.log("await does not block the rest of the program"); // prints first
