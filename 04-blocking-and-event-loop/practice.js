// PRACTICE: Predict the output, then run the file to check
// Each question starts after the previous one finishes, so the outputs do not mix.
// RUN: node 04-blocking-and-event-loop/practice.js

function question1(next) { // next = function that starts the following question
  console.log("--- Question 1: expected A B D C"); // the answer
  console.log("A"); // first
  for (let i = 0; i < 1000000000; i++) {} // blocks, so B has to wait
  console.log("B"); // second
  setTimeout(() => { // even with 0 ms the callback must wait for the current code to finish
    console.log("C"); // so C comes last
    next(); // start question 2
  }, 0); // 0 ms means "as soon as possible", not "now"
  console.log("D"); // third
} // end of question1

function question2(next) { // the same idea with two timers
  console.log("--- Question 2: expected Start End Two One"); // the answer
  console.log("Start"); // first
  setTimeout(() => { // the longer timer
    console.log("One"); // last
    next(); // start question 3
  }, 2000); // 2 seconds
  setTimeout(() => { // the shorter timer
    console.log("Two"); // third
  }, 1000); // 1 second
  console.log("End"); // second
} // end of question2

function downloadFile(callback) { // question 3: imitate a download
  console.log("Download Started"); // prints at once
  setTimeout(() => { // imitate the slow part
    console.log("Download Completed"); // after 3 seconds
    callback(); // tell the caller that it is done
  }, 3000); // 3 seconds
} // end of downloadFile

question1(() => { // run question 1, then...
  question2(() => { // ...run question 2, then...
    console.log("--- Question 3"); // ...question 3
    downloadFile(() => console.log("Download Successful")); // the callback runs at the very end
    console.log("Program Finished"); // prints without waiting for the download
  }); // end of the question2 call
}); // end of the question1 call
