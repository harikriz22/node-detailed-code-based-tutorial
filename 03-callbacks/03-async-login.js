// TOPIC: setTimeout() + error-first callback together (a pretend login)
// RUN: node 03-callbacks/03-async-login.js

function login(username, password, callback) { // two texts and a function
  setTimeout(() => { // wait first, to imitate a slow database
    if (username === "" || password === "") { // || means OR: is either one empty?
      callback("Username and password are required", null); // failure
    } else { // both were given
      callback(null, "Login successful!"); // success
    } // end of if/else
  }, 2000); // the delay in milliseconds: 2000 ms = 2 seconds
} // end of login

login("hari", "hello123", (error, result) => { // start the login and say what to do afterwards
  if (error) { // check for failure first
    console.log("Error:", error); // show the problem
  } else { // it worked
    console.log(result); // Login successful!
  } // end of if/else
}); // end of the login call

// The same pattern as a "fetch data" example
function fetchData(callback) { // takes only a callback
  setTimeout(function () { // imitate a slow request
    const data = "Some data"; // the pretend result
    callback(null, data); // call the callback with no error and the data
  }, 2500); // after 2.5 seconds
} // end of fetchData

fetchData(function (error, result) { // an anonymous function works as well as an arrow function
  if (error) { // failure?
    console.error("Error:", error); // print to the error output
  } else { // success
    console.log("Result:", result); // Result: Some data
  } // end of if/else
}); // end of the fetchData call

console.log("This prints first, because the timers do not block"); // runs immediately
