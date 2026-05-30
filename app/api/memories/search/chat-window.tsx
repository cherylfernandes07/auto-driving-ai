'use client';
import type { Message } from "@/app/lib/everos";
import { useState, useMemo } from 'react';
import { handleChatTurn } from './chat-actions';

export default function ChatWindow({ userId }: { userId: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Stable session ID for the duration of this component's life
  const sessionId = useMemo(() => crypto.randomUUID(), []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const { aiResponse } = await handleChatTurn(userId, sessionId, input);
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col h-[500px] border rounded-lg bg-white dark:bg-zinc-900">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-lg px-4 py-2 text-sm ${
              m.role === 'user' 
                ? 'bg-zinc-800 text-white' 
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
            }`}>
              {m.content}
            </div>
          </div>
        ))}
        {isLoading && <div className="text-xs text-zinc-500 animate-pulse">AI is thinking...</div>}
      </div>

      <form onSubmit={onSubmit} className="p-4 border-t flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask something..."
          className="flex-1 bg-transparent border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-400"
        />
        <button 
          type="submit" 
          disabled={isLoading}
          className="bg-zinc-900 dark:bg-zinc-50 dark:text-black text-white px-4 py-2 rounded text-sm font-medium disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
}