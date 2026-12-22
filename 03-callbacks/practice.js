// PRACTICE: Callback questions from both callback PDFs
// Timers overlap here, so each line starts with a label showing which question printed it.
// (File questions 8 and 9 are solved in 08-fs.)
// RUN: node 03-callbacks/practice.js

// Name through a callback
function showName(name, callback) { // a name and a function
  callback(name); // pass the name on
} // end of showName
showName("Hari", (name) => console.log("[name]", name)); // [name] Hari

// Basic callback
function processTask(callback) { // receives only a function
  console.log("[task] Task started"); // first message
  callback(); // now run the callback
} // end of processTask
processTask(() => console.log("[task] Task completed")); // second message

// Callback with arguments
function calculate(a, b, callback) { // two numbers and a function
  callback(a + b); // send the sum
} // end of calculate
calculate(10, 20, (sum) => console.log("[sum]", sum)); // [sum] 30

// Multiplication
function multiply(a, b, callback) { // same shape as calculate
  callback(a * b); // send the product
} // end of multiply
multiply(4, 5, (product) => console.log("[multiply]", product)); // [multiply] 20

// Student result: the callback takes two parameters
function getStudentResult(name, marks, callback) { // a name, marks and a function
  callback(name, marks); // pass both values
} // end of getStudentResult
getStudentResult("Anu", 90, (name, marks) => { // receive both values
  console.log("[student] Student:", name); // Student: Anu
  console.log("[student] Marks:", marks); // Marks: 90
}); // end of the call

// Error-first age check
function checkAge(age, callback) { // an age and a function
  if (age >= 18) callback(null, "Eligible"); // >= means "greater than or equal to"
  else callback("Not eligible", null); // otherwise send an error
} // end of checkAge
for (const age of [20, 16]) { // test both ages
  checkAge(age, (error, result) => { // error-first callback
    console.log(`[age ${age}]`, error || result); // print whichever one is filled in
  }); // end of the checkAge call
} // end of the loop

// Login validation
function validateLogin(username, password, callback) { // two texts and a function
  if (username === "admin" && password === "12345") callback(null, "Welcome admin"); // && means AND: both must match
  else callback("Invalid username or password", null); // wrong details
} // end of validateLogin
validateLogin("admin", "wrong", (error, result) => { // try a wrong password
  console.log("[login]", error || result); // Invalid username or password
}); // end of the call

// Message after 5 seconds
setTimeout(() => console.log("[5s] Five seconds passed"), 5000); // 5000 ms = 5 seconds

// Download with a 3-second delay
function downloadFile(callback) { // receives a function
  console.log("[download] Downloading file..."); // prints now
  setTimeout(callback, 3000); // pass the callback to setTimeout, which runs it after 3 seconds
} // end of downloadFile
downloadFile(() => console.log("[download] Download completed!")); // prints later

// Countdown from 5 to 1
function countdown(number, callback) { // the current number and a function for the end
  if (number === 0) return callback(); // finished: run the callback and stop
  console.log("[countdown]", number); // show the current number
  setTimeout(() => countdown(number - 1, callback), 1000); // one second later, continue with the next lower number
} // end of countdown
countdown(5, () => console.log("[countdown] Done!")); // 5 4 3 2 1 Done!

// Bank withdrawal: 2-second delay and error-first callback
function withdraw(balance, amount, callback) { // money available, money wanted, function
  setTimeout(() => { // imitate a slow bank
    if (amount > balance) callback("Insufficient balance", null); // not enough money
    else callback(null, balance - amount); // success: send the new balance
  }, 2000); // 2 seconds
} // end of withdraw
withdraw(1000, 300, (error, left) => console.log("[bank]", error || `Remaining: ${left}`)); // Remaining: 700
withdraw(1000, 5000, (error, left) => console.log("[bank]", error || `Remaining: ${left}`)); // Insufficient balance
