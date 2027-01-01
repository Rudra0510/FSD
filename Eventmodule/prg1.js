// Custom EventEmitter triggering "greet" and "exit"
const EventEmitter = require('events');

class MyEvent extends EventEmitter {}
const events = new MyEvent();

events.once('start', () => {
  console.log('Event emitter initialized.');
});

events.on('greet', (name) => {
  console.log(`Hello everyone, my name is ${name}`);
});

events.on('exit', (reason = 'Normal exit') => {
  console.log(`Exiting the program: ${reason}`);
});

events.emit('start');
events.emit('start');
events.emit('greet', 'Rudra');
events.emit('exit', 'Done');