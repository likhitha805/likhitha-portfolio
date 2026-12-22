const Message = require('../models/Message');
const asyncHandler = require('../utils/asyncHandler');
const { ApiError } = require('../middleware/errorHandler');
const { sendContactNotification } = require('../services/emailService');

// POST /api/contact (Public)
const submitMessage = asyncHandler(async (req, res) => {
  const { fullName, email, subject, message, website } = req.body;

  // Honeypot anti-spam trap: silently reject automated bots filling hidden `website` field
  if (website && String(website).trim().length > 0) {
    throw new ApiError(400, 'Submission rejected by spam protection.');
  }

  const saved = await Message.create({
    fullName,
    email,
    subject,
    message,
    ipAddress: req.ip || req.headers['x-forwarded-for'] || '',
    userAgent: req.headers['user-agent'] || '',
  });

  // Attempt email notification via Nodemailer
  const emailResult = await sendContactNotification({ fullName, email, subject, message });
  if (emailResult.sent) {
    saved.emailSent = true;
    await saved.save();
  }

  res.status(201).json({
    success: true,
    message: emailResult.sent
      ? 'Your message has been saved and an email notification was sent!'
      : 'Your message has been saved successfully. Likhitha will review it in her dashboard shortly.',
    emailNotificationSent: emailResult.sent,
    data: {
      id: saved._id,
      createdAt: saved.createdAt,
    },
  });
});

// GET /api/contact (Protected)
const getMessages = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const filter = status && status !== 'all' ? { status } : {};

  const [messages, unreadCount] = await Promise.all([
    Message.find(filter).sort({ createdAt: -1 }).lean(),
    Message.countDocuments({ status: 'unread' }),
  ]);

  res.json({
    success: true,
    count: messages.length,
    unreadCount,
    data: messages,
  });
});

// PATCH /api/contact/:id (Protected)
const updateMessageStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!['unread', 'read', 'archived'].includes(status)) {
    throw new ApiError(400, 'Invalid message status.');
  }

  const msg = await Message.findByIdAndUpdate(
    req.params.id,
    { $set: { status } },
    { new: true }
  );
  if (!msg) throw new ApiError(404, 'Message not found.');

  res.json({
    success: true,
    message: `Message marked as ${status}.`,
    data: msg,
  });
});

// DELETE /api/contact/:id (Protected)
const deleteMessage = asyncHandler(async (req, res) => {
  const msg = await Message.findByIdAndDelete(req.params.id);
  if (!msg) throw new ApiError(404, 'Message not found.');

  res.json({ success: true, message: 'Message deleted successfully.' });
});

module.exports = { submitMessage, getMessages, updateMessageStatus, deleteMessage };
