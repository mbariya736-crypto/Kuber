import { WorkerMailer } from 'worker-mailer';
import {
  DEFAULT_RECEIVER,
  buildContactEmails,
  validateAndNormalizeContact
} from '../../shared/contactEmail.js';

function jsonResponse(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...extraHeaders
    }
  });
}

async function sendViaResend({ apiKey, fromEmail, receiverEmail, data, emails }) {
  const sendResendMail = async (payload) => {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const errorText = await res.text().catch(() => '');
      throw new Error(`Resend API error (${res.status}): ${errorText}`);
    }
  };

  await sendResendMail({
    from: fromEmail,
    to: [receiverEmail],
    reply_to: data.email,
    subject: emails.ownerEmail.subject,
    text: emails.ownerEmail.text,
    html: emails.ownerEmail.html
  });

  try {
    await sendResendMail({
      from: fromEmail,
      to: [data.email],
      reply_to: receiverEmail,
      subject: emails.clientEmail.subject,
      text: emails.clientEmail.text,
      html: emails.clientEmail.html
    });
  } catch (clientErr) {
    console.warn('Client auto-reply via Resend failed:', clientErr?.message || clientErr);
  }
}

async function sendViaSmtp({ smtpHost, smtpPort, smtpUser, smtpPass, receiverEmail, data, emails }) {
  const isImplicitTls = smtpPort === 465;
  const mailer = await WorkerMailer.connect({
    host: smtpHost,
    port: smtpPort,
    secure: isImplicitTls,
    startTls: !isImplicitTls,
    authType: ['plain', 'login'],
    credentials: {
      username: smtpUser,
      password: smtpPass
    }
  });

  try {
    await mailer.send({
      from: { name: 'Kuber AIS Website', email: smtpUser },
      to: { name: 'Kuber AIS Technologies', email: receiverEmail },
      reply: { name: data.fullName, email: data.email },
      subject: emails.ownerEmail.subject,
      text: emails.ownerEmail.text,
      html: emails.ownerEmail.html
    });

    try {
      await mailer.send({
        from: { name: 'Kuber AIS Technologies', email: smtpUser },
        to: { name: data.fullName, email: data.email },
        reply: { name: 'Kuber AIS Technologies', email: receiverEmail },
        subject: emails.clientEmail.subject,
        text: emails.clientEmail.text,
        html: emails.clientEmail.html
      });
    } catch (clientErr) {
      console.warn('Client auto-reply via SMTP failed:', clientErr?.message || clientErr);
    }
  } finally {
    await mailer.close().catch(() => {});
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      Allow: 'POST, OPTIONS',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Accept'
    }
  });
}

export async function onRequestPost(context) {
  const { request, env = {} } = context;

  let rawBody;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse(
      { success: false, message: 'Invalid JSON request payload.' },
      400
    );
  }

  const validation = validateAndNormalizeContact(rawBody);
  if (!validation.ok) {
    return jsonResponse({ success: false, message: validation.message }, 400);
  }

  const data = validation.data;
  const smtpUser = String(env.SMTP_USER || DEFAULT_RECEIVER).trim();
  const smtpPass = String(env.SMTP_PASS || '').replace(/\s+/g, '');
  const smtpHost = String(env.SMTP_HOST || 'smtp.gmail.com').trim();
  const smtpPort = Number(env.SMTP_PORT || 465);
  const resendApiKey = String(env.RESEND_API_KEY || '').trim();
  const resendFromEmail = String(
    env.RESEND_FROM_EMAIL || 'Kuber AIS Technologies <onboarding@resend.dev>'
  ).trim();
  const receiverEmail = String(
    env.CONTACT_RECEIVER_EMAIL || env.SMTP_USER || DEFAULT_RECEIVER
  ).trim();

  const useResend =
    Boolean(resendApiKey) &&
    (String(env.EMAIL_PROVIDER || '').toLowerCase() === 'resend' || !smtpPass);

  if (!useResend && (!smtpUser || !smtpPass)) {
    return jsonResponse(
      {
        success: false,
        message:
          'Email server is not configured yet. Please add SMTP_USER and SMTP_PASS in Cloudflare Pages Environment Variables.'
      },
      503
    );
  }

  const emails = buildContactEmails(data, receiverEmail);

  try {
    if (useResend) {
      await sendViaResend({
        apiKey: resendApiKey,
        fromEmail: resendFromEmail,
        receiverEmail,
        data,
        emails
      });
    } else {
      await sendViaSmtp({
        smtpHost,
        smtpPort,
        smtpUser,
        smtpPass,
        receiverEmail,
        data,
        emails
      });
    }

    return jsonResponse({
      success: true,
      message: 'Inquiry sent successfully.'
    });
  } catch (error) {
    console.error('Cloudflare Pages contact delivery error:', error);
    return jsonResponse(
      {
        success: false,
        message:
          'Failed to send inquiry email. Please check your SMTP settings in Cloudflare Pages or contact us directly.'
      },
      500
    );
  }
}

export async function onRequest(context) {
  const { request } = context;

  if (request.method === 'OPTIONS') {
    return onRequestOptions();
  }
  if (request.method === 'POST') {
    return onRequestPost(context);
  }

  return jsonResponse(
    { success: false, message: 'Method not allowed' },
    405,
    { Allow: 'POST, OPTIONS' }
  );
}
