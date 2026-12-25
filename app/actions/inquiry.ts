"use server";

import nodemailer from "nodemailer";
import { pool } from "@/lib/db";
import { INQUIRY_TOPICS } from "@/lib/content";
import { EMAIL } from "@/lib/site";

export type InquiryState = { status: "idle" | "sent" | "error"; message?: string };

let tableReady: Promise<unknown> | null = null;
function ensureTable() {
  tableReady ??= (async () => {
    await pool.query(`
      create table if not exists inquiries (
        id serial primary key,
        name text not null,
        email text not null,
        topic text not null,
        message text not null,
        "createdAt" timestamp not null default now()
      )
    `);
    await pool.query(`alter table inquiries add column if not exists organization text`);
  })().catch((error) => {
    tableReady = null;
    throw error;
  });
  return tableReady;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

const stripLineBreaks = (s: string) => s.replace(/[\r\n]+/g, " ");

export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  // Hidden field that real visitors never fill in.
  if (String(formData.get("website") ?? "")) return { status: "sent" };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const organization = String(formData.get("organization") ?? "").trim();
  const topicValue = String(formData.get("topic") ?? "");
  const message = String(formData.get("message") ?? "").trim();
  const topic = INQUIRY_TOPICS.find((t) => t === topicValue);

  if (!name || name.length > 120) return { status: "error", message: "Please add your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200)
    return { status: "error", message: "Please add a valid email address." };
  if (organization.length > 200) return { status: "error", message: "Please shorten the organization name." };
  if (!topic) return { status: "error", message: "Please choose the nature of your inquiry." };
  if (message.length < 5 || message.length > 5000)
    return { status: "error", message: "Please write a message between 5 and 5,000 characters." };

  // A saved copy is a safety net; the email is what counts as delivery.
  try {
    await ensureTable();
    await pool.query(
      "insert into inquiries (name, email, organization, topic, message) values ($1, $2, $3, $4, $5)",
      [name, email, organization || null, topic, message],
    );
  } catch (error) {
    console.error("Inquiry could not be saved", error);
  }

  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!user || !pass) {
    console.error("Inquiry email is not configured: set GMAIL_USER and GMAIL_APP_PASSWORD.");
    return { status: "error", message: `Your inquiry could not be sent. Please email ${EMAIL} directly.` };
  }

  try {
    const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
    const safeName = stripLineBreaks(name);
    await transporter.sendMail({
      from: `"Caitlyne Corry website" <${user}>`,
      to: EMAIL,
      replyTo: `"${safeName.replace(/"/g, "")}" <${email}>`,
      subject: `${topic}: ${safeName}`,
      text: `${message}\n\nFrom: ${safeName} <${email}>${organization ? `\nOrganization: ${stripLineBreaks(organization)}` : ""}\nNature of inquiry: ${topic}`,
      html: `<p>${escapeHtml(message).replace(/\n/g, "<br>")}</p><hr><p>From: ${escapeHtml(safeName)} &lt;${escapeHtml(email)}&gt;${organization ? `<br>Organization: ${escapeHtml(organization)}` : ""}<br>Nature of inquiry: ${escapeHtml(topic)}</p>`,
    });
  } catch (error) {
    console.error("Inquiry email failed", error);
    return { status: "error", message: `Your inquiry could not be sent. Please try again, or email ${EMAIL} directly.` };
  }

  return { status: "sent" };
}
