// lib/bale.ts
const BALE_API_URL = process.env.BALE_API_URL ?? 'https://tapi.bale.ai/bot';
const BALE_BOT_TOKEN = process.env.BALE_BOT_TOKEN!;

type InlineKeyboardButton = {
  text: string;
  callback_data?: string;
};

type InlineKeyboardMarkup = {
  inline_keyboard: InlineKeyboardButton[][];
};

export async function baleSendMessage(options: {
  chat_id: string | number;
  text: string;
  reply_markup?: InlineKeyboardMarkup;
}) {
  const url = `${BALE_API_URL}${BALE_BOT_TOKEN}/sendMessage`;
  // console.log(url);

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(options),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error('Bale sendMessage error:', res.status, body);
    throw new Error(`Bale sendMessage failed: ${res.status}`);
  }

  return res.json(); // شامل message_id و...
}

async function baleCall(method: string, payload: object) {
  const url = `${BALE_API_URL}${BALE_BOT_TOKEN}/${method}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const body = await res.text();
    console.error(`Bale ${method} error:`, res.status, body);
    throw new Error(`Bale ${method} failed: ${res.status}`);
  }
  return res.json();
}

export function answerCallbackQuery(callback_query_id: string, text?: string) {
  return baleCall('answerCallbackQuery', {
    callback_query_id,
    text,
    show_alert: false, // اگر true باشد popup می‌آید
  });
}

export function editMessageText(options: {
  chat_id: string | number;
  message_id: number;
  text: string;
  reply_markup?: InlineKeyboardMarkup;
}) {
  return baleCall('editMessageText', options);
}
