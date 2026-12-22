// PRACTICE: Exception handling questions
// RUN: node 06-exceptions/practice.js

// 1. Age validation
function checkAge(age) { // receives an age
  if (age < 18) throw new Error("Age must be 18 or above"); // reject young ages
  console.log("Eligible"); // reached only when nothing was thrown
} // end of checkAge
try { // protect the calls
  checkAge(20); // Eligible
  checkAge(15); // throws
} catch (error) { // handle it
  console.log("Age error:", error.message); // print the reason
} // end of try/catch

// 2. Division calculator
function divide(a, b) { // two numbers
  if (b === 0) throw new Error("Cannot divide by zero"); // protect against zero
  return a / b; // the normal result
} // end of divide
try { // protect the calls
  console.log(divide(20, 5)); // 4
  console.log(divide(20, 0)); // throws
} catch (error) { // handle it
  console.log("Division error:", error.message); // print the reason
} // end of try/catch

// 3. Username of a null variable
try { // protect the code
  const user = null; // no user
  console.log(user.username); // throws a TypeError
} catch (error) { // handle it
  console.log("Username error:", error.message); // Cannot read properties of null (reading 'username')
} // end of try/catch

// 4. Password validation
function checkPassword(password) { // receives text
  if (password.length < 8) throw new Error("Password needs at least 8 characters"); // length = number of characters
  console.log("Password accepted"); // long enough
} // end of checkPassword
try { // protect the calls
  checkPassword("longenough"); // Password accepted
  checkPassword("short"); // throws
} catch (error) { // handle it
  console.log("Password error:", error.message); // print the reason
} // end of try/catch

// 5. Create a TypeError and identify it
try { // protect the code
  throw new TypeError("Expected a number"); // create this exact type ourselves
} catch (error) { // handle it
  console.log("Is it a TypeError?", error instanceof TypeError); // true
} // end of try/catch

// 6. A promise that rejects after 2 seconds
function failLater() { // returns a promise
  return new Promise((resolve, reject) => { // create it
    setTimeout(() => reject(new Error("Failed after 2 seconds")), 2000); // reject later
  }); // end of new Promise
} // end of failLater
async function run() { // async, so that we can use await
  try { // may fail
    await failLater(); // waits 2 seconds, then throws
  } catch (error) { // handle it
    console.log("Async error:", error.message); // Failed after 2 seconds
  } // end of try/catch
} // end of run
run(); // start it
