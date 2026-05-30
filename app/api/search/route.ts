import { everos } from "@/app/lib/everos";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("query")?.trim();
    const userId = searchParams.get("userId")?.trim() || "demo_user";

    if (!query) {
      return Response.json(
        { error: "Missing required query parameter: query" },
        { status: 400 }
      );
    }

    const result = await everos.search(query, userId, 5);
    return Response.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}