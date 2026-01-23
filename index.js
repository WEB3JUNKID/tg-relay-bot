import { TelegramClient } from "telegram";
import { StringSession } from "telegram/sessions/index.js";
import dotenv from "dotenv";

dotenv.config();

const apiId = Number(process.env.API_ID);
const apiHash = process.env.API_HASH;

// 👇 PASTE YOUR SESSION STRING HERE
const sessionString = "PASTE_SESSION_STRING_HERE";

const client = new TelegramClient(
  new StringSession(sessionString),
  apiId,
  apiHash,
  { connectionRetries: 5 }
);

(async () => {
  await client.start();

  console.log("✅ Client connected");

  const me = await client.getMe();
  console.log("Logged in as:", me.username || me.firstName);

})();
