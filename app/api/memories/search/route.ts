// app/api/memories/search/route.ts  — retrieve context before responding

import { everos } from "@/app/lib/everos";

export async function POST(req: Request) {
  const { query, userId } = await req.json();
  const result = await everos.search(query, userId);
  return Response.json(result);
}