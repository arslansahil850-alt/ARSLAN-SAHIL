import { Resend } from "resend";
import { getContactEnv, validateEmailEnv } from "@/lib/config/env";
import { escapeHtml } from "@/lib/security/validation";

let cachedClient = null;
let cachedApiKey = null;

function getResendClient(apiKey) {
  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedClient = new Resend(apiKey);
    cachedApiKey = apiKey;
  }
  return cachedClient;
}

function formatMessageHtml(message) {
  return escapeHtml(message).replace(/\n/g, "<br />");
}

function buildNotificationEmail({ name, email, topic, subject, message, submittedAt }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeTopic = escapeHtml(topic);
  const safeSubject = escapeHtml(subject);
  const safeMessage = formatMessageHtml(message);
  const safeTimestamp = escapeHtml(submittedAt);

  const html = `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#0b0b14;color:#e5e7eb;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#131324;border:1px solid #26263f;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="padding:24px 28px;border-bottom:1px solid #26263f;">
          <p style="margin:0 0 6px;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:#22d3ee;font-weight:700;">
            Portfolio Contact Notification
          </p>
          <h1 style="margin:0;font-size:20px;line-height:1.4;color:#ffffff;">
            ${safeSubject}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;font-size:14px;line-height:1.6;">
            <tr>
              <td style="padding:4px 0;color:#9ca3af;width:110px;">From</td>
              <td style="padding:4px 0;color:#ffffff;font-weight:600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:4px 0;color:#9ca3af;">Email</td>
              <td style="padding:4px 0;color:#22d3ee;">${safeEmail}</td>
            </tr>
            <tr>
              <td style="padding:4px 0;color:#9ca3af;">Topic</td>
              <td style="padding:4px 0;color:#ffffff;">${safeTopic}</td>
            </tr>
            <tr>
              <td style="padding:4px 0;color:#9ca3af;">Submitted</td>
              <td style="padding:4px 0;color:#d1d5db;">${safeTimestamp}</td>
            </tr>
          </table>
          <div style="padding:16px 18px;background-color:#0b0b14;border:1px solid #26263f;border-radius:8px;">
            <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.8px;text-transform:uppercase;color:#9ca3af;">
              Message
            </p>
            <p style="margin:0;font-size:14px;line-height:1.7;color:#f3f4f6;">
              ${safeMessage}
            </p>
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`.trim();

  const text = [
    "New Portfolio Contact Message",
    `Subject: ${subject}`,
    `Topic: ${topic}`,
    `From: ${name} <${email}>`,
    `Submitted: ${submittedAt}`,
    "",
    "Message:",
    message,
  ].join("\n");

  return {
    subject: `[Portfolio Contact] [${topic}] ${subject}`,
    html,
    text,
  };
}

function buildConfirmationEmail({ name, topic, subject, message }) {
  const safeName = escapeHtml(name);
  const safeTopic = escapeHtml(topic);
  const safeSubject = escapeHtml(subject);
  const safeMessage = formatMessageHtml(message);

  const html = `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#0b0b14;color:#e5e7eb;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#131324;border:1px solid #26263f;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="padding:24px 28px;border-bottom:1px solid #26263f;">
          <p style="margin:0 0 6px;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:#22d3ee;font-weight:700;">
            ARSLAN SAHIL // AS DEVELOPERS
          </p>
          <h1 style="margin:0;font-size:20px;line-height:1.4;color:#ffffff;">
            Thank you for reaching out
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;font-size:14px;line-height:1.7;color:#d1d5db;">
          <p style="margin:0 0 14px;">Hi ${safeName},</p>
          <p style="margin:0 0 18px;">
            I have received your message regarding <strong style="color:#ffffff;">${safeTopic}</strong> and will get back to you as soon as possible.
          </p>
          <div style="padding:16px 18px;background-color:#0b0b14;border:1px solid #26263f;border-radius:8px;margin-bottom:18px;">
            <p style="margin:0 0 6px;font-size:12px;letter-spacing:0.8px;text-transform:uppercase;color:#9ca3af;">
              Copy of Your Inquiry — ${safeSubject}
            </p>
            <p style="margin:0;color:#f3f4f6;">
              ${safeMessage}
            </p>
          </div>
          <p style="margin:0;color:#9ca3af;">
            Best regards,<br />
            <strong style="color:#ffffff;">ARSLAN SAHIL</strong>
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`.trim();

  const text = [
    `Hi ${name},`,
    "",
    `Thank you for reaching out regarding "${topic}". I have received your message and will respond as soon as possible.`,
    "",
    `Subject: ${subject}`,
    "Your message:",
    message,
    "",
    "Best regards,",
    "ARSLAN SAHIL",
  ].join("\n");

  return {
    subject: `Thank you for contacting ARSLAN SAHIL — ${subject}`,
    html,
    text,
  };
}

export async function sendContactEmails(submission, env = getContactEnv()) {
  const configStatus = validateEmailEnv(env);
  if (!configStatus.valid) {
    console.error("Contact email configuration incomplete:", configStatus.missing.join(", "));
    return {
      ok: false,
      configured: false,
      errorCode: "EMAIL_NOT_CONFIGURED",
    };
  }

  const resend = getResendClient(env.resendApiKey);
  const submittedAt = new Date().toISOString();

  const notification = buildNotificationEmail({
    ...submission,
    submittedAt,
  });

  let notificationResult;
  try {
    notificationResult = await resend.emails.send({
      from: env.contactFromEmail,
      to: [env.contactToEmail],
      replyTo: submission.email,
      subject: notification.subject,
      html: notification.html,
      text: notification.text,
      tags: [{ name: "category", value: "contact-notification" }],
    });
  } catch (error) {
    console.error("Resend notification request threw:", error?.message || "Unknown error");
    return {
      ok: false,
      configured: true,
      errorCode: "NOTIFICATION_FAILED",
    };
  }

  if (notificationResult?.error) {
    console.error(
      "Resend notification error:",
      notificationResult.error.name,
      notificationResult.error.statusCode
    );
    return {
      ok: false,
      configured: true,
      errorCode: "NOTIFICATION_FAILED",
    };
  }

  let confirmationSent = false;
  let confirmationId = null;

  if (env.sendConfirmation) {
    const confirmation = buildConfirmationEmail(submission);
    try {
      const confirmationResult = await resend.emails.send({
        from: env.contactFromEmail,
        to: [submission.email],
        replyTo: env.contactToEmail,
        subject: confirmation.subject,
        html: confirmation.html,
        text: confirmation.text,
        tags: [{ name: "category", value: "contact-confirmation" }],
      });

      if (confirmationResult?.error) {
        console.warn(
          "Resend confirmation skipped or rejected:",
          confirmationResult.error.name,
          confirmationResult.error.statusCode
        );
      } else {
        confirmationSent = true;
        confirmationId = confirmationResult?.data?.id || null;
      }
    } catch (error) {
      console.warn("Resend confirmation request threw:", error?.message || "Unknown error");
    }
  }

  return {
    ok: true,
    configured: true,
    notificationId: notificationResult?.data?.id || null,
    confirmationId,
    confirmationSent,
  };
}
