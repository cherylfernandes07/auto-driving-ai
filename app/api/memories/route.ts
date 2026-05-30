// app/api/memories/route.ts  — save messages after each chat turn

import { everos } from "@/app/lib/everos";

export async function POST(req: Request) {
  try {
    const { userId, sessionId, messages } = await req.json();

    if (!userId || !sessionId || !Array.isArray(messages) || messages.length === 0) {
      return Response.json(
        {
          error: "Invalid payload. Expected userId, sessionId, and non-empty messages array.",
        },
        { status: 400 }
      );
    }

    const addResult = await everos.addMessages(userId, sessionId, messages);
    const flushResult = await everos.flush(userId, sessionId);

    return Response.json({
      add: addResult,
      flush: flushResult,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}