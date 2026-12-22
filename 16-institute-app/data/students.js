// The student data, kept in memory (a restart resets it)

const students = [ // the list
  { id: 1, name: "Arun", course: "Python" }, // student 1
  { id: 2, name: "Rahul", course: "MERN" }, // student 2
]; // end of the list

module.exports = students; // share the array; every file that requires it gets the SAME array
