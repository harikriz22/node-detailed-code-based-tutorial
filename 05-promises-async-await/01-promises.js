// TOPIC: Promises - an object that represents a result you will get in the future
// States: pending (still running) -> fulfilled (resolve was called) or rejected (reject was called)
// RUN: node 05-promises-async-await/01-promises.js

// 1. Create a promise
const myPromise = new Promise((resolve, reject) => { // JavaScript gives us resolve and reject
  const success = true; // change to false to see the rejected path
  if (success) { // did the task work?
    resolve("Task completed"); // success: the promise becomes fulfilled
  } else { // it did not work
    reject("Task failed"); // failure: the promise becomes rejected
  } // end of if/else
}); // end of new Promise

// 2. Handle the promise
myPromise // take the promise
  .then((result) => { // .then() runs when it is fulfilled
    console.log(result); // Task completed
  }) // end of then
  .catch((error) => { // .catch() runs when it is rejected
    console.log(error); // would print: Task failed
  }); // end of catch

// 3. Promise with setTimeout
function getData() { // a function that returns a promise
  return new Promise((resolve) => { // we only need resolve here
    setTimeout(() => { // imitate slow work
      resolve("Data received"); // deliver the result
    }, 2000); // after 2 seconds
  }); // end of new Promise
} // end of getData

getData() // start the work
  .then((result) => console.log(result)) // Data received, after 2 seconds
  .catch((error) => console.log(error)); // always handle failure too

// 4. Promise chaining: one step after another
function getStudent() { // first step
  return Promise.resolve("Mohan"); // a promise that is already fulfilled
} // end of getStudent
function getMarks() { // second step
  return Promise.resolve([70, 80, 90]); // fulfilled with an array
} // end of getMarks

getStudent() // start with the student
  .then((student) => { // receives "Mohan"
    console.log(student); // print the name
    return getMarks(); // return passes this promise on to the NEXT .then()
  }) // end of the first then
  .then((marks) => { // receives the marks when getMarks() is done
    console.log(marks); // [ 70, 80, 90 ]
  }) // end of the second then
  .catch((error) => { // one catch handles an error from any step above
    console.log(error); // print the problem
  }); // end of catch
