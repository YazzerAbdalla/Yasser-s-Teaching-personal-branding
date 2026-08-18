/**
 * @fileoverview Telegram notification helper — server-side only.
 * Builds and sends the booking-form notification to a Telegram bot via the
 * Bot API. The bot token/chat id are injected from environment variables by
 * the caller (vite.config.ts); this module never reads them itself.
 *
 * This file is NOT part of the client bundle: it is only imported by the
 * Vite dev/preview server middleware, so the token never reaches the browser.
 */

/** Payload the booking form sends to the notify endpoint. */
export interface TelegramPayload {
  student?: string;
  parent?: string;
  phone?: string;
  grade?: string;
  experience?: string;
  time?: string;
  message?: string;
  lang?: string;
  submittedAt?: string;
}

/** Escape user-provided content for Telegram's HTML parse mode. */
export function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** The `submittedAt` timestamp (ISO) rendered in a human-friendly local form. */
function formatTime(iso?: string): string {
  if (!iso) return new Date().toLocaleString();
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString();
}

/**
 * Compose the notification message. Kept short and scannable: bold labels,
 * light emoji grouping, and only the fields that actually exist in the form.
 * All user content is escaped for Telegram HTML parse mode.
 */
export function buildTelegramMessage(p: TelegramPayload): string {
  const lines: string[] = [];
  lines.push("🔔 <b>New Portfolio Application</b>");
  lines.push("");
  lines.push(`👤 <b>Student:</b> ${esc(p.student ?? "—")}`);
  lines.push(`🧑 <b>Parent:</b> ${esc(p.parent ?? "—")}`);
  lines.push(`📞 <b>Phone:</b> ${esc(p.phone ?? "—")}`);
  if (p.grade) lines.push(`🎓 <b>Grade:</b> ${esc(p.grade)}`);
  if (p.experience) lines.push(`💻 <b>Experience:</b> ${esc(p.experience)}`);
  if (p.time) lines.push(`🕒 <b>Preferred time:</b> ${esc(p.time)}`);
  if (p.message) {
    lines.push("");
    lines.push(`💬 <b>Message:</b>`);
    lines.push(esc(p.message));
  }
  lines.push("");
  lines.push(`🕐 Submitted at: ${formatTime(p.submittedAt)}`);
  return lines.join("\n");
}

/** Send a message to the configured Telegram chat; resolves to true on success. */
export async function sendTelegramNotification(
  token: string,
  chatId: string,
  payload: TelegramPayload
): Promise<boolean> {
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: buildTelegramMessage(payload),
      parse_mode: "HTML",
      disable_web_page_preview: true,
    }),
  });
  const body = (await res.json().catch(() => ({}))) as { ok?: boolean };
  return res.ok && body.ok === true;
}
