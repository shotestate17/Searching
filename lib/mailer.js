// Notificaciones por email. Si no hay SMTP configurado (.env), la notificación
// queda registrada en la app (campana de notificaciones) y se anota el motivo.

import nodemailer from 'nodemailer';

export function smtpConfigurado() {
  return Boolean(process.env.SMTP_HOST);
}

export async function enviarEmail({ para, asunto, cuerpo }) {
  if (!smtpConfigurado()) {
    return { enviado: false, error: 'SMTP no configurado (ver .env.example)' };
  }
  if (!para) {
    return { enviado: false, error: 'Sin email de destino (configúralo en Ajustes)' };
  }
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
    });
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: para,
      subject: asunto,
      text: cuerpo,
    });
    return { enviado: true, error: '' };
  } catch (e) {
    return { enviado: false, error: String(e.message || e) };
  }
}

export async function notificar(db, { asunto, cuerpo }) {
  const ajustes = db.prepare('SELECT email_notificaciones FROM ajustes WHERE id = 1').get();
  const r = await enviarEmail({ para: ajustes?.email_notificaciones, asunto, cuerpo });
  db.prepare(
    'INSERT INTO notificaciones (asunto, cuerpo, email_enviado, error_email) VALUES (?, ?, ?, ?)'
  ).run(asunto, cuerpo, r.enviado ? 1 : 0, r.error);
  return r;
}
