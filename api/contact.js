const nodemailer = require('nodemailer');

// Best-effort throttle per warm function instance.
const attempts = new Map();
module.exports = async function contact(req, res) {
  const fail = status => res.status(status).json({ sent: false });
  if (req.method !== 'POST') return fail(405);
  if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) return fail(415);
  if (req.headers['sec-fetch-site'] === 'cross-site') return fail(403);
  const { user_name, user_email, message } = req.body || {};
  if (![user_name, user_email, message].every(v => typeof v === 'string' && v.trim()) ||
      user_name.length > 100 || user_email.length > 254 || message.length > 5000 ||
      /[\r\n]/.test(user_name) || !/^[\w.+-]+@[a-z\d.-]+\.[a-z]{2,}$/i.test(user_email)) return fail(400);
  const user = 'abdulrahimsakr01@gmail.com';
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  if (!pass) return fail(503);
  const ip = req.headers['x-vercel-forwarded-for'] || req.socket.remoteAddress;
  const now = Date.now();
  for (const [key, entry] of attempts) if (entry.until <= now) attempts.delete(key);
  const entry = attempts.get(ip) || { count: 0, until: now + 60000 };
  if (++entry.count > 3) return fail(429);
  attempts.set(ip, entry);
  try {
    const mail = nodemailer.createTransport({
      host: 'smtp.gmail.com', port: 587, requireTLS: true, auth: { user, pass },
      connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000,
    });
    const result = await mail.sendMail({
      from: user, to: user, replyTo: user_email,
      subject: 'Portfolio contact',
      text: [user_name, user_email, '', message].join('\n'),
    });
    if (!result.accepted.length) return fail(502);
    return res.status(200).json({ sent: true });
  } catch (error) {
    console.error('Contact delivery failed', error.code);
    return fail(502);
  }
};
