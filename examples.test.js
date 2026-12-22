// Checks that every example works. RUN: npm test
// node:test and node:assert are built into Node.js, so nothing needs to be installed.

const { describe, test } = require("node:test"); // test(name, function) defines one check; describe groups them
const assert = require("node:assert"); // assert throws an error when something is not as expected
const { spawn } = require("node:child_process"); // starts other programs
const fs = require("node:fs"); // to look for uploaded files
const net = require("node:net"); // to find a free port
const path = require("node:path"); // path helper

const start = (file, env) => spawn(process.execPath, [file], { cwd: __dirname, env: { ...process.env, ...env } }); // run "node file" with extra settings

function run(file) { // runs a script to its end and returns what it printed
  return new Promise((resolve) => { // a promise, so that we can use await
    const child = start(file); // start the script
    let out = ""; // collects the output
    child.stdout.on("data", (chunk) => (out += chunk)); // normal output
    child.stderr.on("data", (chunk) => (out += chunk)); // error output
    child.on("close", (code) => resolve({ code, out })); // finished: give back the exit code and the text
  }); // end of new Promise
} // end of run

function scriptTest(file, ...expected) { // defines a test: exit code 0, and the expected texts in this order
  test(file, async () => { // the test itself
    const { code, out } = await run(file); // run the script
    assert.strictEqual(code, 0, out); // 0 = no crash
    let position = 0; // where to continue searching
    for (const text of expected) { // check the texts one by one
      const found = out.indexOf(text, position); // search after the previous match
      assert.notStrictEqual(found, -1, `"${text}" missing or in the wrong order in:\n${out}`); // -1 = not found
      position = found + text.length; // the next text must come later
    } // end of the loop
  }); // end of the test
} // end of scriptTest

function freePort() { // asks the computer for an unused port, so the tests never collide with your own servers
  return new Promise((resolve) => { // a promise, so that we can use await
    const probe = net.createServer().listen(0, () => { // port 0 = any free port
      const { port } = probe.address(); // which one did we get?
      probe.close(() => resolve(port)); // release it again and return its number
    }); // end of listen
  }); // end of new Promise
} // end of freePort

function serverTest(file, check) { // defines a test: start a server, then run check(get)
  test(file, async () => { // the test itself
    const port = await freePort(); // choose a port
    const child = start(file, { PORT: String(port) }); // start the server on it
    let out = ""; // collects the output, to explain a failed start
    child.stderr.on("data", (chunk) => (out += chunk)); // error output
    try { // make sure that the server is always stopped
      await new Promise((resolve, reject) => { // wait until the server reports that it is ready
        child.stdout.on("data", (chunk) => String(chunk).includes("port " + port) && resolve()); // the "running on port" line
        child.on("close", () => reject(new Error("server stopped: " + out))); // it crashed instead
      }); // end of new Promise
      const get = async (url, options) => { // helper: send a request, return status, text and headers
        const res = await fetch(`http://localhost:${port}${url}`, options); // fetch is built into Node.js
        return { status: res.status, text: await res.text(), headers: res.headers }; // the parts that we check
      }; // end of get
      await check(get); // run the checks
    } finally { // also after a failure
      child.kill(); // stop the server that we started
    } // end of try/finally
  }); // end of the test
} // end of serverTest

const json = (method, data) => ({ // helper: options for sending JSON
  method, // for example POST
  headers: { "Content-Type": "application/json" }, // tell the server that this is JSON
  body: typeof data === "string" ? data : JSON.stringify(data), // text is sent as it is, so we can send broken JSON
}); // end of json

async function expectAll(get, table) { // checks many simple requests: [url, status, text, options]
  for (const [url, status, text, options] of table) { // visit every row
    const res = await get(url, options); // send the request
    assert.strictEqual(res.status, status, `${url}: ${res.text}`); // compare the status
    assert.ok(res.text.includes(text), `${url}: ${res.text}`); // compare the text
  } // end of the loop
} // end of expectAll

describe("scripts", { concurrency: 6 }, () => { // up to 6 at the same time, because many of them wait for timers
  scriptTest("01-basics/hello.js", "Hello from Node.js!", "2 + 2 = 4", "Sum: 30"); // first program
  scriptTest("01-basics/globals.js", "window: undefined", "global: object"); // global objects
  scriptTest("01-basics/practice.js", "Addition: 25", "Division: 4", "Hello, friend!"); // Day 1 exercises
  scriptTest("02-modules/app.js", "Hello, Arun!", "8", "2", "3.14", "Sum: 5", "Arun", "Learning Node.js"); // modules
  scriptTest("02-modules/practice.js", "Hello, Mohan!", "20 + 5 = 25", "20 / 5 = 4"); // calculator
  scriptTest("03-callbacks/01-basics.js", "Hello!", "Goodbye!", "Good morning!", "Hello Hari", "Sum: 30", "10 20"); // callbacks
  scriptTest("03-callbacks/02-error-first.js", "Result: 5", "Error: Cannot divide by zero"); // error-first
  scriptTest("03-callbacks/03-async-login.js", "This prints first", "Login successful!", "Result: Some data"); // timers
  scriptTest("03-callbacks/practice.js", "[sum] 30", "[age 20] Eligible", "[age 16] Not eligible", "[bank] Remaining: 700", "[bank] Insufficient balance", "[countdown] Done!"); // practice
  scriptTest("04-blocking-and-event-loop/01-blocking.js", "Start", "Task Completed", "End", "Before Task", "Task Started", "Task Completed", "After Task"); // blocking
  scriptTest("04-blocking-and-event-loop/02-non-blocking.js", "Program Started", "Task Started", "Program Ended", "Task 2", "Task Completed", "Callback Executed", "Task 1"); // non-blocking
  scriptTest("04-blocking-and-event-loop/03-timers.js", "Program ended.", "Tick 1", "Tick 3", "Delayed message"); // timers
  scriptTest("04-blocking-and-event-loop/04-event-loop.js", "Starting Node.js", "Before query result", "Query executed"); // event loop
  scriptTest("04-blocking-and-event-loop/practice.js", "\nA\nB\nD\nC\n", "\nStart\nEnd\nTwo\nOne\n", "Download Started\nProgram Finished\nDownload Completed\nDownload Successful"); // predict the output
  scriptTest("05-promises-async-await/01-promises.js", "Task completed", "[ 70, 80, 90 ]", "Data received"); // promises
  scriptTest("05-promises-async-await/02-async-await.js", "await does not block", "Error: Not eligible", "Data received"); // async/await
  scriptTest("05-promises-async-await/practice.js", "Invalid credentials", "Total: 240", "Good Morning"); // practice
  scriptTest("06-exceptions/01-try-catch-finally.js", "reading 'name'", "not eligible", "greet is not defined", "Program started", "Program completed", "divide by zero"); // exceptions
  scriptTest("06-exceptions/02-error-types-and-async.js", "This is a TypeError", "Unable to fetch data", "Thrown inside a timer"); // error types
  scriptTest("06-exceptions/practice.js", "Eligible", "Is it a TypeError? true", "Failed after 2 seconds"); // practice
  scriptTest("07-events/01-event-emitter.js", "Hari logged in", "Welcome!\nNews: Node.js is fun\nRegistration successful: Hari", "Activity recorded for Hari"); // events
  scriptTest("07-events/02-built-in-events.js", "request: GET /hello", "response: status 200", "exit: code 0"); // built-in events
  scriptTest("07-events/practice.js", "Application started", "Welcome, Hari!", "User logged out", "Welcome to Node.js"); // practice
  scriptTest("08-fs/01-sync.js", "File created", "Hello Node.js", "Program completed"); // sync fs
  scriptTest("08-fs/02-async.js", "Program completed", "File written", "My name is Mohan\nI am learning Node.js", "File copied", "Directory deleted"); // async fs
  scriptTest("08-fs/practice.js", "1. File written", "10. Characters: 15", "13. Uppercase: TODAY", "Learning FS module", "[ 'Arun', 'Anu', 'Rahul', 'Mohan' ]", "Server started\nUser logged in\nFile uploaded\nUser logged out"); // fs programs
  scriptTest("09-path-os-url/01-path.js", "app.js", ".png", "File Content: Welcome"); // path
  scriptTest("09-path-os-url/02-os.js", "OS:", "CPU Cores:", "Home Directory:"); // os
  scriptTest("09-path-os-url/03-url.js", "https:", "www.example.com", "/path", "?query=param", "param"); // url
  scriptTest("09-path-os-url/practice.js", "index.js", ".pdf", "read from the data folder"); // practice
  scriptTest("10-buffers-and-streams/01-buffer.js", "1100", "<Buffer 48 69>", "Hi", "2", "<Buffer 4e 6f 64 65>", "Node"); // buffers
  scriptTest("10-buffers-and-streams/02-streams.js", "Piece: Hello", "Piece:  stud", "Piece: ents", "Finished", "Copied with streams"); // streams
  scriptTest("11-http/05-json.js", '"name": "John Doe"', "New York", "Invalid JSON"); // JSON
  scriptTest("12-environment-variables/env.js", "string", "5010", "60", "false"); // environment variables
  scriptTest("15-mongodb/01-schema-validation.js", "Problems: undefined", "john@example.com", "america", "age ->", "email ->", "name ->"); // schema rules
}); // end of the scripts

describe("servers", { concurrency: 6 }, () => { // these start real servers on free ports
  serverTest("11-http/01-simple-server.js", (get) => expectAll(get, [["/", 200, "Hello World!"]])); // one answer for everything
  serverTest("11-http/02-request-info.js", (get) => expectAll(get, [["/x", 200, "Request received"]])); // request details
  serverTest("11-http/03-routing-and-methods.js", (get) => expectAll(get, [ // routes and methods
    ["/", 200, "Home"], ["/about", 200, "About"], ["/contact", 200, "Contact"], ["/services", 200, "Services"], ["/nope", 404, "404"], // pages
    ["/method", 200, "GET"], ["/method", 200, "PUT", { method: "PUT" }], ["/method", 200, "Unsupported", { method: "OPTIONS" }], // methods
  ])); // end of the test
  serverTest("11-http/04-responses.js", async (get) => { // kinds of responses
    await expectAll(get, [["/write", 200, "Hello Students! Welcome to Node.js. Let's learn HTTP."], ["/head", 200, "Welcome"], ["/html", 200, "<h1>"], ["/json", 200, '"id":101'], ["/nope", 404, "Not Found"]]); // bodies
    assert.strictEqual((await get("/header")).headers.get("x-app-name"), "Student Management"); // our own header
  }); // end of the test
  serverTest("11-http/06-post-body.js", (get) => expectAll(get, [ // request body
    ["/students", 201, "registered", json("POST", { name: "Rahul" })], ["/students", 400, "Invalid JSON", json("POST", "{bad")], ["/", 404, "Not Found"], // good, broken, unknown
  ])); // end of the test
  serverTest("11-http/07-student-server.js", (get) => expectAll(get, [ // the table from the notes
    ["/", 200, "Welcome"], ["/students", 200, "Mohan"], ["/students/1", 200, "Rahul"], ["/students/10", 404, "Student not found"], // reading
    ["/students", 201, '"id":4', json("POST", { name: "New" })], ["/students", 400, "Invalid JSON", json("POST", "{bad")], ["/unknown", 404, "Route Not Found"], // writing
  ])); // end of the test
  serverTest("11-http/practice-student-api.js", (get) => expectAll(get, [ // full CRUD
    ["/students/3", 200, "updated", json("PUT", { name: "Changed" })], ["/students/3", 200, "Changed"], // replace
    ["/students/3", 200, "deleted", { method: "DELETE" }], ["/students/3", 404, "not found"], // delete
    ["/students", 201, '"id":4', json("POST", { name: "New" })], // an id is never re-used
    ["/students", 400, "Invalid JSON", json("POST", "{bad")], ["/students", 400, "name is required", json("POST", "null")], // wrong input
    ["/students", 413, "too large", json("POST", { name: "x".repeat(20000) })], ["/students", 405, "not allowed", { method: "PATCH" }], ["/nope", 404, "Route"], // limits
  ])); // end of the test
  serverTest("13-express/01-first-server.js", (get) => expectAll(get, [["/", 200, "Home"], ["/about", 200, "About"], ["/contact", 200, "Contact"], ["/services", 200, "Services"]])); // routes
  serverTest("13-express/02-methods.js", (get) => expectAll(get, [ // one request per method
    ["/students", 200, "Getting"], ["/students", 201, "registered", { method: "POST" }], ["/students/1", 200, "replaced", { method: "PUT" }], // read, create, replace
    ["/students/1", 200, "updated", { method: "PATCH" }], ["/students/1", 200, "deleted", { method: "DELETE" }], // change, delete
  ])); // end of the test
  serverTest("13-express/03-responses.js", (get) => expectAll(get, [ // kinds of responses
    ["/message", 200, "Welcome"], ["/student", 200, "Arun"], ["/students", 200, "John"], ["/home", 200, "<h1>"], ["/file", 200, "Contact form"], // success
    ["/old-home", 200, "<h1>"], ["/header", 200, "Done"], ["/empty", 204, ""], ["/missing", 404, "not found"], ["/error", 500, "Internal"], // redirect and codes
  ])); // end of the test
  serverTest("13-express/04-params-and-query.js", (get) => expectAll(get, [["/users/me", 200, "own profile"], ["/users/25", 200, "User ID: 25"], ["/search?q=node", 200, "Search query: node"], ["/nope", 404, "not found"]])); // params and query
  serverTest("13-express/05-middleware.js", (get) => expectAll(get, [ // middleware
    ["/", 200, "Contact form"], ["/style.css", 200, "body"], ["/submit", 200, "Anu", { method: "POST", body: new URLSearchParams({ name: "Anu" }) }], // static files and form
    ["/login", 200, "successful", json("POST", { username: "admin", password: "12345" })], ["/login", 401, "Invalid", { method: "POST" }], // login
    ["/private", 401, "log in"], ["/private", 200, "Secret", { headers: { Authorization: "Bearer demo-token" } }], // authentication
    ["/crash", 500, "Internal server error"], ["/submit", 400, "Bad request", json("POST", "{bad")], ["/nope", 404, "not found"], // errors
  ])); // end of the test
  serverTest("13-express/06-router/server.js", (get) => expectAll(get, [["/students", 200, "All students"], ["/students/5", 200, "Student 5"], ["/students", 201, "created", { method: "POST" }], ["/courses", 200, "All courses"]])); // routers
  serverTest("13-express/07-file-upload.js", async (get) => { // upload
    const folder = path.join(__dirname, "13-express", "uploads"); // where multer saves
    const before = new Set(fs.readdirSync(folder)); // the files that are already there
    const form = new FormData(); // builds a multipart/form-data body
    form.append("file", new Blob(["hello"], { type: "text/plain" }), "a.txt"); // a tiny file made in memory
    await expectAll(get, [["/", 200, "<form"], ["/upload", 200, "uploaded successfully", { method: "POST", body: form }], ["/upload", 400, "choose a file", { method: "POST" }]]); // page, file, no file
    const added = fs.readdirSync(folder).filter((name) => !before.has(name)); // what is new?
    assert.strictEqual(added.length, 1); // exactly one file was saved
    assert.strictEqual(fs.readFileSync(path.join(folder, added[0]), "utf8"), "hello"); // with the right content
    fs.unlinkSync(path.join(folder, added[0])); // remove only our own test file
  }); // end of the test
  serverTest("13-express/08-institute-server.js", (get) => expectAll(get, [ // the table from the notes
    ["/", 200, "Institute"], ["/students", 200, "Django"], ["/courses", 200, "MERN Stack"], ["/students", 201, "registered", { method: "POST" }], // success
    ["/students/1", 200, "deleted", { method: "DELETE" }], ["/unknown", 404, "Route not found"], // delete and 404
  ])); // end of the test
  serverTest("13-express/practice.js", (get) => expectAll(get, [ // exercises
    ["/employees", 200, "All"], ["/departments", 200, "All"], ["/employees", 201, "created", { method: "POST" }], ["/employees/1", 200, "deleted", { method: "DELETE" }], // employees
    ["/products", 200, "All"], ["/categories", 200, "All"], ["/products", 201, "created", { method: "POST" }], ["/products/1", 200, "deleted", { method: "DELETE" }], // products
    ["/", 200, "<h1>"], ["/students", 200, "Arun"], ["/courses", 200, "MERN"], ["/trainers", 200, "Anu"], ["/contact", 200, "Call"], ["/nope", 404, "not found"], // institute
  ])); // end of the test
  serverTest("14-templates/pug-app.js", async (get) => { // the Pug page
    const { status, text } = await get("/"); // load it
    assert.strictEqual(status, 200, text); // it rendered without an error
    for (const part of ["<title>Pug page</title>", "Hello from the server", 'id="main-header"', 'class="greeting"', 'alt="maine coon cat"', "<p>7</p>", "<p>2 - mango</p>", "<p>course: MERN</p>", "hi welcome", ">Home</a>"]) assert.ok(text.includes(part), part); // every feature
    assert.ok(!text.includes("welcome user")); // the other branch of the condition is not there
    assert.strictEqual((await get("/styles.css")).status, 200); // the CSS file is served
  }); // end of the test
  serverTest("14-templates/ejs-app.js", async (get) => { // the EJS page
    const { status, text } = await get("/"); // load it
    assert.strictEqual(status, 200, text); // it rendered without an error
    for (const part of ["<h1>Welcome to EJS</h1>", "Page Title", "My Title", "<h2>Hello</h2>", "<h2>Express</h2>", ">Home</a>"]) assert.ok(text.includes(part), part); // every feature
    assert.ok(!text.includes("<h2>Hi</h2>")); // the other branch of the condition is not there
  }); // end of the test
  serverTest("16-institute-app/server.js", (get) => expectAll(get, [ // the final project
    ["/", 200, "Welcome"], ["/students", 200, "Arun"], ["/students/2", 200, "Rahul"], ["/students/99", 404, "not found"], // reading
    ["/students", 201, '"id":3', json("POST", { name: "John", course: "Django" })], ["/students", 400, "required", { method: "POST" }], ["/students", 400, "Bad request", json("POST", "{bad")], // writing
    ["/courses", 200, "MERN"], ["/courses", 201, "Java", json("POST", { title: "Java" })], ["/nope", 404, "not found"], // courses and 404
  ])); // end of the test
}); // end of the servers
