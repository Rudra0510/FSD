// Visualize Node.js Event Loop order
const fs = require('fs');

console.log('1. Start (synchronous)');

setTimeout(() => {
  console.log('4. setTimeout callback (timers phase)');
}, 0);

setImmediate(() => {
  console.log('5. setImmediate callback (check phase)');
});

process.nextTick(() => {
  console.log('2. process.nextTick callback');
});

Promise.resolve().then(() => {
  console.log('3. Promise.then microtask');
});

// Inside an I/O callback, setImmediate runs before setTimeout(0)
fs.readFile(__filename, () => {
  console.log('6. Inside fs.readFile I/O callback');
  setTimeout(() => console.log('8. setTimeout inside I/O'), 0);
  setImmediate(() => console.log('7. setImmediate inside I/O'));
});

console.log('End (synchronous)');