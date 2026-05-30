function getEverosConfig() {
  const baseUrl = process.env.EVEROS_BASE_URL;
  const apiKey = process.env.EVEROS_API_KEY;

  if (!baseUrl || !apiKey) {
    const missing = [
      !baseUrl ? "EVEROS_BASE_URL" : null,
      !apiKey ? "EVEROS_API_KEY" : null,
    ]
      .filter(Boolean)
      .join(", ");

    throw new Error(`Missing required EverOS environment variables: ${missing}`);
  }

  return { baseUrl, apiKey };
}

export interface Message {
  role: "user" | "assistant" | "system";
  content: string;
  sender_id?: string;
  timestamp?: number;
}

async function everosAPI(method: string, path: string, body?: object) {
  const { baseUrl, apiKey } = getEverosConfig();

  const res = await fetch(`${baseUrl}/api/v1${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const bodyText = await res.text();
    throw new Error(`EverOS error ${res.status}: ${bodyText}`);
  }

  return res.json();
}

export const everos = {
  addMessages: (userId: string, sessionId: string, messages: Message[]) =>
    everosAPI("POST", "/memories", { user_id: userId, session_id: sessionId, messages }),

  flush: (userId: string, sessionId?: string) =>
    everosAPI("POST", "/memories/flush", {
      user_id: userId,
      ...(sessionId ? { session_id: sessionId } : {}),
    }),

  search: (query: string, userId: string, topK = 10) =>
    everosAPI("POST", "/memories/search", {
      query,
      method: "hybrid",
      top_k: topK,
      memory_types: ["episodic_memory", "profile"],
      filters: { user_id: userId },
    }),

  getMemories: (userId: string, page = 1) =>
    everosAPI("POST", "/memories/get", {
      memory_type: "episodic_memory", page, page_size: 20,
      rank_by: "timestamp", rank_order: "desc",
      filters: { user_id: userId },
    }),

  deleteMemories: (userId: string, sessionId?: string) =>
    everosAPI("POST", "/memories/delete", {
      user_id: userId, ...(sessionId && { session_id: sessionId }),
    }),
};