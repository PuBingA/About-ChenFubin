import { env } from "cloudflare:workers";
import { getDb } from "../../../db";
import { interestCards } from "../../../db/schema";
import { getChatGPTUser } from "../../chatgpt-auth";

export const runtime = "edge";

const allowedTypes: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export async function POST(request: Request) {
  const user = await getChatGPTUser();
  if (user?.email.toLowerCase() !== "shunrong233@gmail.com") return Response.json({ error: "只有站点主人可以添加收藏。" }, { status: 403 });
  if (request.headers.get("origin") !== new URL(request.url).origin) return Response.json({ error: "请求来源无效。" }, { status: 403 });
  if (!env.BUCKET) return Response.json({ error: "图片存储暂不可用。" }, { status: 503 });
  const form = await request.formData();
  const category = form.get("category");
  const title = form.get("title");
  const subtitle = form.get("subtitle");
  const description = form.get("description");
  const file = form.get("image");
  if (category !== "anime" && category !== "games" && category !== "music") return Response.json({ error: "请选择收藏分类。" }, { status: 400 });
  if (typeof title !== "string" || !title.trim() || title.length > 80) return Response.json({ error: "标题应为 1 至 80 字。" }, { status: 400 });
  if (typeof subtitle !== "string" || !subtitle.trim() || subtitle.length > 80) return Response.json({ error: "副标题应为 1 至 80 字。" }, { status: 400 });
  if (typeof description !== "string" || !description.trim() || description.length > 300) return Response.json({ error: "描述应为 1 至 300 字。" }, { status: 400 });
  if (!(file instanceof File) || !allowedTypes[file.type] || file.size === 0 || file.size > 5 * 1024 * 1024) return Response.json({ error: "图片仅支持 JPG、PNG、WebP，大小不超过 5 MB。" }, { status: 400 });
  const key = `${crypto.randomUUID()}.${allowedTypes[file.type]}`;
  try {
    await env.BUCKET.put(key, await file.arrayBuffer(), { httpMetadata: { contentType: file.type } });
    const id = crypto.randomUUID();
    await getDb().insert(interestCards).values({ id, category, title: title.trim(), subtitle: subtitle.trim(), description: description.trim(), imageKey: key, createdAt: new Date().toISOString() });
    return Response.json({ id }, { status: 201 });
  } catch (error) {
    await env.BUCKET.delete(key).catch(() => undefined);
    console.error("Interest card publish failed", error);
    return Response.json({ error: "添加失败，请稍后重试。" }, { status: 500 });
  }
}
