'use server';

import { everos } from "@/app/lib/everos";
import { revalidatePath } from "next/cache";

export async function handleChatTurn(userId: string, sessionId: string, userMessage: string) {
  // 1. SEARCH: Retrieve relevant context BEFORE the LLM call
  const searchResponse = await everos.search(userMessage, userId);
  const episodes = (searchResponse?.data?.episodes ?? []) as any[];
  
  const memoryContext = episodes
    .map((episode) => episode.episode || episode.summary || episode.content || "")
    .filter(Boolean)
    .join("\n") ?? "No relevant memories found.";

  // 2. LLM CALL: (Mocking an AI response)
  const aiResponse = `Memory Context: ${memoryContext.substring(0, 50)}... 
  
  How can I help you regarding: "${userMessage}"?`;

  // 3. SAVE: Record the exchange to EverOS
  await everos.addMessages(userId, sessionId, [
    { 
      role: "user", 
      content: userMessage, 
      sender_id: userId, 
      timestamp: Date.now() 
    },
    { 
      role: "assistant", 
      content: aiResponse, 
      sender_id: "assistant", 
      timestamp: Date.now() 
    },
  ]);

  revalidatePath('/chat');
  return { aiResponse };
}

export async function clearAllMemories(userId: string) {
  await everos.deleteMemories(userId);
  revalidatePath('/chat');
}