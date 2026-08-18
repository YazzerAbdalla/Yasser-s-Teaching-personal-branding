import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { sendTelegramNotification, type TelegramPayload } from "./server/telegram";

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
 * bot. The bot token and chat id are read from the environment at request time
 * (non-`VITE_` variables only), so they stay server-side and never reach the
 * client bundle. In production, the same endpoint must be provided by the host
 * (e.g. a serverless function) — see docs/DEVELOPMENT.md. */
function telegramNotifyPlugin(): Plugin {
  const readPayload = (raw: string): TelegramPayload | null => {
    try {
      return JSON.parse(raw) as TelegramPayload;
    } catch {
      return null;
    }
  };

  const attach = (server: NotifyServer) => {
    server.middlewares.use("/api/telegram-notify", (req, res) => {
      if (req.method !== "POST") {
        res.statusCode = 405;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ ok: false }));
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
          res.end(JSON.stringify({ ok: false }));
          return;
        }

        const env = loadEnv(
          server.config?.mode ?? "development",
          process.cwd(),
          ""
        );
        const token = env.TELEGRAM_BOT_TOKEN;
        const chatId = env.TELEGRAM_CHAT_ID;

        // No credentials configured → skip quietly (never break the form UX).
        if (!token || !chatId) {
          console.warn(
            "[telegram] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID not set — notification skipped."
          );
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ ok: true, skipped: true }));
          return;
        }

        try {
          const sent = await sendTelegramNotification(token, chatId, payload);
          if (!sent) {
            console.error("[telegram] Telegram API rejected the message.");
            res.statusCode = 502;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ ok: false }));
            return;
          }
          console.log(
            "[telegram] Notification delivered: " +
              `${payload.student ?? "?"} (${payload.phone ?? "?"})`
          );
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ ok: true }));
        } catch (err) {
          console.error(
            "[telegram] Network error sending notification:",
            err instanceof Error ? err.message : err
          );
          res.statusCode = 502;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ ok: false }));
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
