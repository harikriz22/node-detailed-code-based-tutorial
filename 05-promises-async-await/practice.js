// PRACTICE: Promise and async/await questions
// RUN: node 05-promises-async-await/practice.js

// Q1. Delayed greeting
function getGreeting() { // returns a promise
  return new Promise((resolve) => { // create it
    setTimeout(() => resolve("Good Morning"), 2000); // fulfil it after 2 seconds
  }); // end of new Promise
} // end of getGreeting
getGreeting().then((greeting) => console.log(greeting)); // Good Morning

// Q2. Login validation
function login(username, password) { // returns a promise
  return new Promise((resolve, reject) => { // success and failure are both possible
    if (username === "admin" && password === "12345") resolve("Login successful"); // both must match
    else reject("Invalid credentials"); // anything else fails
  }); // end of new Promise
} // end of login
login("admin", "12345") // correct details
  .then((message) => console.log(message)) // Login successful
  .catch((error) => console.log(error)); // not used this time
login("admin", "wrong") // wrong details
  .then((message) => console.log(message)) // skipped
  .catch((error) => console.log(error)); // Invalid credentials

// Q3. Student marks
function getMarks() { // returns a promise
  return new Promise((resolve) => setTimeout(() => resolve([70, 80, 90]), 1000)); // the marks arrive after 1 second
} // end of getMarks
async function showTotal() { // async, so that we can use await
  const marks = await getMarks(); // wait for the array
  let total = 0; // start counting at zero
  for (const mark of marks) total += mark; // += adds each mark to the total
  console.log("Marks:", marks); // Marks: [ 70, 80, 90 ]
  console.log("Total:", total); // Total: 240
} // end of showTotal
showTotal(); // start it

// Q4. Bank balance
function checkBalance(balance) { // returns a promise
  return new Promise((resolve, reject) => { // both outcomes are possible
    if (balance >= 500) resolve("Sufficient balance"); // enough money
    else reject("Insufficient balance"); // not enough
  }); // end of new Promise
} // end of checkBalance
async function showBalance(balance) { // handles the result
  try { // may fail
    console.log(balance, await checkBalance(balance)); // prints when the promise is fulfilled
  } catch (error) { // runs when it is rejected
    console.log(balance, error); // prints the reason
  } // end of try/catch
} // end of showBalance
showBalance(800); // 800 Sufficient balance
showBalance(200); // 200 Insufficient balance
