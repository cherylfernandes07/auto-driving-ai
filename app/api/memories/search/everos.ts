import type { Message } from "@/app/lib/everos";

const EVEROS_API_URL = "https://api.everos.ai/v1"; // Replace with actual EverOS API URL

export const everos = {
  async search(query: string, userId: string) {
    const res = await fetch(`${EVEROS_API_URL}/memories/search`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.EVEROS_API_KEY}`,
      },
      body: JSON.stringify({ query, userId }),
    });
    return res.json();
  },

  async addMessages(userId: string, sessionId: string, messages: Message[]) {
    return fetch(`${EVEROS_API_URL}/memories`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.EVEROS_API_KEY}`,
      },
      body: JSON.stringify({ userId, sessionId, messages }),
    });
  },

  async getMemories(userId: string) {
    const res = await fetch(`${EVEROS_API_URL}/memories?userId=${userId}`, {
      headers: {
        "Authorization": `Bearer ${process.env.EVEROS_API_KEY}`,
      },
    });
    return res.json();
  },

  async deleteMemories(userId: string) {
    return fetch(`${EVEROS_API_URL}/memories?userId=${userId}`, { method: "DELETE" });
  }
};