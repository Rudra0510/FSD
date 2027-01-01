// Visualize Node.js Event Loop order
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

console.log('End (synchronous)');