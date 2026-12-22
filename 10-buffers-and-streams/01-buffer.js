// TOPIC: Buffer - raw bytes held in memory
// Computers store everything as numbers in binary (1s and 0s). One 1 or 0 is a bit; 8 bits are a byte.
// A buffer is the "waiting area" for data, like a bus station where passengers wait until the bus leaves.
// RUN: node 10-buffers-and-streams/01-buffer.js

console.log((12).toString(2)); // 1100: the number 12 written in binary (base 2)

const buf = Buffer.from("Hi"); // turn text into bytes; Buffer is global, no require needed
console.log(buf); // <Buffer 48 69>: 48 is H and 69 is i, written in hexadecimal
console.log(buf.toString()); // Hi: the bytes turned back into text
console.log(buf.length); // 2: the number of bytes
console.log(buf[0]); // 72: the first byte as a normal number (hexadecimal 48 = 72)

const empty = Buffer.alloc(5); // a new buffer with 5 bytes, all zero
empty.write("Node"); // put text into it; it fills 4 of the 5 bytes
console.log(empty); // <Buffer 4e 6f 64 65 00>
console.log(Buffer.concat([buf, Buffer.from("!")]).toString()); // Hi!: joins several buffers

const node = Buffer.from("Node"); // practice question: print Buffer.from("Node")
console.log(node); // <Buffer 4e 6f 64 65>
console.log(node.toString()); // Node: changed back into text
