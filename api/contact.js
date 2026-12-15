import nodemailer from 'nodemailer';
import {
  DEFAULT_RECEIVER,
  buildContactEmails,
  validateAndNormalizeContact
} from '../shared/contactEmail.js';

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return req.body;
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const validation = validateAndNormalizeContact(parseBody(req));
  if (!validation.ok) {
    return res.status(400).json({ success: false, message: validation.message });
  }

  const data = validation.data;
  const smtpUser = String(process.env.SMTP_USER || DEFAULT_RECEIVER).trim();
  const smtpPass = String(process.env.SMTP_PASS || '').replace(/\s+/g, '');
  const smtpHost = String(process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const receiverEmail = String(
    process.env.CONTACT_RECEIVER_EMAIL || smtpUser || DEFAULT_RECEIVER
  ).trim();

  if (!smtpUser || !smtpPass) {
    return res.status(503).json({
      success: false,
      message: 'Email server is not configured yet. Please add SMTP_USER and SMTP_PASS in Environment Variables.'
    });
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass
    }
  });

  const { ownerEmail, clientEmail } = buildContactEmails(data, receiverEmail);

  try {
    await transporter.sendMail({
      from: `"Kuber AIS Website" <${smtpUser}>`,
      to: receiverEmail,
      replyTo: `"${data.fullName.replace(/"/g, '')}" <${data.email}>`,
      subject: ownerEmail.subject,
      text: ownerEmail.text,
      html: ownerEmail.html
    });
  } catch (error) {
    console.error('SMTP owner mail error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to send inquiry email via SMTP. Please verify SMTP settings or email us directly.'
    });
  }

  try {
    await transporter.sendMail({
      from: `"Kuber AIS Technologies" <${smtpUser}>`,
      to: data.email,
      replyTo: receiverEmail,
      subject: clientEmail.subject,
      text: clientEmail.text,
      html: clientEmail.html
    });
  } catch (clientError) {
    console.warn('Client auto-reply failed:', clientError?.message || clientError);
  }

  return res.status(200).json({
    success: true,
    message: 'Inquiry sent successfully.'
  });
}
