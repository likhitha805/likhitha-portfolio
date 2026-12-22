const nodemailer = require('nodemailer');
const env = require('../config/env');
const { escapeHtml } = require('../utils/sanitize');

const isSmtpConfigured = () =>
  Boolean(env.smtp.host && env.smtp.user && env.smtp.pass && env.smtp.receiverEmail);

const createTransporter = () => {
  if (!isSmtpConfigured()) return null;

  return nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.secure,
    auth: {
      user: env.smtp.user,
      pass: env.smtp.pass,
    },
  });
};

const sendContactNotification = async ({ fullName, email, subject, message }) => {
  const transporter = createTransporter();
  if (!transporter) {
    return { sent: false, reason: 'SMTP is not configured on the server.' };
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #070b1a; color: #e2e8f0; border: 1px solid #1e293b; border-radius: 12px; padding: 24px;">
      <h2 style="margin: 0 0 12px; color: #22d3ee;">New Portfolio Contact Message</h2>
      <p style="margin: 4px 0; color: #cbd5e1;"><strong>From:</strong> ${escapeHtml(fullName)} (${escapeHtml(email)})</p>
      <p style="margin: 4px 0 16px; color: #cbd5e1;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <div style="background: #0f172a; border: 1px solid #334155; border-radius: 8px; padding: 16px; white-space: pre-wrap; color: #f8fafc; line-height: 1.6;">
        ${escapeHtml(message)}
      </div>
      <p style="margin: 16px 0 0; font-size: 12px; color: #64748b;">Sent from Likhitha's Portfolio Contact Form</p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"${env.smtp.fromName}" <${env.smtp.user}>`,
      to: env.smtp.receiverEmail,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${fullName} <${email}>\nSubject: ${subject}\n\n${message}`,
      html,
    });
    return { sent: true };
  } catch (err) {
    console.error('[EmailService] Failed to send notification:', err.message);
    return { sent: false, reason: err.message };
  }
};

module.exports = { sendContactNotification, isSmtpConfigured };
