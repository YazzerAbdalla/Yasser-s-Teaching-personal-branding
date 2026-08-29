/**
 * Vercel Serverless Function — POST /api/telegram-notify
 *
 * Receives booking-form submissions from the browser and forwards them to the
 * Telegram Bot API. The bot token and chat id are read ONLY from
 * `process.env` (server-side env vars without VITE_ prefix) and never reach
 * the client bundle.
 *
 * Vercel will deploy every file under /api as a serverless function.
 */

// Minimal declaration so this file type-checks without @types/node
declare const process: { env: Record<string, string | undefined> };

import { z } from "zod";
import {
  buildTelegramMessage,
  type TelegramPayload,
} from "../server/telegram";

// ---------------------------------------------------------------------------
// Validation (Zod, reused from project dependencies)
// ---------------------------------------------------------------------------

const bookingNotifySchema = z.object({
  student: z.string().trim().min(1),
  parent: z.string().trim().min(1),
  phone: z
    .string()
    .trim()
    .min(1)
    .regex(/^[\d+\-]+$/),
  grade: z.string().trim().optional(),
  experience: z.string().trim().optional(),
  time: z.string().trim().optional(),
  message: z.string().trim().optional(),
  lang: z.string().trim().optional(),
  submittedAt: z.string().trim().optional(),
});

type BookingNotifyInput = z.infer<typeof bookingNotifySchema>;

// ---------------------------------------------------------------------------
// Types for Vercel handler
// `any` avoided where possible — Vercel injects Node's IncomingMessage/
// ServerResponse but we keep the signature permissive for type portability.
// ---------------------------------------------------------------------------

interface VercelRequest {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  query: Record<string, string | string[] | undefined>;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: (body?: string) => void;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function parseBody(req: VercelRequest): unknown {
  // Vercel may already parse JSON when Content-Type is application/json.
  // If body is a string, parse it; if already object, return as-is.
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === "string") {
      try {
        return JSON.parse(req.body);
      } catch {
        return null;
      }
    }
    return req.body;
  }
  return null;
}

// ---------------------------------------------------------------------------
// Handler
// ---------------------------------------------------------------------------

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Only POST
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({
      success: false,
      message: "Method not allowed. Use POST.",
    });
  }

  // Parse + validate
  const raw = parseBody(req);
  if (!raw || typeof raw !== "object") {
    return res.status(400).json({
      success: false,
      message: "Invalid request body.",
    });
  }

  const parsed = bookingNotifySchema.safeParse(raw);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: "Missing or invalid fields. Required: student, parent, phone.",
      issues: parsed.error.flatten().fieldErrors,
    });
  }

  const data: BookingNotifyInput = parsed.data;
  // Normalise optional empty strings to undefined
  const optionalKeys: (keyof BookingNotifyInput)[] = [
    "grade",
    "experience",
    "time",
    "message",
    "lang",
    "submittedAt",
  ];
  for (const k of optionalKeys) {
    if (data[k] === "") (data as Record<string, unknown>)[k] = undefined;
  }

  // Credentials check — server-side only (no VITE_ prefix)
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error("[telegram-notify] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID not configured.");
    return res.status(500).json({
      success: false,
      message: "Telegram service is not configured.",
    });
  }

  const payload: TelegramPayload = {
    student: data.student,
    parent: data.parent,
    phone: data.phone,
    grade: data.grade,
    experience: data.experience,
    time: data.time,
    message: data.message,
    lang: data.lang,
    submittedAt: data.submittedAt ?? new Date().toISOString(),
  };

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: buildTelegramMessage(payload),
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });

    const tgBody = (await tgRes.json().catch(() => ({}))) as {
      ok?: boolean;
      description?: string;
    };

    if (!tgRes.ok || tgBody.ok !== true) {
      // Do NOT log or return the token
      console.error(
        "[telegram-notify] Telegram API rejected the message:",
        tgBody.description ?? `HTTP ${tgRes.status}`
      );
      return res.status(502).json({
        success: false,
        message: "Unable to send booking notification.",
      });
    }

    console.log(`[telegram-notify] Notification delivered: ${payload.student} (${payload.phone})`);

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error(
      "[telegram-notify] Network error sending notification:",
      err instanceof Error ? err.message : String(err)
    );
    return res.status(502).json({
      success: false,
      message: "Unable to send booking notification.",
    });
  }
}
