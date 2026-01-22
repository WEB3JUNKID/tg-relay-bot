import { TelegramClient } from "telegram";
import { StringSession } from "telegram/sessions/index.js";
import input from "input";

const apiId = 32276547;           // your API_ID from my.telegram.org
const apiHash = "22f0a76993d389fc841db7a1f7027826"; // your API_HASH from my.telegram.org

const stringSession = new StringSession(""); // empty for first login

const client = new TelegramClient(stringSession, apiId, apiHash, {
  connectionRetries: 5,
});

(async () => {
  await client.start({
    phoneNumber: async () => await input.text("Phone number with country code: "),
    phoneCode: async () => await input.text("OTP code: "),
    password: async () => await input.text("2FA password (if any): "),
    onError: (err) => console.log(err),
  });

  console.log("Login successful!");
  console.log("Copy this session string exactly — this is what you need:");
  console.log(client.session.save()); // <-- THIS is your session string
})();
