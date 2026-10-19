"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Menu, Music2, Volume2, X } from "lucide-react";

const nav = [
  { href: "/", label: "个人简历", en: "PROFILE" },
  { href: "/interests", label: "兴趣收藏", en: "INTERESTS" },
  { href: "/journal", label: "生活日志", en: "JOURNAL" },
];
const petals = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37 + 9) % 100}%`,
  delay: `${-(i * 1.37)}s`,
  duration: `${12 + (i % 5) * 2}s`,
  size: `${8 + (i % 4) * 3}px`,
}));

export function PageLink({ href, onClick, ...props }: React.ComponentProps<"a"> & { href: string }) {
  const router = useRouter();
  return <a href={href} {...props} onMouseEnter={event => { props.onMouseEnter?.(event); if (window.location.pathname !== href) router.prefetch(href); }} onFocus={event => { props.onFocus?.(event); if (window.location.pathname !== href) router.prefetch(href); }} onClick={event => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (window.location.pathname === href) return;
    try { router.push(href); }
    catch { window.location.assign(href); return; }
  }}/>;
}

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const [intro, setIntro] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [menu, setMenu] = useState(false);
  const path = usePathname();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [track, setTrack] = useState<string | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicNotice, setMusicNotice] = useState("");

  useEffect(() => {
    if (!sessionStorage.getItem("cfb-entered")) setIntro(true);
    let cancelled = false;
    async function findMusic() {
      const audio = audioRef.current;
      if (!audio) return;
      for (const [url, type] of [["/music/background.mp3", "audio/mpeg"], ["/music/background.flac", "audio/flac"]]) {
        if (type === "audio/flac" && !audio.canPlayType("audio/flac") && !audio.canPlayType("audio/x-flac")) continue;
        try {
          const response = await fetch(url, { method: "HEAD" });
          const contentType = response.headers.get("content-type") || "";
          if (response.ok && (contentType.startsWith("audio/") || contentType.includes("octet-stream"))) {
            if (cancelled) return;
            audio.src = url;
            audio.loop = true;
            const savedTime = Number(sessionStorage.getItem("cfb-music-time"));
            if (Number.isFinite(savedTime) && savedTime > 0) {
              const restore = () => { try { audio.currentTime = savedTime; } catch { /* wait for metadata */ } };
              audio.addEventListener("loadedmetadata", restore, { once: true });
              if (audio.readyState >= 1) restore();
            }
            setTrack(url);
            if (sessionStorage.getItem("cfb-entered") && localStorage.getItem("cfb-music-off") !== "1") {
              try { await audio.play(); setMusicPlaying(true); } catch { setMusicPlaying(false); }
            }
            return;
          }
        } catch { /* try the next local file */ }
      }
    }
    void findMusic();
    return () => { cancelled = true; };
  }, []);

  function enter() {
    if (track && audioRef.current && localStorage.getItem("cfb-music-off") !== "1") {
      void audioRef.current.play().then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false));
    }
    setLeaving(true);
    sessionStorage.setItem("cfb-entered", "1");
    window.setTimeout(() => { setIntro(false); setLeaving(false); }, 620);
  }

  function toggleMusic() {
    const audio = audioRef.current;
    if (!track || !audio) {
      setMusicNotice("暂未添加音乐");
      window.setTimeout(() => setMusicNotice(""), 2400);
      return;
    }
    if (audio.paused) {
      localStorage.removeItem("cfb-music-off");
      void audio.play().then(() => setMusicPlaying(true)).catch(() => setMusicNotice("浏览器已阻止播放，请再点一次"));
    } else {
      audio.pause();
      localStorage.setItem("cfb-music-off", "1");
      setMusicPlaying(false);
    }
  }

  return <>
    <a className="skip-link" href="#main">跳转到正文</a>
    <audio ref={audioRef} preload="metadata" aria-hidden="true" onTimeUpdate={event => sessionStorage.setItem("cfb-music-time", String(event.currentTarget.currentTime))} onEnded={() => setMusicPlaying(false)}/>
    <div className="petal-field" aria-hidden="true">{petals.map((petal, i) => <span key={i} className="petal" style={{ "--petal-left": petal.left, "--petal-delay": petal.delay, "--petal-duration": petal.duration, "--petal-size": petal.size } as React.CSSProperties}/>)}</div>
    {intro && <div className={`intro-screen ${leaving ? "intro-leaving" : ""}`} role="dialog" aria-label="进入网站">
      <div className="intro-inner">
        <div className="intro-glow intro-glow-blue"/><div className="intro-glow intro-glow-pink"/>
        <div className="intro-orbit intro-orbit-one"/><div className="intro-orbit intro-orbit-two"/>
        <span className="intro-overline">CHEN FUBIN</span>
        <span className="intro-symbol">✦</span>
        <h1>欢迎来到我的个人网站</h1>
        <p lang="ja">ようこそ</p>
        <button type="button" className="primary-button intro-enter" onClick={enter}>点击进入 <ArrowUpRight size={18}/></button>
        <span className="intro-foot">PORTFOLIO / 2026</span>
      </div>
    </div>}
    <header className="site-header">
      <div className="header-inner container">
        <PageLink className="brand" href="/" aria-label="CHEN FUBIN 的首页"><span className="brand-icon"><img src="/assets/site-avatar.png" alt="" /></span><span><strong>CHEN FUBIN</strong><small>PERSONAL SPACE</small></span></PageLink>
        <nav className={`main-nav ${menu ? "nav-open" : ""}`} aria-label="主导航">
          {nav.map((item, i) => <PageLink key={item.href} href={item.href} className={path === item.href ? "active" : ""} onClick={() => setMenu(false)}><span className="nav-number">0{i + 1}</span>{item.label}<small>{item.en}</small></PageLink>)}
        </nav>
        <a className="header-email" href="mailto:shunrong233@gmail.com">联系我 <ArrowUpRight size={16}/></a>
        <button className={`music-toggle ${musicPlaying ? "is-playing" : ""}`} type="button" aria-label={musicPlaying ? "暂停背景音乐" : "播放背景音乐"} title={musicPlaying ? "暂停音乐" : "播放音乐"} aria-pressed={musicPlaying} onClick={toggleMusic}>{musicPlaying ? <Volume2 size={18}/> : <Music2 size={18}/>}</button>
        <button className="menu-toggle" type="button" aria-label={menu ? "关闭菜单" : "打开菜单"} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X size={22}/> : <Menu size={22}/>}</button>
      </div>
    </header>
    {children}
    {musicNotice && <div className="music-notice" role="status">{musicNotice}</div>}
    <footer className="site-footer"><div className="container footer-main"><div><img className="footer-avatar" src="/assets/site-avatar.png" alt=""/><strong>CHEN FUBIN</strong><p>Follow your heart</p></div><div className="footer-links"><PageLink href="/">个人简历</PageLink><PageLink href="/interests">兴趣收藏</PageLink><PageLink href="/journal">生活日志</PageLink><a href="mailto:shunrong233@gmail.com">Email ↗</a></div></div><div className="container footer-bottom"><span>© 2026 CHEN FUBIN</span><span>Q 版角色素材：<a href="https://wiki.biligame.com/blhx/文件:信浓Q版立绘.png" target="_blank" rel="noreferrer">信浓</a> / <a href="https://wiki.biligame.com/blhx/文件:武藏Q版立绘.png" target="_blank" rel="noreferrer">武藏</a> · 碧蓝航线 BWIKI；角色版权归原权利方。音乐来源：SHIFT UP。</span></div></footer>
  </>;
}

export function Mascots({ note = "欢迎" }: { note?: string }) {
  const [active, setActive] = useState<"shinano" | "musashi" | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  function greet(character: "shinano" | "musashi") {
    if (timer.current) clearTimeout(timer.current);
    setActive(character);
    timer.current = setTimeout(() => setActive(null), 2100);
  }
  return <div className="mascot-group"><button className={`mascot mascot-shinano ${active === "shinano" ? "is-waving" : ""}`} type="button" aria-label="与信浓互动" onClick={() => greet("shinano")}><img src="/assets/shinano-chibi.png" alt="碧蓝航线信浓 Q 版"/><span>信浓</span></button><button className={`mascot mascot-musashi ${active === "musashi" ? "is-waving" : ""}`} type="button" aria-label="与武藏互动" onClick={() => greet("musashi")}><img src="/assets/musashi-chibi.png" alt="碧蓝航线武藏 Q 版"/><span>武藏</span></button>{active && <span className="mascot-bubble" role="status">{note} ✦</span>}</div>;
}
