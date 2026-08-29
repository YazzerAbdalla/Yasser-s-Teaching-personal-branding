import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { sendTelegramNotification, type TelegramPayload } from "./server/telegram.ts";

/** Minimal shapes (no @types/node dependency) for the middleware handler. */
interface ReqLike {
  method?: string;
  on: (event: "data" | "end", cb: (chunk?: Buffer) => void) => void;
}
interface ResLike {
  statusCode: number;
  setHeader: (key: string, value: string) => void;
  end: (body?: string) => void;
}

/** Minimal shape of the Vite dev/preview server needed by the middleware. */
interface NotifyServer {
  middlewares: { use: (path: string, handler: (req: ReqLike, res: ResLike) => void) => void };
  config?: { mode?: string };
}

/** Dev/preview-only API that forwards booking-form notifications to a Telegram
 * bot. Mirrors the Vercel serverless function at /api/telegram-notify.ts so
 * local dev and production share the same contract:
 *   - POST only, else 405
 *   - Validates { student, parent, phone } required, trims, 400 on invalid
 *   - 500 if TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID not configured
 *   - 502 if Telegram rejects the message, 200 { success: true } on success
 * The bot token and chat id are read from the environment at request time
 * (non-`VITE_` variables only), so they stay server-side and never reach the
 * client bundle. In production, the same endpoint is provided by Vercel
 * (api/telegram-notify.ts) — see docs/DEVELOPMENT.md. */
function telegramNotifyPlugin(): Plugin {
  const readPayload = (raw: string): TelegramPayload | null => {
    try {
      return JSON.parse(raw) as TelegramPayload;
    } catch {
      return null;
    }
  };

  const phoneRegex = /^[\d+\-]+$/;
  const isValidPayload = (p: TelegramPayload | null): boolean => {
    if (!p) return false;
    const req = (v: unknown) => typeof v === "string" && v.trim().length > 0;
    const phoneOk =
      typeof p.phone === "string" &&
      p.phone.trim().length > 0 &&
      phoneRegex.test(p.phone.trim());
    return req(p.student) && req(p.parent) && phoneOk;
  };

  const attach = (server: NotifyServer) => {
    server.middlewares.use("/api/telegram-notify", (req, res) => {
      if (req.method !== "POST") {
        res.statusCode = 405;
        res.setHeader("Content-Type", "application/json");
        res.setHeader("Allow", "POST");
        res.end(
          JSON.stringify({
            success: false,
            message: "Method not allowed. Use POST.",
          })
        );
        return;
      }

      const chunks: Buffer[] = [];
      req.on("data", (c) => {
        if (c) chunks.push(c);
      });
      req.on("end", async () => {
        const raw = Buffer.concat(chunks).toString("utf8");
        const payload = readPayload(raw);
        if (!payload) {
          res.statusCode = 400;
          res.setHeader("Content-Type", "application/json");
          res.end(
            JSON.stringify({
              success: false,
              message: "Invalid request body.",
            })
          );
          return;
        }

        if (!isValidPayload(payload)) {
          res.statusCode = 400;
          res.setHeader("Content-Type", "application/json");
          res.end(
            JSON.stringify({
              success: false,
              message: "Missing or invalid fields. Required: student, parent, phone.",
            })
          );
          return;
        }

        // Trim string fields to match server-side validation
        (["student", "parent", "phone", "grade", "experience", "time", "message", "lang"] as const).forEach(
          (k) => {
            const v = payload[k];
            if (typeof v === "string") {
              const trimmed = v.trim();
              (payload as Record<string, unknown>)[k] = trimmed || undefined;
            }
          }
        );

        const env = loadEnv(
          server.config?.mode ?? "development",
          process.cwd(),
          ""
        );
        const token = env.TELEGRAM_BOT_TOKEN;
        const chatId = env.TELEGRAM_CHAT_ID;

        if (!token || !chatId) {
          console.error(
            "[telegram] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID not configured."
          );
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(
            JSON.stringify({
              success: false,
              message: "Telegram service is not configured.",
            })
          );
          return;
        }

        try {
          const sent = await sendTelegramNotification(token, chatId, payload);
          if (!sent) {
            console.error("[telegram] Telegram API rejected the message.");
            res.statusCode = 502;
            res.setHeader("Content-Type", "application/json");
            res.end(
              JSON.stringify({
                success: false,
                message: "Unable to send booking notification.",
              })
            );
            return;
          }
          console.log(
            "[telegram] Notification delivered: " +
              `${payload.student ?? "?"} (${payload.phone ?? "?"})`
          );
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ success: true }));
        } catch (err) {
          console.error(
            "[telegram] Network error sending notification:",
            err instanceof Error ? err.message : err
          );
          res.statusCode = 502;
          res.setHeader("Content-Type", "application/json");
          res.end(
            JSON.stringify({
              success: false,
              message: "Unable to send booking notification.",
            })
          );
        }
      });
    });
  };

  return {
    name: "telegram-notify",
    configureServer(server) {
      attach(server);
    },
    configurePreviewServer(server) {
      attach(server);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), telegramNotifyPlugin()],
});
