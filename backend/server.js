const app = require('./src/app');
const connectDB = require('./src/config/db');
const env = require('./src/config/env');

const startServer = async () => {
  try {
    await connectDB();
    app.listen(env.port, () => {
      console.log(`[Server] Running in ${env.nodeEnv} mode on http://localhost:${env.port}`);
      console.log(`[Server] API base URL: http://localhost:${env.port}/api`);
      console.log(`[Server] Health check: http://localhost:${env.port}/api/health`);
    });
  } catch (err) {
    console.error('[Server] Startup aborted:', err.message);
    process.exit(1);
  }
};

startServer();
