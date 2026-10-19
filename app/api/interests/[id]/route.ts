import { env } from "cloudflare:workers";
import { eq } from "drizzle-orm";
import { getDb } from "../../../../db";
import { interestCards } from "../../../../db/schema";
import { getChatGPTUser } from "../../../chatgpt-auth";

export const runtime = "edge";

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getChatGPTUser();
  if (user?.email.toLowerCase() !== "shunrong233@gmail.com") return Response.json({ error: "只有站点主人可以删除收藏。" }, { status: 403 });
  if (request.headers.get("origin") !== new URL(request.url).origin) return Response.json({ error: "请求来源无效。" }, { status: 403 });
  const { id } = await params;
  const db = getDb();
  const [card] = await db.select().from(interestCards).where(eq(interestCards.id, id)).limit(1);
  if (!card) return Response.json({ error: "卡片不存在。" }, { status: 404 });
  await db.delete(interestCards).where(eq(interestCards.id, id));
  if (env.BUCKET) await env.BUCKET.delete(card.imageKey).catch(error => console.error("Interest image delete failed", error));
  return Response.json({ ok: true });
}
