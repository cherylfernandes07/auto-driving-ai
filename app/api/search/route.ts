// app/api/users/route.ts
export async function GET() {
  return Response.json([
    { id: 1, name: "Alice" }
  ]);
}