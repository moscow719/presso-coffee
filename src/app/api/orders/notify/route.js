import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      orderId,
      customerName,
      items = [],
      subtotal,
      discount = 0,
      deliveryFee = 0,
      total,
      paymentMethod,
      deliveryMode,
    } = body || {};

    if (!orderId || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Invalid order payload" },
        { status: 400 }
      );
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      return NextResponse.json(
        { ok: false, error: "Telegram credentials are not configured" },
        { status: 500 }
      );
    }

    const lines = items.map(
      (item) =>
        `• ${item.name} × ${item.qty || 1}${item.size ? ` (${item.size})` : ""}`
    );

    const message = [
      "☕ *Presso — New Order*",
      `Order ID: \`${orderId}\``,
      customerName ? `Customer: ${customerName}` : null,
      deliveryMode ? `Mode: ${deliveryMode}` : null,
      paymentMethod ? `Payment: ${paymentMethod}` : null,
      "",
      "*Items:*",
      ...lines,
      "",
      `Subtotal: ${subtotal ?? 0}`,
      discount ? `Discount: -${discount}` : null,
      `Delivery: ${deliveryFee ?? 0}`,
      `*Total: ${total ?? 0}*`,
    ]
      .filter(Boolean)
      .join("\n");

    const tgRes = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "Markdown",
        }),
      }
    );

    if (!tgRes.ok) {
      const errText = await tgRes.text();
      return NextResponse.json(
        { ok: false, error: "Telegram API error", details: errText },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, orderId });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to send order notification" },
      { status: 500 }
    );
  }
}