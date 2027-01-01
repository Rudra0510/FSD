// Simulate DOM-like event handling in Node.js using events
const EventEmitter = require('events');

const emitter = new EventEmitter();

emitter.on('click', (name) => {
  console.log(`Click event triggered by ${name}`);
});

emitter.on('mouseover', (element = 'button') => {
  console.log(`Mouseover event triggered on ${element}`);
});

emitter.on('input', (value) => {
  console.log(`Input event value: ${value}`);
});

emitter.emit('click', 'Rudra');
emitter.emit('mouseover', 'Submit Button');
emitter.emit('input', 'Hello Node.js');