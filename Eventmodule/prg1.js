// Custom EventEmitter triggering "greet" and "exit"
const EventEmitter = require('events');

class MyEvent extends EventEmitter {}
const events = new MyEvent();

events.on('greet', (name) => {
  console.log(`Hello everyone, my name is ${name}`);
});

events.on('exit', () => {
  console.log('Exiting the program...');
});

events.emit('greet', 'Rudra');
events.emit('exit');