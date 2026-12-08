import 'server-only';
import nodemailer, { type Transporter } from 'nodemailer';

/** True when both SMTP credentials are present. */
export function isMailConfigured(): boolean {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

/**
 * Returns the shared Gmail transporter, or null when SMTP is not configured.
 *
 * A missing configuration is logged loudly on every lead, because the lead is
 * still saved to the database but nobody is emailed: the studio only finds
 * out by opening /admin/leads. Watch the Vercel function logs for this line.
 */
export function getMailer(route: string): Transporter | null {
  if (!isMailConfigured()) {
    console.error(
      `[${route}] WARNING: SMTP_USER / SMTP_PASS are not set. No notification email was sent for this enquiry. The lead was saved (if the database is configured) and is visible in /admin/leads. Set SMTP_USER and SMTP_PASS (a Gmail app password) in the Vercel environment variables.`,
    );
    return null;
  }
  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

/** Escapes text for interpolation into an HTML email body. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
