// PRACTICE: FS programs 1-16, run one after another
// The notes ask for callbacks only here (no promises). Each program calls next() when it is finished.
// RUN: node 08-fs/practice.js

const fs = require("fs"); // needed for the nested programs 11-14
const s = require("./student-files"); // our own reusable functions
const student = s.inFolder("student.txt"); // full path, used several times below

function stopOnError(err) { // small helper, so that we do not repeat the same check everywhere
  if (err) throw err; // a real failure stops the practice run with a clear message
} // end of stopOnError

const programs = [ // a list of functions, one per program
  (next) => fs.rm(s.inFolder("students.txt"), { force: true }, next), // clean start: remove the old list (force = no error if missing)
  (next) => fs.rm(s.inFolder("logs.txt"), { force: true }, next), // clean start: remove the old log

  (next) => s.writeToFile("Today is my day", (err) => { // program 1
    stopOnError(err); // check
    console.log("1. File written successfully"); // success message
    next(); // go to the next program
  }), // end of program 1

  (next) => s.appendToFile("Arun\n", (err) => { // program 3 (before 2, so that there is something to read)
    stopOnError(err); // check
    console.log("3. Content appended"); // success message
    next(); // continue
  }), // end of program 3

  (next) => s.readFromFile((err, data) => { // program 2
    stopOnError(err); // check
    console.log("2. students.txt contains:", data.trim()); // trim() removes the line break at the end
    next(); // continue
  }), // end of program 2

  (next) => s.copyFile("student.txt", "backup.txt", (err) => { // program 5
    stopOnError(err); // check
    console.log("5. File copied"); // success message
    next(); // continue
  }), // end of program 5

  (next) => s.deleteFile("backup.txt", (err) => { // program 4 (deletes the copy)
    stopOnError(err); // check
    console.log("4. File deleted"); // success message
    next(); // continue
  }), // end of program 4

  (next) => s.createFolder("students", (err) => { // program 6
    stopOnError(err); // check
    console.log("6. Folder created"); // success message
    next(); // continue
  }), // end of program 6

  (next) => s.getStudent((err, data) => { // program 7
    stopOnError(err); // check
    console.log("7. Student data:", data); // Today is my day
    next(); // continue
  }), // end of program 7

  (next) => s.checkFile("student.txt", (exists) => { // program 8 (this callback gets true or false, not an error)
    console.log("8. student.txt exists:", exists); // true
    s.checkFile("nothing.txt", (exists) => { // check a file that is not there
      console.log("8. nothing.txt exists:", exists); // false
      next(); // continue
    }); // end of the second check
  }), // end of program 8

  (next) => s.addStudent("Anu", (err) => { // program 9: the first student
    stopOnError(err); // check
    console.log("9. Added Anu"); // success message
    s.addStudent("Rahul", (err) => { // the second student, only after the first is saved
      stopOnError(err); // check
      console.log("9. Added Rahul"); // success message
      s.addStudent("Mohan", (err) => { // the third student
        stopOnError(err); // check
        console.log("9. Added Mohan"); // success message
        next(); // continue
      }); // end of the third
    }); // end of the second
  }), // end of program 9

  (next) => s.countCharacters("student.txt", (err, count) => { // program 10
    stopOnError(err); // check
    console.log("10. Characters:", count); // 15
    next(); // continue
  }), // end of program 10

  (next) => fs.readFile(student, "utf8", (err, data) => { // program 11: read...
    stopOnError(err); // check
    console.log("11. Existing content:", data); // show it
    fs.appendFile(student, "\nI am learning callbacks", (err) => { // ...then append
      stopOnError(err); // check
      console.log("11. Appended"); // success message
      next(); // continue
    }); // end of appendFile
  }), // end of program 11

  (next) => fs.readFile(student, "utf8", (err, data) => { // program 12: read...
    stopOnError(err); // check
    fs.writeFile(s.inFolder("student_backup.txt"), data, (err) => { // ...then write the same text elsewhere
      stopOnError(err); // check
      console.log("12. Backup written"); // success message
      next(); // continue
    }); // end of writeFile
  }), // end of program 12

  (next) => fs.readFile(student, "utf8", (err, data) => { // program 13: read...
    stopOnError(err); // check
    const upper = data.toUpperCase(); // ...convert to capital letters...
    fs.writeFile(s.inFolder("uppercase.txt"), upper, (err) => { // ...and write
      stopOnError(err); // check
      console.log("13. Uppercase:", upper); // show the updated content
      next(); // continue
    }); // end of writeFile
  }), // end of program 13

  (next) => fs.writeFile(s.inFolder("data.txt"), "Hello Node.js", (err) => { // program 14: create and write...
    stopOnError(err); // check
    fs.appendFile(s.inFolder("data.txt"), "\nLearning FS module", (err) => { // ...then append...
      stopOnError(err); // check
      fs.readFile(s.inFolder("data.txt"), "utf8", (err, data) => { // ...then read
        stopOnError(err); // check
        console.log("14. Final content:", data); // show both lines
        next(); // continue
      }); // end of readFile
    }); // end of appendFile
  }), // end of program 14

  (next) => s.readStudents((err, data) => { // program 15: student management
    stopOnError(err); // check
    console.log("15. Students:", data.trim().split("\n")); // split() turns the lines into an array
    s.deleteStudents((err) => { // now remove the list
      stopOnError(err); // check
      console.log("15. Students deleted"); // success message
      next(); // continue
    }); // end of deleteStudents
  }), // end of program 15

  (next) => { // program 16: log system
    const messages = ["Server started", "User logged in", "File uploaded", "User logged out"]; // what to log, in order
    const logNext = () => { // writes one message, then calls itself again
      if (messages.length === 0) { // nothing left?
        console.log("16. Log:\n" + fs.readFileSync(s.inFolder("logs.txt"), "utf8").trim()); // show the finished file
        return next(); // continue
      } // end of if
      s.logMessage(messages.shift(), (err) => { // shift() removes and returns the first message
        stopOnError(err); // check
        logNext(); // log the following message
      }); // end of logMessage
    }; // end of logNext
    logNext(); // start with the first message
  }, // end of program 16
]; // end of the list

function runNext(err) { // runs the first program in the list, then waits for its next()
  stopOnError(err); // fs.rm passes its error to next, so check it here
  const program = programs.shift(); // take the first one out of the list
  if (program) program(runNext); // run it, and pass this same function as its "next"
} // end of runNext
runNext(); // start
