"use client";

import { useState } from "react";
import { ArrowUpRight, Headphones, Gamepad2, Heart, Tv2 } from "lucide-react";
import { Mascots } from "../site-chrome";

const collections = {
  anime: {
    eyebrow: "ANIME ARCHIVE / 01", title: "动漫", accent: "作品", intro: "",
    items: [
      { title: "葬送的芙莉莲", sub: "FRIEREN", desc: "奇幻 · 旅途", symbol: "✦", theme: "mint" },
      { title: "孤独摇滚！", sub: "BOCCHI THE ROCK!", desc: "音乐 · 青春", symbol: "♫", theme: "pink" },
      { title: "紫罗兰永恒花园", sub: "VIOLET EVERGARDEN", desc: "剧情 · 成长", symbol: "✉", theme: "lilac" },
    ],
  },
  games: {
    eyebrow: "GAME LIBRARY / 02", title: "游戏", accent: "作品", intro: "",
    items: [
      { title: "碧蓝航线", sub: "AZUR LANE", desc: "舰船养成 · 信浓 / 武藏", symbol: "⚓", theme: "blue" },
      { title: "艾尔登法环", sub: "ELDEN RING", desc: "动作 · 开放世界", symbol: "◇", theme: "sand" },
      { title: "空洞骑士", sub: "HOLLOW KNIGHT", desc: "动作 · 探索", symbol: "☾", theme: "lilac" },
    ],
  },
  music: {
    eyebrow: "SOUND DIARY / 03", title: "音乐", accent: "列表", intro: "",
    items: [
      { title: "unravel", sub: "TK from 凛として時雨", desc: "ANIME / ROCK", symbol: "♫", theme: "pink" },
      { title: "群青", sub: "YOASOBI", desc: "J-POP / ENERGY", symbol: "✦", theme: "blue" },
      { title: "Avid", sub: "SawanoHiroyuki[nZk]:mizuki", desc: "CINEMATIC / NIGHT", symbol: "☾", theme: "lilac" },
    ],
  },
};

type Tab = keyof typeof collections;

export default function InterestsPage() {
  const [tab, setTab] = useState<Tab>("anime");
  const current = collections[tab];
  return <main id="main">
    <section className="subhero interests-hero"><div className="container subhero-inner"><div><span className="hero-kicker"><Heart size={15}/> SIDE B / AFTER HOURS</span><h1>兴趣收藏</h1><p>动漫 · 游戏 · 音乐</p><a href="#collection" className="secondary-button">打开收藏夹 <ArrowUpRight size={18}/></a></div><div className="interest-hero-art"><div className="interest-art-circle"><span>ANIME<br/>GAME · MUSIC</span></div><Mascots note="信浓与武藏"/></div></div></section>
    <section className="section-pad collection-section" id="collection"><div className="container"><div className="collection-top"><div><span className="eyebrow"><span className="eyebrow-dot"/> INTERESTS</span><h2>分类浏览<span className="pink-dot">.</span></h2></div></div><div className="collection-tabs" role="tablist" aria-label="兴趣分类"><button role="tab" aria-selected={tab === "anime"} className={tab === "anime" ? "active" : ""} onClick={() => setTab("anime")}><Tv2 size={18}/> 动漫 <small>ANIME</small></button><button role="tab" aria-selected={tab === "games"} className={tab === "games" ? "active" : ""} onClick={() => setTab("games")}><Gamepad2 size={18}/> 游戏 <small>GAMES</small></button><button role="tab" aria-selected={tab === "music"} className={tab === "music" ? "active" : ""} onClick={() => setTab("music")}><Headphones size={18}/> 音乐 <small>MUSIC</small></button></div><div className="collection-description"><span className="card-kicker">{current.eyebrow}</span><h3>{current.title}<em>{current.accent}</em></h3></div><div className="interest-grid" role="tabpanel">{current.items.map((item, i) => <article className="interest-card card" key={item.title}><div className={`interest-art ${item.theme}`}><span className="interest-art-number">0{i+1} / 03</span><span className="interest-art-symbol">{item.symbol}</span><span className="interest-art-tiny">{tab.toUpperCase()} COLLECTION</span></div><div className="interest-body"><span className="card-kicker">{item.sub}</span><h4>{item.title}</h4><p>{item.desc}</p></div></article>)}</div></div></section>
  </main>;
}
