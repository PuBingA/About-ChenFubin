import { desc } from "drizzle-orm";
import { getDb } from "../../db";
import { journalPosts } from "../../db/schema";
import { getChatGPTUser } from "../chatgpt-auth";
import { JournalFeed } from "./post-client";

export const dynamic = "force-dynamic";

export default async function JournalPage() {
  const user = await getChatGPTUser();
  const isOwner = user?.email.toLowerCase() === "shunrong233@gmail.com";
  const posts = await getDb().select().from(journalPosts).orderBy(desc(journalPosts.createdAt));
  return <main id="main">
    <section className="subhero journal-hero"><div className="container journal-hero-inner"><div><span className="hero-kicker">✳ &nbsp; JOURNAL</span><h1>生活日志</h1><p>文字 · 图片</p></div><div className="journal-hero-note"><span>JOURNAL</span><strong className="journal-hero-phrase">Life is fantastic</strong><span>2026 —</span></div></div></section>
    <section className="section-pad journal-section"><div className="container journal-layout"><aside className="journal-sidebar"><span className="eyebrow"><span className="eyebrow-dot"/> PERSONAL JOURNAL</span><h2>生活日志<span className="pink-dot">.</span></h2><p>Love everything</p><div className="journal-sidebar-deco"><span>日志</span><strong>✳</strong><small>EST. 2026</small></div></aside><JournalFeed initialPosts={posts} isOwner={isOwner}/></div></section>
  </main>;
}
