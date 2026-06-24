import { request } from "./request";

export async function login(username, password) {
  const response = await request.post("/auth/login", { username, password });
  return response.access_token;
}

export async function register(username, password, nickname) {
  return await request.post("/auth/register", { username, password, nickname });
}

import { WS_BASE } from "./request";

export function createNotificationConnection(
  token,
  onMessage,
  onOpen,
  onClose,
) {
  const wsUrl = `${WS_BASE}/ws/${token}`;
  const ws = new WebSocket(wsUrl);

  console.log("WebSocket connecting to:", wsUrl);

  ws.onopen = () => {
    console.log("WebSocket connected");
    onOpen && onOpen();
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      onMessage && onMessage(data);
    } catch (err) {
      console.error("WebSocket message parse error:", err);
    }
  };

  ws.onclose = (event) => {
    console.log("WebSocket closed", event.code, event.reason);
    onClose && onClose(event.code);
  };

  ws.onerror = (error) => {
    console.error("WebSocket error:", error);
  };

  return ws;
}
