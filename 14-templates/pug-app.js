// TOPIC: Template engine 1 - Pug (short HTML: no < > and no closing tags; indentation shows the nesting)
// A template engine mixes a template with data and produces HTML.
// RUN: node 14-templates/pug-app.js   then open http://localhost:3000

const express = require("express"); // load Express
const path = require("path"); // path helper
const app = express(); // create the application
const port = process.env.PORT || 3000; // port from the settings, or 3000

app.set("view engine", "pug"); // use Pug; Express loads the package by itself
app.set("views", path.join(__dirname, "pug-views")); // the folder with the templates
app.use(express.static(path.join(__dirname, "public"))); // serves styles.css

app.get("/", (req, res) => { // home page
  res.render("index", { title: "Pug page", message: "Hello from the server" }); // fill index.pug with this data and send the HTML
}); // end of the route

app.listen(port, (error) => { // start the server
  if (error) throw error; // for example: the port is already in use
  console.log("Server running on port " + port); // ready
}); // end of listen
