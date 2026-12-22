// TOPIC: Error-first callbacks: callback(error, result)
// First argument = the error (null when all is well). Second argument = the successful result.
// RUN: node 03-callbacks/02-error-first.js

function divideNumbers(a, b, callback) { // two numbers and a function
  if (b === 0) { // === checks that two values are equal; we must detect the problem ourselves
    callback("Cannot divide by zero", null); // failure: send an error and no result
  } else { // every other case
    callback(null, a / b); // success: no error, and the result second
  } // end of if/else
} // end of divideNumbers

function showResult(error, result) { // one callback that we use twice below
  if (error) { // always check the error BEFORE using the result
    console.log("Error:", error); // something went wrong
  } else { // no error, so the result is safe to use
    console.log("Result:", result); // print the answer
  } // end of if/else
} // end of showResult

divideNumbers(10, 2, showResult); // Result: 5
divideNumbers(10, 0, showResult); // Error: Cannot divide by zero
