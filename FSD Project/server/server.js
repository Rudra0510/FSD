const env = require('./config/env');
const connectDB = require('./config/db');
const app = require('./app');

async function startServer() {
  await connectDB({ exitOnError: true });
  app.listen(env.port, () => {
    console.log(`CampusConnect server running on http://localhost:${env.port}`);
  });
}

startServer();
