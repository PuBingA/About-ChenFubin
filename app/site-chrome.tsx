"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const nav = [
  { href: "/", label: "个人简历", en: "PROFILE" },
  { href: "/interests", label: "兴趣收藏", en: "INTERESTS" },
  { href: "/journal", label: "生活日志", en: "JOURNAL" },
];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const [intro, setIntro] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [menu, setMenu] = useState(false);
  const [path, setPath] = useState("/");

  useEffect(() => {
    setPath(window.location.pathname);
    if (!sessionStorage.getItem("cfb-entered")) setIntro(true);
  }, []);

  function enter() {
    setLeaving(true);
    sessionStorage.setItem("cfb-entered", "1");
    window.setTimeout(() => { setIntro(false); setLeaving(false); }, 620);
  }

  return <>
    <a className="skip-link" href="#main">跳转到正文</a>
    {intro && <div className={`intro-screen ${leaving ? "intro-leaving" : ""}`} role="dialog" aria-label="进入个人主页">
      <div className="intro-inner">
        <div className="intro-orbit intro-orbit-one"/><div className="intro-orbit intro-orbit-two"/>
        <span className="intro-overline">CHEN FUBIN · PERSONAL SPACE</span>
        <span className="intro-symbol">✦</span>
        <h1>欢迎来到我的<br/><em>小小世界</em></h1>
        <p>技术、故事和正在发生的生活。</p>
        <button type="button" className="primary-button intro-enter" onClick={enter}>点击进入 <ArrowUpRight size={18}/></button>
        <span className="intro-foot">2026 · TOKYO / SHANGHAI</span>
      </div>
    </div>}
    <header className="site-header">
      <div className="header-inner container">
        <a className="brand" href="/" aria-label="CHEN FUBIN 的首页"><span className="brand-icon">✳</span><span><strong>CHEN FUBIN</strong><small>PERSONAL SPACE</small></span></a>
        <nav className={`main-nav ${menu ? "nav-open" : ""}`} aria-label="主导航">
          {nav.map((item, i) => <a key={item.href} href={item.href} className={path === item.href ? "active" : ""} onClick={() => setMenu(false)}><span className="nav-number">0{i + 1}</span>{item.label}<small>{item.en}</small></a>)}
        </nav>
        <a className="header-email" href="mailto:shunrong233@gmail.com">联系我 <ArrowUpRight size={16}/></a>
        <button className="menu-toggle" type="button" aria-label={menu ? "关闭菜单" : "打开菜单"} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X size={22}/> : <Menu size={22}/>}</button>
      </div>
    </header>
    {children}
    <footer className="site-footer"><div className="container footer-main"><div><span className="footer-star">✳</span><strong>继续探索，继续记录。</strong><p>代码之外，也有海风与星光。</p></div><div className="footer-links"><a href="/">个人简历</a><a href="/interests">兴趣收藏</a><a href="/journal">生活日志</a><a href="mailto:shunrong233@gmail.com">Email ↗</a></div></div><div className="container footer-bottom"><span>© 2026 CHEN FUBIN</span><span>Q 版角色素材：<a href="https://wiki.biligame.com/blhx/文件:信浓Q版立绘.png" target="_blank" rel="noreferrer">信浓</a> / <a href="https://wiki.biligame.com/blhx/文件:武藏Q版立绘.png" target="_blank" rel="noreferrer">武藏</a> · 碧蓝航线 BWIKI；角色版权归原权利方。</span></div></footer>
  </>;
}

export function Mascots({ note = "今天也要元气满满 ✦" }: { note?: string }) {
  const [talking, setTalking] = useState(false);
  return <div className="mascot-group"><button className="mascot mascot-shinano" type="button" aria-label="与信浓互动" onClick={() => setTalking(!talking)}><img src="/assets/shinano-chibi.png" alt="碧蓝航线信浓 Q 版"/><span>信浓</span></button><button className="mascot mascot-musashi" type="button" aria-label="与武藏互动" onClick={() => setTalking(!talking)}><img src="/assets/musashi-chibi.png" alt="碧蓝航线武藏 Q 版"/><span>武藏</span></button>{talking && <span className="mascot-bubble" role="status">{note}</span>}</div>;
}
