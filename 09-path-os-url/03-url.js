// TOPIC: URL - take a web address apart
// RUN: node 09-path-os-url/03-url.js

const url = new URL("https://www.example.com/path?query=param"); // URL is global: no require needed

console.log(url.href); // https://www.example.com/path?query=param  (the whole address)
console.log(url.protocol); // https:
console.log(url.host); // www.example.com
console.log(url.pathname); // /path
console.log(url.search); // ?query=param
console.log(url.searchParams.get("query")); // param  (the value of one query parameter)
console.log(url.toString()); // the whole address as text again
