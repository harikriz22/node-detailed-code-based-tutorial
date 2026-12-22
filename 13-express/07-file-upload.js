// TOPIC: File upload with multer (it reads multipart/form-data requests)
// RUN: node 13-express/07-file-upload.js   then open http://localhost:3000

const express = require("express"); // load Express
const multer = require("multer"); // package for uploads (npm install multer)
const path = require("path"); // path helper
const fs = require("fs"); // to create the folder
const app = express(); // create the application
const port = process.env.PORT || 3000; // port from the settings, or 3000

const uploads = path.join(__dirname, "uploads"); // where the files go
fs.mkdirSync(uploads, { recursive: true }); // with diskStorage we must create this folder ourselves
// Short version: multer({ dest: uploads }) also works, but saves files under random names without an extension.

const storage = multer.diskStorage({ // decide the folder and the name ourselves
  destination: (req, file, cb) => { // called for every file; cb is an error-first callback
    cb(null, uploads); // null = no error, then the folder
  }, // end of destination
  filename: (req, file, cb) => { // choose the file name
    const ext = file.mimetype.split("/")[1]; // "image/png" -> "png"
    cb(null, `${file.fieldname}-${Date.now()}.${ext}`); // for example file-1700000000000.png; the time avoids overwriting
  }, // end of filename
}); // end of the storage settings
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } }); // create the middleware; allow 5 MB at most

app.get("/", (req, res) => { // a small page with an upload form
  res.send(` <!-- backticks allow text on several lines -->
    <form action="/upload" method="post" enctype="multipart/form-data"> <!-- this enctype is required for files -->
      <input type="file" name="file" required> <!-- name="file" must match upload.single("file") -->
      <button>Upload</button> <!-- sends the form -->
    </form> <!-- end of the form -->
  `); // end of the HTML text
}); // end of the route

app.post("/upload", upload.single("file"), (req, res) => { // multer runs first and saves ONE file from the field "file"
  if (!req.file) return res.status(400).send("Please choose a file"); // nothing was uploaded
  console.log("Saved:", req.file.filename, req.file.size, "bytes"); // req.file describes the saved file
  res.send("File uploaded successfully"); // answer
}); // end of the route

app.use((err, req, res, next) => { // error middleware
  if (err instanceof multer.MulterError) return res.status(400).send(err.message); // for example: File too large
  console.error(err); // any other problem: details for the developer
  res.status(500).send("Upload failed"); // a short message for the client
}); // end of the error handler

app.listen(port, (error) => { // start the server
  if (error) throw error; // for example: the port is already in use
  console.log("Server running on port " + port); // ready
}); // end of listen
