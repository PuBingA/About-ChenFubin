"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Gamepad2, Headphones, ImagePlus, Plus, Trash2, Tv2, X } from "lucide-react";
import { optimizeUpload } from "../image-upload";

type Tab = "anime" | "games" | "music";
type InterestCard = { id: string; category: string; title: string; subtitle: string; description: string; imageKey: string; createdAt: string };

const collections = {
  anime: {
    eyebrow: "ANIME ARCHIVE / 01", title: "动漫", accent: "作品",
    items: [
      { title: "葬送的芙莉莲", sub: "FRIEREN", desc: "奇幻 · 旅途", symbol: "✦", theme: "mint" },
      { title: "孤独摇滚！", sub: "BOCCHI THE ROCK!", desc: "音乐 · 青春", symbol: "♫", theme: "pink" },
      { title: "紫罗兰永恒花园", sub: "VIOLET EVERGARDEN", desc: "剧情 · 成长", symbol: "✉", theme: "lilac" },
    ],
  },
  games: {
    eyebrow: "GAME LIBRARY / 02", title: "游戏", accent: "作品",
    items: [
      { title: "碧蓝航线", sub: "AZUR LANE", desc: "舰船养成 · 信浓 / 武藏", symbol: "⚓", theme: "blue" },
      { title: "艾尔登法环", sub: "ELDEN RING", desc: "动作 · 开放世界", symbol: "◇", theme: "sand" },
      { title: "空洞骑士", sub: "HOLLOW KNIGHT", desc: "动作 · 探索", symbol: "☾", theme: "lilac" },
    ],
  },
  music: {
    eyebrow: "SOUND DIARY / 03", title: "音乐", accent: "列表",
    items: [
      { title: "unravel", sub: "TK from 凛として時雨", desc: "ANIME / ROCK", symbol: "♫", theme: "pink" },
      { title: "群青", sub: "YOASOBI", desc: "J-POP / ENERGY", symbol: "✦", theme: "blue" },
      { title: "Avid", sub: "SawanoHiroyuki[nZk]:mizuki", desc: "CINEMATIC / NIGHT", symbol: "☾", theme: "lilac" },
    ],
  },
};

export function InterestCollection({ initialCards, isOwner }: { initialCards: InterestCard[]; isOwner: boolean }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("anime");
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const current = collections[tab];
  const saved = initialCards.filter(card => card.category === tab && !card.id.startsWith("sample:"));
  const hiddenSamples = new Set(initialCards.filter(card => card.id.startsWith("sample:")).map(card => card.id));

  useEffect(() => {
    if (!file) { setPreview(""); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  async function publish(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!title.trim() || !subtitle.trim() || !description.trim() || !file) { setError("请填写标题、副标题、文字描述并选择图片。"); return; }
    setBusy(true);
    try {
      const body = new FormData();
      body.set("category", tab);
      body.set("title", title.trim());
      body.set("subtitle", subtitle.trim());
      body.set("description", description.trim());
      body.set("image", await optimizeUpload(file));
      const response = await fetch("/api/interests", { method: "POST", body });
      const data = await response.json() as { error?: string };
      if (!response.ok) throw new Error(data.error || "添加失败，请稍后重试。");
      setTitle(""); setSubtitle(""); setDescription(""); setFile(null); setEditing(false);
      router.refresh();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "添加失败，请稍后重试。"); }
    finally { setBusy(false); }
  }

  async function remove(id: string) {
    if (!window.confirm("确定删除这张收藏卡片吗？")) return;
    setError(""); setBusy(true);
    try {
      const response = await fetch(`/api/interests/${encodeURIComponent(id)}`, { method: "DELETE" });
      const data = await response.json() as { error?: string };
      if (!response.ok) throw new Error(data.error || "删除失败。");
      router.refresh();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "删除失败。"); }
    finally { setBusy(false); }
  }

  return <section className="section-pad collection-section" id="collection"><div className="container">
    <div className="collection-top"><div><span className="eyebrow"><span className="eyebrow-dot"/> INTERESTS</span><h2>分类浏览<span className="pink-dot">.</span></h2></div>{isOwner && <button className="secondary-button collection-add" type="button" onClick={() => { setEditing(!editing); setError(""); }}>{editing ? <><X size={17}/> 收起表单</> : <><Plus size={17}/> 添加收藏</>}</button>}</div>
    <div className="collection-tabs" role="tablist" aria-label="兴趣分类"><button role="tab" aria-selected={tab === "anime"} className={tab === "anime" ? "active" : ""} onClick={() => { setTab("anime"); setError(""); }}><Tv2 size={18}/> 动漫 <small>ANIME</small></button><button role="tab" aria-selected={tab === "games"} className={tab === "games" ? "active" : ""} onClick={() => { setTab("games"); setError(""); }}><Gamepad2 size={18}/> 游戏 <small>GAMES</small></button><button role="tab" aria-selected={tab === "music"} className={tab === "music" ? "active" : ""} onClick={() => { setTab("music"); setError(""); }}><Headphones size={18}/> 音乐 <small>MUSIC</small></button></div>
    {isOwner && editing && <form className="interest-composer card" onSubmit={publish}><div className="interest-composer-heading"><div><span className="card-kicker">NEW COLLECTION</span><h3>添加到{current.title}</h3></div><span>图片 · 副标题 · 标题 · 描述</span></div><div className="interest-form-grid"><label className={`interest-upload ${preview ? "has-preview" : ""}`}>{preview ? <img src={preview} alt="即将上传的卡片图片"/> : <><ImagePlus size={31}/><span>选择封面图片</span><small>JPG / PNG / WebP · 不超过 5 MB</small></>}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={e => setFile(e.target.files?.[0] || null)}/></label><div className="interest-fields"><label>副标题 / 歌手 / 原文名<input value={subtitle} onChange={e => setSubtitle(e.target.value)} maxLength={80} placeholder="显示在卡片标题上方" required/></label><label>标题<input value={title} onChange={e => setTitle(e.target.value)} maxLength={80} placeholder="作品或歌曲名称" required/></label><label>文字描述<textarea value={description} onChange={e => setDescription(e.target.value)} maxLength={300} rows={4} placeholder="写一段简单介绍" required/></label><button className="primary-button" type="submit" disabled={busy}>{busy ? "添加中…" : "添加卡片"} <Plus size={16}/></button></div></div></form>}
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="collection-description"><span className="card-kicker">{current.eyebrow}</span><h3>{current.title}<em>{current.accent}</em></h3></div>
    <div className="interest-grid" role="tabpanel">{saved.map(card => <article className="interest-card card" key={card.id}><div className="interest-art interest-art-image"><img src={`/api/interests/image/${encodeURIComponent(card.imageKey)}`} alt={card.title} loading="lazy" decoding="async"/>{isOwner && <button type="button" className="interest-delete" disabled={busy} onClick={() => remove(card.id)} aria-label={`删除 ${card.title}`}><Trash2 size={17}/></button>}</div><div className="interest-body"><span className="card-kicker">{card.subtitle}</span><h4>{card.title}</h4><p>{card.description}</p></div></article>)}{current.items.map((item, i) => hiddenSamples.has(`sample:${tab}:${i}`) ? null : <article className="interest-card card" key={item.title}><div className={`interest-art ${item.theme}`}><span className="interest-art-number">0{i+1} / 03</span><span className="interest-art-symbol">{item.symbol}</span><span className="interest-art-tiny">{tab.toUpperCase()} COLLECTION</span>{isOwner && <button type="button" className="interest-delete" disabled={busy} onClick={() => remove(`sample:${tab}:${i}`)} aria-label={`删除 ${item.title}`}><Trash2 size={17}/></button>}</div><div className="interest-body"><span className="card-kicker">{item.sub}</span><h4>{item.title}</h4><p>{item.desc}</p></div></article>)}</div>
  </div></section>;
}
