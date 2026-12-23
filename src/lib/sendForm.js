"use server";

import nodemailer from "nodemailer";

// Every form the site can send. Fields not listed here are ignored.
const forms = {
  help: {
    subject: "Help request",
    fields: { booking: "Booking number", email: "Email", message: "Message" },
    optional: ["booking"],
  },
  contact: {
    subject: "Contact message",
    fields: { name: "Name", email: "Email", phone: "Phone", subject: "Subject", message: "Message" },
  },
  package: {
    subject: "Travel package request",
    fields: { package: "Package", name: "Name", email: "Email", phone: "Phone", travelDate: "Travel date" },
  },
};

const emailPattern = /^[^\s@<>(),;:"[\]\\]+@[^\s@<>(),;:"[\]\\]+\.[^\s@<>(),;:"[\]\\]+$/;

/**
 * Emails a form to the support inbox. Settings are in .env.example.
 * Returns "sent", "off" (email is not set up), "invalid" or "failed".
 * "sent" means our mail provider accepted the email.
 */
export async function sendForm(form, data) {
  const config = Object.hasOwn(forms, form) ? forms[form] : null;
  if (!config || !(data instanceof FormData)) return "invalid";

  // People never see this field, so only a bot fills it in
  if (data.get("website")) return "invalid";

  const values = {};
  for (const name of Object.keys(config.fields)) {
    const value = String(data.get(name) ?? "").trim();
    const limit = name === "message" ? 5000 : 200;
    if (value.length > limit || (!value && !config.optional?.includes(name))) return "invalid";
    values[name] = value;
  }
  if (!emailPattern.test(values.email)) return "invalid";

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, FORMS_FROM, FORMS_TO } = process.env;
  const from = FORMS_FROM || SMTP_USER;
  if (!SMTP_HOST || !from || !FORMS_TO) return "off";

  const port = Number(SMTP_PORT) || 587;
  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      // Never send the password over an unencrypted connection
      requireTLS: Boolean(SMTP_USER),
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASSWORD } : undefined,
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });
    await transport.sendMail({
      from: { name: "Ghummakkad website", address: from },
      to: FORMS_TO,
      replyTo: values.email,
      subject: config.subject,
      text: Object.entries(config.fields)
        .map(([name, label]) => `${label}: ${values[name] || "Not given"}`)
        .join("\n"),
    });
    return "sent";
  } catch (error) {
    // No form content here, so guests' details stay out of the logs
    console.error(`The ${form} form was not sent:`, error.code ?? error.name);
    return "failed";
  }
}
