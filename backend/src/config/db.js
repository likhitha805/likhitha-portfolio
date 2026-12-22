const dns = require('dns');
const mongoose = require('mongoose');
const env = require('./env');

const connectDB = async () => {
  mongoose.set('strictQuery', true);
  const options = { serverSelectionTimeoutMS: 8000 };

  try {
    const conn = await mongoose.connect(env.mongodbUri, options);
    console.log(`[MongoDB] Connected: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (err) {
    // Some Windows/ISP DNS resolvers refuse MongoDB Atlas SRV lookups (querySrv ECONNREFUSED).
    // Retry once using public DNS resolvers when using a mongodb+srv:// URI.
    if (
      env.mongodbUri.startsWith('mongodb+srv://') &&
      /querySrv\s+ECONNREFUSED/i.test(err.message)
    ) {
      console.warn('[MongoDB] Local DNS refused SRV lookup; retrying via public DNS (8.8.8.8, 1.1.1.1)...');
      try {
        dns.setServers(['8.8.8.8', '1.1.1.1']);
        const conn = await mongoose.connect(env.mongodbUri, options);
        console.log(`[MongoDB] Connected: ${conn.connection.host}/${conn.connection.name}`);
        return conn;
      } catch (retryErr) {
        console.error(`[MongoDB] Connection failed: ${retryErr.message}`);
        throw retryErr;
      }
    }

    console.error(`[MongoDB] Connection failed: ${err.message}`);
    throw err;
  }
};

module.exports = connectDB;
