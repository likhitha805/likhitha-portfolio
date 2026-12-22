const readline = require('readline');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Admin = require('../models/Admin');

const ask = (rl, question) =>
  new Promise((resolve) => rl.question(question, (answer) => resolve(answer.trim())));

const runSetup = async () => {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    await connectDB();

    const existing = await Admin.countDocuments();
    if (existing > 0) {
      console.log('[Setup] An admin account already exists. Aborting to prevent accidental overwrite.');
      return;
    }

    const name = process.env.ADMIN_NAME || (await ask(rl, 'Admin Name (e.g. Likhitha): '));
    const email = process.env.ADMIN_EMAIL || (await ask(rl, 'Admin Email: '));
    const password =
      process.env.ADMIN_PASSWORD ||
      (await ask(rl, 'Admin Password (min 8 chars, upper+lower+number): '));

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Valid name and email are required.');
    }

    if (
      !password ||
      password.length < 8 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[0-9]/.test(password)
    ) {
      throw new Error(
        'Password must be at least 8 characters and include uppercase, lowercase, and a number.'
      );
    }

    const passwordHash = await Admin.hashPassword(password);
    await Admin.create({ name, email: email.toLowerCase(), passwordHash });

    console.log(`\n[Setup] Admin account created successfully for ${email.toLowerCase()}!`);
    console.log('[Setup] You can now sign in at /admin/login.');
  } catch (err) {
    console.error('[Setup] Error:', err.message);
    process.exitCode = 1;
  } finally {
    rl.close();
    await mongoose.disconnect();
  }
};

runSetup();
