import { TelegramClient } from "telegram";
import { StringSession } from "telegram/sessions/index.js";
import input from "input";
import dotenv from "dotenv";

dotenv.config();

const apiId = Number(process.env.API_ID);
const apiHash = process.env.API_HASH;

const stringSession = new StringSession(""); // empty on first login

const client = new TelegramClient(stringSession, apiId, apiHash, {
  connectionRetries: 5,
});

(async () => {
  await client.start({
    phoneNumber: async () =>
      input.text("📱 Phone number (with country code): "),
    phoneCode: async () =>
      input.text("🔑 OTP code: "),
    password: async () =>
      input.text("🔐 2FA password (if any): "),
    onError: (err) => console.log(err),
  });

  console.log("\n✅ LOGIN SUCCESSFUL");
  console.log("👇 COPY THIS SESSION STRING 👇\n");
  console.log(client.session.save());

  process.exit(0);
})();
