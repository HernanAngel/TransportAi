// Download the helper library from https://www.twilio.com/docs/node/install
const twilio = require("twilio"); // Or, for ESM: import twilio from "twilio";
require("dotenv").config();

// Find your Account SID and Auth Token at twilio.com/console
// and set the environment variables. See http://twil.io/secure
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const apiKeySecret = process.env.TWILIO_API_KEY_SECRET;
const apiKeySid = process.env.TWILIO_API_KEY_SID;
const client = twilio(apiKeySid, apiKeySecret, { accountSid : accountSid });

async function createMessage() {
  const message = await client.messages.create({
      body: 'Hello from TransportIA! Day 1 working.',
      from: process.env.TWILIO_WHATSAPP_NUMBER,    
      to: process.env.MY_PHONE_NUMBER,
  });

  console.log(message.body);
}


createMessage();