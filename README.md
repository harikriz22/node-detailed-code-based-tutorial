# Node notes project

Every topic from the [Node-notes](https://github.com/harikriz22/Node-notes) repo as small, runnable files. Each line of code has a comment that explains it.

## Start

```powershell
npm install
```

Run any lesson with `node <file>`:

```powershell
node 01-basics/hello.js
```

Files with a server keep running. Open <http://localhost:3000> and stop them with `Ctrl + C`.

If you see `EADDRINUSE`, another program is using port 3000. Choose a different port for this terminal, then run the file again:

```powershell
$env:PORT=4000
```

To go back to the default port:

```powershell
Remove-Item Env:PORT
```

| Command | What it does |
|---|---|
| `npm start` | Runs the final project (port 5000, from its `.env`) |
| `npm run dev` | The same, but nodemon restarts it on every save |
| `npm run hello` | Runs the first program |
| `npm test` | Runs all the examples and checks their output |

`.env` files are not uploaded to Git. After downloading the project again, copy each `.env.example` to `.env`.

## Which file covers which notes?

Study the folders in order. Topics that appear in several PDFs are explained once.

| Folder | Topics | Notes |
|---|---|---|
| `01-basics` | First program, globals, `process`, `argv` | Day1 txt, Day 1 Student Notes, NODE JS |
| `02-modules` | `require`, `module.exports`, `exports` | Day 1 Student Notes, Essentials 1, NODE JS |
| `03-callbacks` | Callbacks, error-first, `setTimeout` | Callbacks Beginner Notes, Callbacks Practice Questions, NODE JS |
| `04-blocking-and-event-loop` | Blocking, non-blocking, timers, Libuv | Blocking NonBlocking, NODE JS |
| `05-promises-async-await` | Promises, chaining, async/await | Promises AsyncAwait |
| `06-exceptions` | try, catch, throw, finally, `instanceof` | Exception, Exception Handling v2, NODE JS |
| `07-events` | EventEmitter, built-in events | Event Driven Programming, Events Module, NODE JS |
| `08-fs` | Files and folders, practice programs 1-16 | FS Module, NODE JS |
| `09-path-os-url` | `path`, `os`, `URL` | Path Module, OS Module, NODE JS |
| `10-buffers-and-streams` | Buffer, chunks, streams | Essentials 4, NODE JS |
| `11-http` | Server, routing, methods, JSON, body, student API | HTTP Module, NODE JS |
| `12-environment-variables` | `process.env`, `.env`, dotenv | Essentials 5 |
| `13-express` | Routes, responses, params, query, middleware, static files, router, upload | Express.js Notes, Essentials 1, NODE JS |
| `14-templates` | Pug, EJS | NODE JS |
| `15-mongodb` | SQL and NoSQL, BSON, mongosh, Mongoose | NODE JS |
| `16-institute-app` | Final project, REST | Essentials 6 and 7, NODE JS |

All questions and tasks are in [Node-Questions-and-Tasks.pdf](Node-Questions-and-Tasks.pdf), with answers at the end. Files named `practice...` contain solutions, so try each question yourself first.

Folder 15: `01-schema-validation.js` works right away. The other two files need [MongoDB](https://www.mongodb.com/docs/manual/tutorial/install-mongodb-on-windows/) installed and running.

## npm and package.json

npm (Node Package Manager) downloads code written by other people. `package.json` is the ID card of a project. JSON cannot contain comments, so its parts are explained here:

| Part | Meaning |
|---|---|
| `name`, `version`, `description` | What the project is |
| `main` | The main file |
| `scripts` | Short names for commands, run with `npm run <name>` (`start` and `test` work without `run`) |
| `license` | How others may use the code |
| `dependencies` | Packages that the app needs to run (express, dotenv, multer, pug, ejs, mongoose) |
| `devDependencies` | Tools needed only while coding (nodemon) |

Versions are `major.minor.patch`. `^5.1.0` allows newer 5.x versions, `~5.1.0` allows only newer 5.1.x versions, and `5.1.0` allows exactly that one.

| Command | What it does |
|---|---|
| `node -v`, `npm -v` | Show the installed versions |
| `node` | Opens the REPL: type one line, see the answer; leave with `.exit` |
| `npm init -y` | Creates `package.json` with default answers |
| `npm install` | Installs everything listed in `package.json` |
| `npm install <name>` | Adds a package to this project (local) |
| `npm install -D <name>` | Adds a development tool |
| `npm install -g <name>` | Installs a command-line tool for the whole computer (global) |
| `npm uninstall <name>` | Removes a package |
| `npm update <name>` | Updates a package |
| `npm search <name>` | Searches for packages |
| `npm list` | Shows the installed packages |

`node_modules` holds the downloaded code: never edit or upload it. `package-lock.json` stores the exact versions: do upload it, but do not edit it.

nodemon: type `rs` and press Enter to restart by hand. If your code has an error, fix it and save, and nodemon starts again. `node --watch file.js` does a similar job without nodemon.

## Common errors

| Error | Reason and fix |
|---|---|
| `'node' is not recognized` | Install Node.js, then reopen the terminal |
| `Cannot find module './math'` | Wrong name or folder, or a missing `./` |
| `greet is not a function` | `module.exports` is missing, or you imported it the wrong way |
| `document is not defined` | That is browser code; Node.js has no web page |
| `SyntaxError: Unexpected token` | A missing bracket, quote or comma; check the line number |
| `EADDRINUSE` | The port is in use; stop the old server or change the port |
| A setting is `undefined` | Load dotenv first, and check that the file is named `.env`, not `.env.txt` |

## Knowledge check answers

1. Node.js is a runtime environment, not a language and not a framework. It uses the V8 engine.
2. `node -v` shows the version, `node index.js` runs a file, and `npm init -y` creates `package.json`.
3. npm installs and manages packages.
4. Node.js has no browser DOM, but it can read files and create servers, which browser JavaScript cannot.
5. `process.cwd()` returns the folder you started Node.js from. `console.log()` prints to the terminal.
6. `module.exports` shares code from a file, and `require()` brings it in.
7. `./math` is your own file. `os` is built in, so it has no `./`.
8. Do not share `node_modules`: it is very large, and `npm install` rebuilds it.
9. `res.write()` sends a piece of the response, and `res.end()` finishes it.
10. GET reads data, and POST sends or creates data. Routing decides which code answers which URL and method.

## Where the code differs from the notes

- Servers use `PORT` when it is set, and file paths start from `__dirname`, so everything works from any folder.
- Broken JSON gets a 400 answer. In the first POST example of the notes it would crash the server.
- Small slide mistakes are fixed, with a comment at each place: a missing bracket and swapped loop names in Pug, and the deprecated `update()` and `remove()` in MongoDB.
