import 'dotenv/config';
import app from './app.js';
import config from './config/index.js';
import connectDB from './database/connection.js';

// Uncaught exceptions
process.on('uncaughtException', err => {
  console.log('UNCAUGHT EXCEPTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  process.exit(1);
});

connectDB();

const server = app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});

process.on('unhandledRejection', err => {
  console.log('UNHANDLED REJECTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});
