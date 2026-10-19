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
    <section className="subhero journal-hero"><div className="container journal-hero-inner"><div><span className="hero-kicker">✳ &nbsp; LIFE IN FRAGMENTS</span><h1>把日常，<br/><em>写成小故事。</em></h1><p>一些文字、几张照片，留住值得回看的瞬间。</p></div><div className="journal-hero-note"><span>DEAR DIARY,</span><strong>生活正在<br/>持续更新中。</strong><span>✦ ✦ ✦</span></div></div></section>
    <section className="section-pad journal-section"><div className="container journal-layout"><aside className="journal-sidebar"><span className="eyebrow"><span className="eyebrow-dot"/> PERSONAL JOURNAL</span><h2>生活日志<span className="pink-dot">.</span></h2><p>这里像一个小小的朋友圈。以后我会在这里分享生活、想法与图片。</p><div className="journal-sidebar-deco"><span>日常片段</span><strong>✳</strong><small>EST. 2026</small></div></aside><JournalFeed initialPosts={posts} isOwner={isOwner}/></div></section>
  </main>;
}
