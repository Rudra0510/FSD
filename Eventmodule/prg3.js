// Visualize Node.js Event Loop order
console.log('1. Start (synchronous)');

process.nextTick(() => {
  console.log('2. process.nextTick callback');
});

console.log('5. End (synchronous)');