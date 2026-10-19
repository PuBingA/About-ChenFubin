import { desc } from "drizzle-orm";
import { ArrowUpRight, Heart } from "lucide-react";
import { getDb } from "../../db";
import { interestCards } from "../../db/schema";
import { getChatGPTUser } from "../chatgpt-auth";
import { Mascots } from "../site-chrome";
import { InterestCollection } from "./collection-client";

export const dynamic = "force-dynamic";

export default async function InterestsPage() {
  const user = await getChatGPTUser();
  const isOwner = user?.email.toLowerCase() === "shunrong233@gmail.com";
  const cards = await getDb().select().from(interestCards).orderBy(desc(interestCards.createdAt));
  return <main id="main">
    <section className="subhero interests-hero"><div className="container subhero-inner"><div><span className="hero-kicker"><Heart size={15}/> SIDE B / AFTER HOURS</span><h1>兴趣收藏</h1><p>动漫 · 游戏 · 音乐</p><a href="#collection" className="secondary-button">打开收藏夹 <ArrowUpRight size={18}/></a></div><div className="interest-hero-art"><div className="interest-art-circle"><span>ANIME<br/>GAME · MUSIC</span></div><Mascots note="信浓与武藏"/></div></div></section>
    <InterestCollection initialCards={cards} isOwner={isOwner}/>
  </main>;
}
