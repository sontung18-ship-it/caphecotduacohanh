/**
 * Cloudflare Worker trung gian bảo mật kết nối:
 * 1) Ahamove API v3 (/api/ahamove/estimate)
 * 2) Zalo Bot Platform gửi thẳng đơn hàng về Zalo quán (/api/order/zalo)
 *
 * Dành cho website: https://caphecotduacohanh.vn
 *
 * Cách cài đặt trên Cloudflare Dashboard -> Workers & Pages -> ahamove-cohanh:
 * 1. Bấm Edit code -> Dán toàn bộ file này -> bấm Deploy
 * 2. Vào Settings -> Variables and Secrets -> Thêm các Secrets sau:
 *    - ZALO_BOT_TOKEN    : Token Bot tạo từ https://zalo.me/s/botcreator
 *    - ZALO_SHOP_CHAT_ID : chat_id nhận đơn (sau khi nhắn Bot 1 tin, mở /api/zalo/updates để xem chat_id)
 *    - AHAMOVE_API_KEY   : API Key Ahamove cấp cho bạn
 *    - (Tùy chọn) AHAMOVE_ENV = "staging" (mặc định https://partner-apistg.ahamove.com)
 *      Khi Ahamove duyệt Go-live, đổi AHAMOVE_ENV = "production"
 */

const PICKUP_POINT = {
  lat: 20.9884,
  lng: 105.8505,
  address: "Số 59 đường Tương Mai, phường Tương Mai, Thành phố Hà Nội",
  short_address: "59 đường Tương Mai, P. Tương Mai",
  name: "Cà phê cốt dừa Cô Hạnh - Cơ sở 29",
  mobile: "84931212282"
};

const ALLOWED_ORIGINS = [
  "https://caphecotduacohanh.vn",
  "https://www.caphecotduacohanh.vn",
  "https://sontung18-ship-it.github.io",
  "http://localhost:8080",
  "http://localhost:8090"
];

function corsHeaders(origin) {
  const allow = ALLOWED_ORIGINS.includes(origin) ? origin : "https://caphecotduacohanh.vn";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}

async function getAhamoveToken(baseUrl, apiKey) {
  const payload = {
    mobile: PICKUP_POINT.mobile,
    api_key: apiKey,
    name: PICKUP_POINT.name,
    address: PICKUP_POINT.address
  };

  let resp = await fetch(`${baseUrl}/v3/accounts/token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!resp.ok) {
    resp = await fetch(`${baseUrl}/v3/accounts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  }

  if (!resp.ok) {
    throw new Error(`Không lấy được token Ahamove (${resp.status})`);
  }
  const data = await resp.json();
  return data.token;
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get("Origin") || "";
    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders(origin)
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    const url = new URL(request.url);
    const baseUrl =
      env.AHAMOVE_ENV === "production"
        ? "https://partner-api.ahamove.com"
        : "https://partner-apistg.ahamove.com";

    if (url.pathname === "/api/health" && request.method === "GET") {
      return new Response(
        JSON.stringify({
          ok: true,
          env: env.AHAMOVE_ENV || "staging",
          baseUrl,
          pickup: PICKUP_POINT,
          ahamoveConfigured: Boolean(env.AHAMOVE_API_KEY),
          zaloBotConfigured: Boolean(env.ZALO_BOT_TOKEN && env.ZALO_SHOP_CHAT_ID),
          zaloBotTokenSet: Boolean(env.ZALO_BOT_TOKEN)
        }),
        { status: 200, headers }
      );
    }

    if (url.pathname === "/api/zalo/webhook" && request.method === "POST") {
      try {
        if (env.ZALO_WEBHOOK_SECRET) {
          const got = request.headers.get("X-Bot-Api-Secret-Token") || "";
          if (got !== env.ZALO_WEBHOOK_SECRET) {
            return new Response(JSON.stringify({ ok: false, error: "Forbidden" }), { status: 403, headers });
          }
        }

        const body = await request.json().catch(() => ({}));
        const msg = body?.message || body?.result?.message || body;
        const chatId = msg?.chat?.id || msg?.from?.id || body?.from?.id || null;
        const senderName = msg?.from?.display_name || "";

        if (chatId && env.ZALO_BOT_TOKEN) {
          const work = (async () => {
            try {
              const cacheKey = new Request("https://ahamove-cohanh.internal/last-zalo-chat.json");
              await caches.default.put(
                cacheKey,
                new Response(
                  JSON.stringify({
                    chat_id: String(chatId),
                    sender_name: senderName,
                    chat_type: msg?.chat?.chat_type || "",
                    received_at: new Date().toISOString()
                  }),
                  { headers: { "Content-Type": "application/json", "Cache-Control": "max-age=86400" } }
                )
              );
            } catch {
              // ignore cache errors
            }

            const textLower = String(msg?.text || "").toLowerCase();
            const wantsId =
              !env.ZALO_SHOP_CHAT_ID ||
              /\b(id|chatid|chat_id|ok|ketnoi)\b/.test(textLower);

            if (wantsId) {
              await fetch(`https://bot-api.zaloplatforms.com/bot${env.ZALO_BOT_TOKEN}/sendMessage`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  chat_id: String(chatId),
                  text:
                    `✅ Bot Cà phê cốt dừa Cô Hạnh đã nhận tín hiệu!\n` +
                    `📌 Mã chat_id (${msg?.chat?.chat_type || "CHAT"}):\n${chatId}\n\n` +
                    `Hãy gửi mã này lại cho trợ lý AI để cập nhật nơi nhận đơn.`
                })
              }).catch(() => {});
            }
          })();
          if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(work);
          else await work;
        }

        return new Response(JSON.stringify({ ok: true, chat_id: chatId }), { status: 200, headers });
      } catch (err) {
        return new Response(JSON.stringify({ ok: false, error: err.message }), { status: 200, headers });
      }
    }

    if (url.pathname === "/api/zalo/last-chat" && request.method === "GET") {
      try {
        const hit = await caches.default.match(
          new Request("https://ahamove-cohanh.internal/last-zalo-chat.json")
        );
        if (!hit) {
          return new Response(JSON.stringify({ ok: false, found: false }), { status: 200, headers });
        }
        const data = await hit.json();
        return new Response(JSON.stringify({ ok: true, found: true, ...data }), { status: 200, headers });
      } catch (err) {
        return new Response(JSON.stringify({ ok: false, error: err.message }), { status: 500, headers });
      }
    }

    if (url.pathname === "/api/zalo/updates" && request.method === "GET") {
      try {
        if (!env.ZALO_BOT_TOKEN) {
          return new Response(
            JSON.stringify({ ok: false, error: "Chưa cài Secret ZALO_BOT_TOKEN trong Cloudflare Worker" }),
            { status: 400, headers }
          );
        }

        const updResp = await fetch(
          `https://bot-api.zaloplatforms.com/bot${env.ZALO_BOT_TOKEN}/getUpdates`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ timeout: 2 })
          }
        );
        const updJson = await updResp.json();
        const rawResults = Array.isArray(updJson?.result)
          ? updJson.result
          : updJson?.result
            ? [updJson.result]
            : [];

        const chats = rawResults
          .map((ev) => {
            const msg = ev?.message || ev;
            return {
              event_name: ev?.event_name || "message",
              chat_id: msg?.chat?.id || msg?.from?.id || null,
              chat_type: msg?.chat?.chat_type || null,
              sender_name: msg?.from?.display_name || null,
              text: msg?.text ? String(msg.text).slice(0, 80) : null
            };
          })
          .filter((x) => x.chat_id);

        return new Response(JSON.stringify({ ok: Boolean(updJson?.ok), chats, raw: updJson }), {
          status: updResp.ok ? 200 : updResp.status,
          headers
        });
      } catch (err) {
        return new Response(JSON.stringify({ ok: false, error: err.message }), { status: 500, headers });
      }
    }

    if (url.pathname === "/api/order/zalo" && request.method === "POST") {
      try {
        let shopChatId = (env.ZALO_SHOP_CHAT_ID || "").trim();
        if (!shopChatId) {
          try {
            const hit = await caches.default.match(
              new Request("https://ahamove-cohanh.internal/last-zalo-chat.json")
            );
            if (hit) {
              const cached = await hit.json();
              shopChatId = String(cached?.chat_id || "").trim();
            }
          } catch {
            // ignore cache lookup failure
          }
        }

        if (!env.ZALO_BOT_TOKEN || !shopChatId) {
          return new Response(
            JSON.stringify({
              ok: false,
              sentToZalo: false,
              reason: "not_configured",
              message: "Chưa cấu hình ZALO_BOT_TOKEN và ZALO_SHOP_CHAT_ID trong Cloudflare Worker"
            }),
            { status: 200, headers }
          );
        }

        const body = await request.json();
        const phoneDigits = String(body.phone || "").replace(/\D+/g, "");
        const customerZaloPhone =
          phoneDigits.startsWith("84") && phoneDigits.length >= 10
            ? "0" + phoneDigits.slice(2)
            : phoneDigits;

        let rawText =
          (body.ticketText && String(body.ticketText).trim()) ||
          `ĐƠN HÀNG MỚI ${body.orderCode || ""}\nKhách: ${body.name || ""} (${body.phone || ""})\nĐịa chỉ: ${body.address || "Tự đến lấy"}\nGhi chú: ${body.note || ""}`;

        if (customerZaloPhone && !rawText.includes(`zalo.me/${customerZaloPhone}`)) {
          rawText += `\n💬 Chat Zalo với khách: https://zalo.me/${customerZaloPhone}`;
        }

        const zaloText = rawText.length > 1900 ? rawText.slice(0, 1900) + "\n..." : rawText;

        const targetIds = shopChatId
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean);

        const results = await Promise.all(
          targetIds.map(async (cid) => {
            const sendResp = await fetch(
              `https://bot-api.zaloplatforms.com/bot${env.ZALO_BOT_TOKEN}/sendMessage`,
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  chat_id: cid,
                  text: zaloText
                })
              }
            );
            const sendJson = await sendResp.json().catch(() => ({}));
            return {
              chat_id: cid,
              ok: Boolean(sendResp.ok && sendJson?.ok === true),
              messageId: sendJson?.result?.message_id || null,
              detail: sendJson
            };
          })
        );

        const firstOk = results.find((r) => r.ok);
        const sent = Boolean(firstOk);

        return new Response(
          JSON.stringify({
            ok: sent,
            sentToZalo: sent,
            messageId: firstOk?.messageId || null,
            results: sent ? undefined : results
          }),
          { status: sent ? 200 : 502, headers }
        );
      } catch (err) {
        return new Response(
          JSON.stringify({ ok: false, sentToZalo: false, reason: "exception", error: err.message }),
          { status: 500, headers }
        );
      }
    }

    if (url.pathname === "/api/ahamove/estimate" && request.method === "POST") {
      try {
        if (!env.AHAMOVE_API_KEY) {
          return new Response(
            JSON.stringify({ error: "Chưa cài Secret AHAMOVE_API_KEY trong Cloudflare Worker" }),
            { status: 400, headers }
          );
        }

        const body = await request.json();
        const token = await getAhamoveToken(baseUrl, env.AHAMOVE_API_KEY);
        const serviceId = body.serviceId || "HAN-BIKE";

        const estimatePayload = {
          order_time: 0,
          path: [
            PICKUP_POINT,
            {
              lat: body.destLat,
              lng: body.destLng,
              address: body.customerAddress,
              name: body.customerName || "Khách đặt hàng",
              mobile: body.customerPhone || "84900000000"
            }
          ],
          services: [{ _id: serviceId, requests: [] }],
          payment_method: "CASH"
        };

        const estResp = await fetch(`${baseUrl}/v3/orders/estimates`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(estimatePayload)
        });

        const estJson = await estResp.json();
        if (!estResp.ok) {
          return new Response(JSON.stringify({ error: "Ahamove API error", detail: estJson }), {
            status: estResp.status,
            headers
          });
        }

        const firstService = Array.isArray(estJson) ? estJson[0] : (estJson.services?.[0] || estJson);
        const totalFee = firstService?.total_pay ?? firstService?.total_price ?? firstService?.total_fee;
        const distance = firstService?.distance ?? estJson?.distance;

        return new Response(
          JSON.stringify({
            total_fee: totalFee,
            distance,
            raw: firstService
          }),
          { status: 200, headers }
        );
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), { status: 500, headers });
      }
    }

    return new Response(JSON.stringify({ error: "Not found" }), { status: 404, headers });
  }
};
