import { env } from "cloudflare:workers";
import { eq } from "drizzle-orm";
import { getDb } from "../../../../db";
import { journalPosts } from "../../../../db/schema";
import { getChatGPTUser } from "../../../chatgpt-auth";

export const runtime = "edge";

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getChatGPTUser();
  if (user?.email.toLowerCase() !== "shunrong233@gmail.com") return Response.json({ error: "只有站点主人可以删除日志。" }, { status: 403 });
  if (request.headers.get("origin") !== new URL(request.url).origin) return Response.json({ error: "请求来源无效。" }, { status: 403 });
  const { id } = await params;
  const db = getDb();
  const [post] = await db.select().from(journalPosts).where(eq(journalPosts.id, id)).limit(1);
  if (!post) return Response.json({ error: "日志不存在。" }, { status: 404 });
  await db.delete(journalPosts).where(eq(journalPosts.id, id));
  if (env.BUCKET) {
    try { const images: string[] = JSON.parse(post.images); await Promise.allSettled(images.map(key => env.BUCKET!.delete(key))); } catch { /* deleted post remains deleted */ }
  }
  return Response.json({ ok: true });
}
