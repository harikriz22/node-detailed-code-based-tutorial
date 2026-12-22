// TOPIC: Exception handling - deal with errors instead of letting the program crash
// RUN: node 06-exceptions/01-try-catch-finally.js

// 1. try / catch
try { // code that might fail goes in try
  const user = null; // null means "no value"
  console.log(user.name); // reading a property of null creates an error automatically
} catch (error) { // execution jumps here; error describes what happened
  console.log("Something went wrong"); // our own message
  console.log(error.message); // Cannot read properties of null (reading 'name')
} // end of try/catch

// 2. throw: create an error yourself
const age = 15; // the value to check
try { // start the protected code
  if (age < 18) { // our own rule
    throw new Error("You are not eligible"); // throw stops here and jumps to catch
  } // end of if
  console.log("Access granted"); // skipped, because we threw above
} catch (error) { // receives the Error object that we threw
  console.log("Error:", error.message); // Error: You are not eligible
} // end of try/catch

// 3. JavaScript also throws by itself
try { // start the protected code
  greet(); // this function does not exist anywhere, so a ReferenceError is thrown
} catch (error) { // catch handles automatic errors too
  console.log("Error:", error.message); // Error: greet is not defined
} // end of try/catch

// 4. finally: always runs, error or not
try { // start the protected code
  console.log("Program started"); // works
  const user = null; // no value
  console.log(user.name); // fails
} catch (error) { // handle the failure
  console.log("Error:", error.message); // print the reason
} finally { // runs in every case
  console.log("Program completed"); // good place for cleanup, such as closing a database connection
} // end of try/catch/finally

// 5. A function throws, and its caller catches
function divide(a, b) { // two numbers
  if (b === 0) { // not allowed
    throw new Error("Cannot divide by zero"); // report the problem to the caller
  } // end of if
  return a / b; // the normal result
} // end of divide
try { // the caller protects itself
  const result = divide(10, 0); // throws, so result is never set
  console.log(result); // skipped
} catch (error) { // handle it
  console.log("Error:", error.message); // Error: Cannot divide by zero
} // end of try/catch
