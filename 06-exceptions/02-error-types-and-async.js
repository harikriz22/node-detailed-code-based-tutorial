// TOPIC: Error types (instanceof) and errors in asynchronous code
// Built-in types: Error, TypeError, ReferenceError, RangeError, SyntaxError
// RUN: node 06-exceptions/02-error-types-and-async.js

// 1. instanceof checks which type an object is
try { // start the protected code
  const user = null; // no value
  console.log(user.name); // throws a TypeError
} catch (error) { // look at the type of the error
  if (error instanceof TypeError) { // is it a TypeError?
    console.log("This is a TypeError"); // yes, this one prints
  } else if (error instanceof ReferenceError) { // otherwise, is it a ReferenceError?
    console.log("This is a ReferenceError"); // an unknown name was used
  } else { // anything else
    console.log("Some other error"); // fallback
  } // end of if/else
} // end of try/catch

// 2. try/catch with async/await
function getData() { // returns a promise that always fails
  return new Promise((resolve, reject) => { // create it
    reject(new Error("Unable to fetch data")); // reject with a real Error object, so it has a .message
  }); // end of new Promise
} // end of getData

async function displayData() { // async, so that we can use await
  try { // may fail
    const result = await getData(); // a rejected promise makes await throw
    console.log(result); // skipped
  } catch (error) { // the rejection arrives here
    console.log("Error:", error.message); // Error: Unable to fetch data
  } // end of try/catch
} // end of displayData
displayData(); // start it

// 3. An outer try/catch can NOT catch an error thrown later inside setTimeout,
//    because try has already finished by then. Put the try INSIDE the callback:
setTimeout(() => { // this code runs later
  try { // so it needs its own protection
    throw new Error("Thrown inside a timer"); // fails later
  } catch (error) { // caught, because this try is still active
    console.log("Error:", error.message); // Error: Thrown inside a timer
  } // end of try/catch
}, 500); // after half a second
