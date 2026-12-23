const readline = require('readline');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Admin = require('../models/Admin');

const askVisible = (rl, question) =>
  new Promise((resolve) => rl.question(question, (answer) => resolve(answer.trim())));

/**
 * Prompt for a secret value with terminal echo suppressed so passwords never appear
 * on screen, in logs, or in shell history. Works on Windows PowerShell, cmd, and Unix TTYs.
 */
const askHidden = (promptText) =>
  new Promise((resolve, reject) => {
    const stdin = process.stdin;
    const stdout = process.stdout;

    if (!stdin.isTTY) {
      return reject(
        new Error('Hidden password prompt requires an interactive terminal (TTY).')
      );
    }

    stdout.write(promptText);
    const chars = [];
    const wasRaw = stdin.isRaw;

    const cleanup = () => {
      stdin.removeListener('data', onData);
      if (stdin.isTTY) stdin.setRawMode(Boolean(wasRaw));
      stdin.pause();
    };

    const onData = (chunk) => {
      const str = chunk.toString('utf8');
      for (const ch of str) {
        if (ch === '\r' || ch === '\n') {
          stdout.write('\n');
          cleanup();
          resolve(chars.join(''));
          return;
        }
        if (ch === '\u0003') {
          // Ctrl+C
          stdout.write('\n');
          cleanup();
          reject(new Error('Password reset cancelled by user.'));
          return;
        }
        if (ch === '\u007f' || ch === '\b') {
          if (chars.length > 0) {
            chars.pop();
            stdout.write('\b \b');
          }
          continue;
        }
        // Ignore non-printable control characters
        if (ch.charCodeAt(0) >= 32) {
          chars.push(ch);
          stdout.write('*');
        }
      }
    };

    stdin.resume();
    stdin.setRawMode(true);
    stdin.setEncoding('utf8');
    stdin.on('data', onData);
  });

const validatePasswordStrength = (password) => {
  if (!password || password.length < 8) {
    return 'Password must be at least 8 characters long.';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must include at least one uppercase letter.';
  }
  if (!/[a-z]/.test(password)) {
    return 'Password must include at least one lowercase letter.';
  }
  if (!/[0-9]/.test(password)) {
    return 'Password must include at least one number.';
  }
  return null;
};

const runReset = async () => {
  let rl = null;

  try {
    await connectDB();

    const admins = await Admin.find()
      .select('_id name email role lastLoginAt createdAt')
      .sort({ createdAt: 1 })
      .lean();

    if (admins.length === 0) {
      throw new Error(
        'No existing admin account found in this database. Aborting (use "npm run setup:admin" for initial setup).'
      );
    }

    console.log(`\nFound ${admins.length} existing admin account(s) in database "${mongoose.connection.name}":`);
    admins.forEach((a, idx) => {
      console.log(`  [${idx + 1}] ${a.name} <${a.email}> (role: ${a.role})`);
    });

    rl = readline.createInterface({ input: process.stdin, output: process.stdout });

    let emailInput = await askVisible(
      rl,
      `\nEnter the exact admin email to reset [${admins[0].email}]: `
    );
    if (!emailInput) {
      emailInput = admins[0].email;
    }

    const targetEmail = emailInput.toLowerCase().trim();
    const targetAdmin = await Admin.findOne({ email: targetEmail }).select('_id name email');

    if (!targetAdmin) {
      throw new Error(
        `No admin account matches "${targetEmail}". Aborting without modifying any records or creating new accounts.`
      );
    }

    // Close readline before switching stdin to raw mode for masked password input
    rl.close();
    rl = null;

    console.log(`\nResetting password for: ${targetAdmin.name} <${targetAdmin.email}>`);
    console.log('Requirements: minimum 8 characters, with uppercase, lowercase, and a number.');

    const newPassword = await askHidden('New Password: ');
    const strengthError = validatePasswordStrength(newPassword);
    if (strengthError) {
      throw new Error(strengthError);
    }

    const confirmPassword = await askHidden('Confirm New Password: ');
    if (newPassword !== confirmPassword) {
      throw new Error('Passwords do not match. Aborting without changes.');
    }

    rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    const confirmation = await askVisible(
      rl,
      `\nConfirm password update for <${targetAdmin.email}>? Type "yes" to proceed: `
    );
    rl.close();
    rl = null;

    if (confirmation.toLowerCase() !== 'yes') {
      console.log('\n[Reset] Cancelled. No changes were made.');
      return;
    }

    // Reuse the existing Admin model's bcryptjs hashing method (12 salt rounds)
    const passwordHash = await Admin.hashPassword(newPassword);

    // Update ONLY the passwordHash field on the single matched admin document
    const updateResult = await Admin.updateOne(
      { _id: targetAdmin._id },
      { $set: { passwordHash } }
    );

    if (updateResult.matchedCount !== 1) {
      throw new Error('Unexpected error: target admin document was not matched during update.');
    }

    // Sanity check using the exact same comparison method used by POST /api/auth/login
    const refreshed = await Admin.findById(targetAdmin._id).select('+passwordHash');
    const verified = refreshed ? await refreshed.comparePassword(newPassword) : false;

    if (!verified) {
      throw new Error('Password hash verification check failed after update.');
    }

    console.log(`\n[Reset] Password updated and verified successfully for <${targetAdmin.email}>.`);
    console.log('[Reset] No other collections, accounts, or profile fields were modified.');
    console.log('[Reset] You can now sign in at http://localhost:5173/admin/login');
  } catch (err) {
    console.error(`\n[Reset] Error: ${err.message}`);
    process.exitCode = 1;
  } finally {
    if (rl) rl.close();
    await mongoose.disconnect().catch(() => {});
  }
};

runReset();
