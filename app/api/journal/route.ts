import { env } from "cloudflare:workers";
import { getDb } from "../../../db";
import { journalPosts } from "../../../db/schema";
import { getChatGPTUser } from "../../chatgpt-auth";

export const runtime = "edge";

const allowedTypes: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export async function POST(request: Request) {
  const user = await getChatGPTUser();
  if (user?.email.toLowerCase() !== "shunrong233@gmail.com") return Response.json({ error: "只有站点主人可以发布日志。" }, { status: 403 });
  if (request.headers.get("origin") !== new URL(request.url).origin) return Response.json({ error: "请求来源无效。" }, { status: 403 });
  if (!env.BUCKET) return Response.json({ error: "图片存储暂不可用。" }, { status: 503 });
  const form = await request.formData();
  const content = form.get("content");
  const files = form.getAll("images");
  if (typeof content !== "string" || !content.trim() || content.length > 2000) return Response.json({ error: "请输入 1 至 2000 字的日志内容。" }, { status: 400 });
  if (files.length > 4) return Response.json({ error: "每篇最多上传 4 张图片。" }, { status: 400 });
  for (const file of files) {
    if (!(file instanceof File) || !allowedTypes[file.type] || file.size > 5 * 1024 * 1024 || file.size === 0) return Response.json({ error: "图片仅支持 JPG、PNG、WebP，每张不超过 5 MB。" }, { status: 400 });
  }
  const keys: string[] = [];
  try {
    for (const file of files as File[]) {
      const key = `${crypto.randomUUID()}.${allowedTypes[file.type]}`;
      await env.BUCKET.put(key, await file.arrayBuffer(), { httpMetadata: { contentType: file.type } });
      keys.push(key);
    }
    const id = crypto.randomUUID();
    await getDb().insert(journalPosts).values({ id, content: content.trim(), images: JSON.stringify(keys), createdAt: new Date().toISOString() });
    return Response.json({ id }, { status: 201 });
  } catch (error) {
    await Promise.allSettled(keys.map(key => env.BUCKET!.delete(key)));
    console.error("Journal publish failed", error);
    return Response.json({ error: "发布失败，请稍后重试。" }, { status: 500 });
  }
}
