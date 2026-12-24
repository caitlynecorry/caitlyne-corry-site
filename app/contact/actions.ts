"use server";

import nodemailer from "nodemailer";
import { pool } from "@/lib/db";
import { INQUIRY_TOPICS } from "@/lib/content";
import { EMAIL } from "@/lib/site";

export type InquiryState = { status: "idle" | "sent" | "error"; message?: string };

let tableReady: Promise<unknown> | null = null;
function ensureTable() {
  tableReady ??= pool.query(`
    create table if not exists inquiries (
      id serial primary key,
      name text not null,
      email text not null,
      topic text not null,
      message text not null,
      "createdAt" timestamp not null default now()
    )
  `);
  return tableReady;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  // Hidden field that real visitors never fill in.
  if (String(formData.get("website") ?? "")) return { status: "sent" };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const topicValue = String(formData.get("topic") ?? "");
  const message = String(formData.get("message") ?? "").trim();
  const topic = INQUIRY_TOPICS.find((t) => t.value === topicValue);

  if (!name || name.length > 120) return { status: "error", message: "Please add your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200)
    return { status: "error", message: "Please add a valid email address." };
  if (!topic) return { status: "error", message: "Please choose what your note is about." };
  if (message.length < 5 || message.length > 5000)
    return { status: "error", message: "Please write a message between 5 and 5,000 characters." };

  let stored = false;
  try {
    await ensureTable();
    await pool.query("insert into inquiries (name, email, topic, message) values ($1, $2, $3, $4)", [
      name,
      email,
      topic.label,
      message,
    ]);
    stored = true;
  } catch (error) {
    console.error("Inquiry could not be saved", error);
  }

  let emailed = false;
  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (user && pass) {
    try {
      const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
      await transporter.sendMail({
        from: `"Caitlyne Corry website" <${user}>`,
        to: EMAIL,
        replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
        subject: `${topic.label}: ${name}`,
        text: `${message}\n\nFrom: ${name} <${email}>\nTopic: ${topic.label}`,
        html: `<p>${escapeHtml(message).replace(/\n/g, "<br>")}</p><hr><p>From: ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;<br>Topic: ${escapeHtml(topic.label)}</p>`,
      });
      emailed = true;
    } catch (error) {
      console.error("Inquiry email failed", error);
    }
  }

  if (!stored && !emailed) {
    return {
      status: "error",
      message: `Your note could not be delivered. Please email ${EMAIL} directly.`,
    };
  }
  return { status: "sent" };
}
