import nodemailer from 'nodemailer';

const DEFAULT_RECEIVER = 'kuberaistechnologies@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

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

  const body = parseBody(req);
  const firstName = String(body.firstName || '').trim();
  const lastName = String(body.lastName || '').trim();
  const phone = String(body.phone || '').trim();
  const country = String(body.country || '').trim() || 'Not specified';
  const email = String(body.email || '').trim();
  const service = String(body.service || '').trim();
  const message = String(body.message || '').trim();

  const phoneDigits = phone.replace(/\D/g, '');
  if (!firstName || !lastName || phoneDigits.length < 7 || !EMAIL_REGEX.test(email) || !service || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please fill in all required fields with valid details.'
    });
  }

  const smtpUser = String(process.env.SMTP_USER || DEFAULT_RECEIVER).trim();
  const smtpPass = String(process.env.SMTP_PASS || '').replace(/\s+/g, '');
  const smtpHost = String(process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const receiverEmail = String(process.env.CONTACT_RECEIVER_EMAIL || smtpUser || DEFAULT_RECEIVER).trim();

  if (!smtpUser || !smtpPass) {
    return res.status(503).json({
      success: false,
      message: 'Email server is not configured yet. Please add SMTP_USER and SMTP_PASS in Vercel Environment Variables.'
    });
  }

  const fullName = `${firstName} ${lastName}`;
  const safeName = escapeHtml(fullName);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeCountry = escapeHtml(country);
  const safeService = escapeHtml(service);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass
    }
  });

  const ownerMail = {
    from: `"Kuber AIS Website" <${smtpUser}>`,
    to: receiverEmail,
    replyTo: `"${fullName.replace(/"/g, '')}" <${email}>`,
    subject: `New Inquiry: ${service} - ${fullName}`,
    text: [
      'New Website Inquiry - Kuber AIS Technologies',
      '-------------------------------------------',
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Country: ${country}`,
      `Service: ${service}`,
      '',
      'Message:',
      message
    ].join('\n'),
    html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; color: #082B59; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #082B59 0%, #0866E8 100%); padding: 22px 26px; color: #ffffff;">
          <h2 style="margin: 0; font-size: 20px; font-weight: 700;">New Website Inquiry</h2>
          <p style="margin: 6px 0 0; font-size: 13px; color: #dbeafe;">Kuber AIS Technologies • Contact Form</p>
        </div>
        <div style="padding: 24px 26px; background: #ffffff;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; color: #64748b; width: 130px; font-weight: 600;">Name</td><td style="padding: 8px 0; font-weight: 600;">${safeName}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b; font-weight: 600;">Email</td><td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #0866E8;">${safeEmail}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #64748b; font-weight: 600;">Phone</td><td style="padding: 8px 0;">${safePhone}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b; font-weight: 600;">Country</td><td style="padding: 8px 0;">${safeCountry}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b; font-weight: 600;">Service</td><td style="padding: 8px 0;"><span style="background: #eff6ff; color: #0866E8; padding: 3px 10px; border-radius: 999px; font-weight: 600; font-size: 13px;">${safeService}</span></td></tr>
          </table>
          <div style="margin-top: 18px; padding: 14px 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px;">
            <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; font-weight: 700; margin-bottom: 6px;">Message</div>
            <div style="font-size: 14px; line-height: 1.6; color: #1e293b;">${safeMessage}</div>
          </div>
          <p style="margin: 18px 0 0; font-size: 12px; color: #64748b;">Tip: Click <strong>Reply</strong> to respond directly to ${safeName} (${safeEmail}).</p>
        </div>
      </div>
    `
  };

  const clientAutoReply = {
    from: `"Kuber AIS Technologies" <${smtpUser}>`,
    to: email,
    replyTo: receiverEmail,
    subject: 'Thank You for Contacting Kuber AIS Technologies',
    text: [
      `Hello ${fullName},`,
      '',
      `Thank you for reaching out to Kuber AIS Technologies regarding "${service}".`,
      'We have received your inquiry and our team will get back to you within 24 hours.',
      '',
      'Your Submitted Message:',
      message,
      '',
      'Need immediate assistance?',
      `Call / WhatsApp: +91 7490923790`,
      `Email: ${receiverEmail}`,
      '',
      'Best regards,',
      'Kuber AIS Technologies'
    ].join('\n'),
    html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; color: #082B59; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #082B59 0%, #0866E8 100%); padding: 22px 26px; color: #ffffff;">
          <h2 style="margin: 0; font-size: 20px; font-weight: 700;">We Received Your Inquiry</h2>
          <p style="margin: 6px 0 0; font-size: 13px; color: #dbeafe;">Kuber AIS Technologies</p>
        </div>
        <div style="padding: 24px 26px; background: #ffffff; font-size: 14px; line-height: 1.65; color: #334155;">
          <p style="margin-top: 0;">Hello <strong>${safeName}</strong>,</p>
          <p>Thank you for contacting <strong>Kuber AIS Technologies</strong> regarding <strong>${safeService}</strong>. We have received your inquiry and our team will reply shortly.</p>
          <div style="margin: 18px 0; padding: 14px 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px;">
            <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; font-weight: 700; margin-bottom: 6px;">Your Inquiry Summary</div>
            <div style="font-size: 13px; color: #1e293b;">${safeMessage}</div>
          </div>
          <p style="margin-bottom: 4px;">For urgent queries, reach us directly:</p>
          <p style="margin: 0; font-size: 13px;">
            <strong>Phone / WhatsApp:</strong> +91 7490923790<br />
            <strong>Email:</strong> <a href="mailto:${escapeHtml(receiverEmail)}" style="color: #0866E8;">${escapeHtml(receiverEmail)}</a>
          </p>
          <p style="margin-top: 20px; margin-bottom: 0; font-weight: 600; color: #082B59;">Best regards,<br />Kuber AIS Technologies</p>
        </div>
      </div>
    `
  };

  try {
    await transporter.sendMail(ownerMail);
  } catch (error) {
    console.error('SMTP owner mail error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to send inquiry email via SMTP. Please verify SMTP settings or email us directly.'
    });
  }

  // Send confirmation email to the client (non-blocking for inquiry acceptance)
  try {
    await transporter.sendMail(clientAutoReply);
  } catch (clientError) {
    console.warn('Client auto-reply failed:', clientError?.message || clientError);
  }

  return res.status(200).json({
    success: true,
    message: 'Inquiry sent successfully.'
  });
}
