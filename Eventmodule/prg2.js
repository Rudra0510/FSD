// Simulate DOM-like event handling in Node.js using events
const EventEmitter = require('events');

const emitter = new EventEmitter();

emitter.on('click', (name) => {
  console.log(`Click event triggered by ${name}`);
});

emitter.on('mouseover', (element = 'button') => {
  console.log(`Mouseover event triggered on ${element}`);
});

emitter.on('mouseleave', (element = 'button') => {
  console.log(`Mouseleave event triggered on ${element}`);
});

emitter.on('input', (value) => {
  console.log(`Input event value: ${value}`);
});

emitter.on('submit', (formName) => {
  console.log(`Form submitted: ${formName}`);
});

emitter.emit('click', 'Rudra');
emitter.emit('mouseover', 'Submit Button');
emitter.emit('input', 'Hello Node.js');
emitter.emit('mouseleave', 'Submit Button');
emitter.emit('submit', 'Registration Form');