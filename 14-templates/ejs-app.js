// TOPIC: Template engine 2 - EJS (normal HTML with JavaScript inside <% %>)
//   <%= value %>   print a value safely (HTML in it is escaped)
//   <%- html %>    print without escaping; use it only for include()
//   <%  code %>    run JavaScript and print nothing
// RUN: node 14-templates/ejs-app.js   then open http://localhost:3000

const express = require("express"); // load Express
const path = require("path"); // path helper
const app = express(); // create the application
const port = process.env.PORT || 3000; // port from the settings, or 3000

app.set("view engine", "ejs"); // use EJS; Express loads the package by itself
app.set("views", path.join(__dirname, "ejs-views")); // the folder with the templates
app.use(express.static(path.join(__dirname, "public"))); // serves styles.css

app.get("/", (req, res) => { // home page
  res.render("index", { // fill index.ejs with this data
    data: "Welcome to EJS", // printed as the heading
    articles: [ // the list for the loop
      { title: "Node.js", body: "JavaScript outside the browser" }, // article 1
      { title: "Express", body: "A framework for Node.js" }, // article 2
    ], // end of the list
  }); // end of render
}); // end of the route

app.listen(port, (error) => { // start the server
  if (error) throw error; // for example: the port is already in use
  console.log("Server running on port " + port); // ready
}); // end of listen
