// Visualize Node.js Event Loop order
console.log('1. Start (synchronous)');

process.nextTick(() => {
  console.log('2. process.nextTick callback');
});

Promise.resolve().then(() => {
  console.log('3. Promise.then microtask');
});

console.log('5. End (synchronous)');