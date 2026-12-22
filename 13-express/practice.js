// PRACTICE: Express exercises 1 (employees), 2 (shopping) and 3 (students), all in one server
// RUN: node 13-express/practice.js

const express = require("express"); // load Express
const app = express(); // create the application
const port = process.env.PORT || 3000; // port from the settings, or 3000

// Exercise 1 - Employee management
app.get("/employees", (req, res) => res.send("All employees")); // short arrow function: one statement
app.get("/departments", (req, res) => res.send("All departments")); // list the departments
app.post("/employees", (req, res) => res.status(201).send("Employee created")); // 201 = created
app.delete("/employees/:id", (req, res) => res.send("Employee deleted")); // works for /employees/1 and every other id

// Exercise 2 - Online shopping
app.get("/products", (req, res) => res.send("All products")); // list the products
app.get("/categories", (req, res) => res.send("All categories")); // list the categories
app.post("/products", (req, res) => res.status(201).send("Product created")); // create a product
app.delete("/products/:id", (req, res) => res.send("Product deleted")); // delete a product

// Exercise 3 - Student management with text, HTML and JSON answers
app.get("/", (req, res) => res.send("<h1>Student Management</h1>")); // HTML
app.get("/students", (req, res) => res.json([{ id: 1, name: "Arun" }, { id: 2, name: "Rahul" }])); // JSON array of objects
app.get("/courses", (req, res) => res.json(["Python", "MERN", "Django"])); // JSON array of texts
app.get("/trainers", (req, res) => res.json([{ name: "Anu", subject: "Node.js" }])); // JSON
app.get("/contact", (req, res) => res.type("text").send("Call us between 9 and 5")); // plain text
app.use((req, res) => res.status(404).json({ message: "Route not found" })); // unknown routes, always last

app.listen(port, (error) => { // start the server
  if (error) throw error; // for example: the port is already in use
  console.log("Server running on port " + port); // ready
}); // end of listen
