// TOPIC: fs module, asynchronous methods with error-first callbacks
// Each step is started inside the previous callback, so the order is guaranteed.
// Side by side, the steps would race each other (for example: reading before writing is done).
// RUN: node 08-fs/02-async.js

const fs = require("fs"); // File System module
const path = require("path"); // path helper

const folder = path.join(__dirname, "sandbox"); // practice folder
const student = path.join(folder, "student.txt"); // main file
const backup = path.join(folder, "backup.txt"); // copy of it
const renamed = path.join(folder, "renamed.txt"); // new name for the copy
const emptyDir = path.join(folder, "emptyDir"); // a folder that we create and delete

fs.mkdir(emptyDir, { recursive: true }, (err) => { // 1. create folders (also "sandbox" when it is missing)
  if (err) return console.log(err); // on failure: print the error and stop with return
  console.log("Directory created successfully"); // step 1 is done

  fs.writeFile(student, "My name is Mohan", "utf8", (err) => { // 2. create the file or REPLACE its content
    if (err) return console.log(err); // always check the error first
    console.log("File written successfully"); // step 2 is done

    fs.appendFile(student, "\nI am learning Node.js", (err) => { // 3. add to the end; \n starts a new line
      if (err) return console.log(err); // check
      console.log("Content appended successfully"); // step 3 is done

      fs.readFile(student, "utf8", (err, data) => { // 4. read; this callback also receives the data
        if (err) return console.log(err); // check
        console.log(data); // the two lines of text (without "utf8" this would be a Buffer)

        fs.copyFile(student, backup, (err) => { // 5. copy source -> destination
          if (err) return console.log(err); // check
          console.log("File copied successfully"); // step 5 is done

          fs.rename(backup, renamed, (err) => { // 6. rename (or move) a file
            if (err) return console.log(err); // check
            console.log("File renamed successfully"); // step 6 is done

            fs.access(renamed, (err) => { // 7. does the file exist, and may we use it?
              if (err) console.log("File does not exist or is inaccessible"); // an error means no
              else console.log("File exists and is accessible"); // no error means yes

              fs.readdir(folder, (err, files) => { // 8. list the names inside a folder
                if (err) return console.log(err); // check
                console.log("Folder contains renamed.txt:", files.includes("renamed.txt")); // files is an array of names

                fs.unlink(renamed, (err) => { // 9. delete a FILE
                  if (err) return console.log(err); // check
                  console.log("File deleted successfully"); // step 9 is done

                  fs.rmdir(emptyDir, (err) => { // 10. delete an EMPTY folder
                    if (err) return console.log(err); // check
                    console.log("Directory deleted successfully"); // step 10 is done
                  }); // end of rmdir
                }); // end of unlink
              }); // end of readdir
            }); // end of access
          }); // end of rename
        }); // end of copyFile
      }); // end of readFile
    }); // end of appendFile
  }); // end of writeFile
}); // end of mkdir

console.log("Program completed"); // prints FIRST: none of the work above blocks this line
// This deep nesting is called "callback hell". Promises and async/await (folder 05) were invented to avoid it.
// The slides write "if (err) throw err;". That works too, but it crashes the whole program.
