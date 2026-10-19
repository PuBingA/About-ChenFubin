"use client";

import { useState } from "react";
import { ArrowUpRight, Headphones, Gamepad2, Heart, Tv2 } from "lucide-react";
import { Mascots } from "../site-chrome";

const collections = {
  anime: {
    eyebrow: "ANIME ARCHIVE / 01", title: "屏幕里的", accent: "故事", intro: "从细腻的叙事到令人回味的配乐，喜欢那些能在心里留下很久的作品。",
    items: [
      { title: "葬送的芙莉莲", sub: "FRIEREN", desc: "时间走远之后，人与人的相遇仍有回响。", symbol: "✦", theme: "mint" },
      { title: "孤独摇滚！", sub: "BOCCHI THE ROCK!", desc: "有点笨拙，却用音乐勇敢地走向世界。", symbol: "♫", theme: "pink" },
      { title: "紫罗兰永恒花园", sub: "VIOLET EVERGARDEN", desc: "那些难以说出口的感情，终究可以被传达。", symbol: "✉", theme: "lilac" },
    ],
  },
  games: {
    eyebrow: "GAME LIBRARY / 02", title: "沉浸的", accent: "世界", intro: "故事、探索与挑战，总能让平凡的一天多一层想象。",
    items: [
      { title: "碧蓝航线", sub: "AZUR LANE", desc: "喜欢信浓与武藏，也喜欢港区里轻松的日常。", symbol: "⚓", theme: "blue" },
      { title: "艾尔登法环", sub: "ELDEN RING", desc: "广阔、危险，也充满令人难忘的发现。", symbol: "◇", theme: "sand" },
      { title: "空洞骑士", sub: "HOLLOW KNIGHT", desc: "在安静而辽阔的地下王国里寻找答案。", symbol: "☾", theme: "lilac" },
    ],
  },
  music: {
    eyebrow: "SOUND DIARY / 03", title: "循环播放的", accent: "旋律", intro: "写代码、散步和发呆的时候，都有一份合适的背景音乐。",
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
    <section className="subhero interests-hero"><div className="container subhero-inner"><div><span className="hero-kicker"><Heart size={15}/> SIDE B / AFTER HOURS</span><h1>代码之外，<br/><em>还有热爱。</em></h1><p>动漫、游戏与音乐，是我给日常保留的另一种色彩。</p><a href="#collection" className="secondary-button">打开收藏夹 <ArrowUpRight size={18}/></a></div><div className="interest-hero-art"><div className="interest-art-circle"><span>好きなものを、<br/>大切に。</span></div><Mascots note="港区伙伴今天也来串门啦 ✦"/></div></div></section>
    <section className="section-pad collection-section" id="collection"><div className="container"><div className="collection-top"><div><span className="eyebrow"><span className="eyebrow-dot"/> MY LITTLE UNIVERSE</span><h2>心动收藏夹<span className="pink-dot">.</span></h2></div><p>这是一份可以慢慢生长的兴趣清单。</p></div><div className="collection-tabs" role="tablist" aria-label="兴趣分类"><button role="tab" aria-selected={tab === "anime"} className={tab === "anime" ? "active" : ""} onClick={() => setTab("anime")}><Tv2 size={18}/> 动漫 <small>ANIME</small></button><button role="tab" aria-selected={tab === "games"} className={tab === "games" ? "active" : ""} onClick={() => setTab("games")}><Gamepad2 size={18}/> 游戏 <small>GAMES</small></button><button role="tab" aria-selected={tab === "music"} className={tab === "music" ? "active" : ""} onClick={() => setTab("music")}><Headphones size={18}/> 音乐 <small>MUSIC</small></button></div><div className="collection-description"><span className="card-kicker">{current.eyebrow}</span><h3>{current.title}<em>{current.accent}</em></h3><p>{current.intro}</p></div><div className="interest-grid" role="tabpanel">{current.items.map((item, i) => <article className="interest-card card" key={item.title}><div className={`interest-art ${item.theme}`}><span className="interest-art-number">0{i+1} / 03</span><span className="interest-art-symbol">{item.symbol}</span><span className="interest-art-tiny">{tab.toUpperCase()} COLLECTION</span></div><div className="interest-body"><span className="card-kicker">{item.sub}</span><h4>{item.title}</h4><p>{item.desc}</p></div></article>)}</div><p className="sample-note">* 碧蓝航线及信浓、武藏为已确认的兴趣；其他作品和歌单是可替换的展示示例。页面不提供音乐播放。</p></div></section>
    <section className="interest-bottom"><div className="container"><div><span className="eyebrow">MORE TO EXPLORE</span><h2>喜欢的事物，<br/><em>会一直增加。</em></h2><p>也许下一次，我会把新发现写进生活日志。</p><a href="/journal" className="primary-button">看看生活日志 <ArrowUpRight size={18}/></a></div><div className="interest-bottom-stamp">✳<small>KEEP<br/>LOVING</small></div></div></section>
  </main>;
}
