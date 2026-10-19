"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ImagePlus, Send, Trash2, X } from "lucide-react";
import { optimizeUpload } from "../image-upload";

type Post = { id: string; content: string; images: string; createdAt: string };

function parseImages(value: string): string[] {
  try { const result = JSON.parse(value); return Array.isArray(result) ? result.filter((x): x is string => typeof x === "string") : []; }
  catch { return []; }
}

export function JournalFeed({ initialPosts, isOwner }: { initialPosts: Post[]; isOwner: boolean }) {
  const router = useRouter();
  const [content, setContent] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const urls = files.map(file => URL.createObjectURL(file));
    setPreviews(urls);
    return () => urls.forEach(url => URL.revokeObjectURL(url));
  }, [files]);

  async function publish(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!content.trim()) { setError("请先写一点文字。"); return; }
    setBusy(true);
    try {
      const body = new FormData(); body.set("content", content.trim());
      for (const file of files) body.append("images", await optimizeUpload(file));
      const response = await fetch("/api/journal", { method: "POST", body });
      const data = await response.json() as { error?: string };
      if (!response.ok) throw new Error(data.error || "发布失败，请稍后重试。");
      setContent(""); setFiles([]); router.refresh();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "发布失败，请稍后重试。"); }
    finally { setBusy(false); }
  }

  async function remove(id: string) {
    if (!window.confirm("确定删除这篇日志吗？")) return;
    setError(""); setBusy(true);
    try {
      const response = await fetch(`/api/journal/${encodeURIComponent(id)}`, { method: "DELETE" });
      const data = await response.json() as { error?: string };
      if (!response.ok) throw new Error(data.error || "删除失败。");
      router.refresh();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "删除失败。"); }
    finally { setBusy(false); }
  }

  return <div className="journal-main">
    {isOwner && <form className="journal-composer card" onSubmit={publish}><div className="composer-head"><img className="avatar" src="/assets/site-avatar.png" alt="CHEN FUBIN 头像"/><div><strong>CHEN FUBIN</strong><small>写日志</small></div><span className="composer-private">仅站点访客可见</span></div><label className="sr-only" htmlFor="journal-content">日志内容</label><textarea id="journal-content" placeholder="输入日志内容…" value={content} onChange={e => setContent(e.target.value)} maxLength={2000} rows={5}/>{previews.length > 0 && <div className="preview-grid">{previews.map((url, i) => <div key={url} className="preview-image"><img src={url} alt={`待上传图片 ${i+1}`}/><button type="button" aria-label={`移除图片 ${i+1}`} onClick={() => setFiles(files.filter((_, index) => index !== i))}><X size={15}/></button></div>)}</div>}<div className="composer-footer"><label className="add-photo"><ImagePlus size={19}/> 添加图片<input type="file" accept="image/png,image/jpeg,image/webp" multiple onChange={e => { const selected = Array.from(e.target.files || []); if (selected.length + files.length > 4) { setError("每篇最多上传 4 张图片。"); return; } setFiles([...files, ...selected]); e.target.value = ""; }}/></label><span>{content.length} / 2000 · 最多 4 张图</span><button className="primary-button" type="submit" disabled={busy}>{busy ? "发布中…" : "发布日志"} <Send size={16}/></button></div></form>}
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="feed-heading"><span>全部动态</span><span>{initialPosts.length} POSTS</span></div>
    {initialPosts.length === 0 ? <div className="journal-empty card"><span className="empty-illustration">✳</span><h3>暂无日志</h3><p>{isOwner ? "发布第一篇日志。" : "尚无日志。"}</p></div> : <div className="post-list">{initialPosts.map(post => { const images = parseImages(post.images); return <article className="post-card card" key={post.id}><div className="post-author"><img className="avatar" src="/assets/site-avatar.png" alt="CHEN FUBIN 头像"/><div><strong>CHEN FUBIN</strong><time dateTime={post.createdAt}>{new Intl.DateTimeFormat("zh-CN", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Tokyo" }).format(new Date(post.createdAt))}</time></div>{isOwner && <button className="delete-post" type="button" disabled={busy} onClick={() => remove(post.id)} aria-label="删除这篇日志"><Trash2 size={17}/></button>}</div><p className="post-text">{post.content}</p>{images.length > 0 && <div className={`post-images post-images-${images.length}`}>{images.map((key, i) => <a href={`/api/journal/image/${encodeURIComponent(key)}`} target="_blank" rel="noreferrer" key={key}><img src={`/api/journal/image/${encodeURIComponent(key)}`} alt={`日志图片 ${i+1}`} loading="lazy" decoding="async"/></a>)}</div>}<div className="post-bottom"><span>✳ LIFE NOTE</span><span>♡</span></div></article>; })}</div>}
  </div>;
}
