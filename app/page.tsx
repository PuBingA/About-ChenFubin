import { ArrowDown, ArrowUpRight, Code2, Sparkles } from "lucide-react";
import { Mascots, PageLink } from "./site-chrome";

const awards = [
  ["2026", "奖学金", "早稻田大学自费留学生部分学费减免奖学金", "学费减免"],
  ["2025", "创新竞赛", "第二届“SSE Cup 海聚英才”上海创新大赛", "二等奖"],
  ["2025", "校内竞赛", "第十九届“挑战杯”同济大学校内赛", "一等奖"],
  ["2023", "奖学金", "同济大学优秀学生奖学金", "二等奖学金"],
  ["2022", "校内竞赛", "同济大学新生结构竞赛", "三等奖"],
];

const projects = [
  { no: "01", year: "2025.11 — 2026.06", role: "项目负责人", title: "实时协同编程共享终端的细粒度动态权限控制", text: "在同济大学范鸿飞教授实验室，设计访问控制、文件路径约束与命令语义分类三级机制；引入大模型辅助高风险命令审查，并在 CoVSCode 中实现原型与可用性验证。", tags: ["权限控制", "LLM 风险分析", "CoVSCode"], icon: "⌘", url: "https://github.com/cscw-and-se/collaboration-tools/tree/test-authority-management" },
  { no: "02", year: "2025.04 — 2025.06", role: "项目成员", title: "基于 ROS 的多车协同建图系统", text: "在同济大学张林教授实验室，主导基于 ALOAM 的单车 LiDAR 建图模块，达到约 20 cm 精度；使用 PointRCNN 识别三维点云目标，在 Gazebo 中验证多传感器城市场景。", tags: ["ROS", "ALOAM", "PointRCNN", "Gazebo"], icon: "◇", url: "https://github.com/Eurekahah/mr_slam_eureka" },
];

const moreProjects = [
  ["2025.02 — 04", "MaintainMind 飞机发动机智能运维平台", "参与 CNN-LSTM 与 CNN-Transformer 剩余寿命预测框架，以及设备中心、报告管理和数据仿真功能。", "预测性维护 · Web", "https://github.com/Augensternst/TJ-Software-management"],
  ["2024.09 — 12", "3D Gaussian Splatting 建模 Web 应用", "部署 3DGS 框架，搭建从视频上传到点云模型生成的自动化后端流程。", "3DGS · Ubuntu", "https://github.com/graphdeco-inria/gaussian-splatting"],
  ["2024.09 — 12", "儿童 AI 语言学习助手", "使用 Vue、讯飞语音识别 API 与生成式 AI，制作儿童友好的语言学习界面。", "Vue · 语音识别", "https://github.com/Augensternst/TJ-Software-Engineering"],
  ["2024.09 — 11", "乐器交易电商平台", "负责以 Vue、Spring Boot 与 MySQL 开发交易平台，并接入通义千问提供学习建议。", "Vue · Spring Boot", "https://github.com/w1ntercube/TJ-SE-Design"],
  ["2024.06 — 08", "植物养护论坛与百科", "主导 Vue 前端，实现论坛与百科的响应式界面、动态背景和后端对接。", "Vue · UI/UX", "https://github.com/eth1ear/FlowersWhispering"],
  ["2023.11 — 2024.01", "Cocos2d-x 塔防游戏", "以 C++ 和 Cocos2d-x 实现地图、炮塔、敌人、波次和胜负逻辑。", "C++ · Cocos2d-x", "https://github.com/PuBingA/WuHuAirline"],
];

function SectionTitle({ num, eyebrow, title, accent, desc }: { num: string; eyebrow: string; title: string; accent: string; desc?: string }) {
  return <div className="section-title"><div><span className="eyebrow"><span className="eyebrow-dot"/> {num} / {eyebrow}</span><h2>{title}<em>{accent}</em></h2></div>{desc && <p>{desc}</p>}</div>;
}

export default function Home() {
  return <main id="main">
    <section className="hero home-hero" id="top"><div className="hero-sheen"/><div className="hero-light hero-light-one"/><div className="hero-light hero-light-two"/><div className="hero-spark hero-spark-one">✦</div><div className="hero-spark hero-spark-two">✧</div><div className="container hero-layout"><div className="hero-copy"><span className="hero-kicker"><Sparkles size={15}/> CHEN FUBIN</span><h1>你好，我是<br/><span>CHEN FUBIN.</span></h1><div className="hero-deco" aria-hidden="true"><span/><span/><span/></div><div className="hero-buttons"><a className="primary-button" href="#about">查看简历 <ArrowUpRight size={18}/></a><PageLink className="secondary-button" href="/interests">兴趣页 <ArrowUpRight size={18}/></PageLink></div></div><div className="hero-feature"><div className="feature-top"><span>PERSONAL FILE</span><span>№ 001</span></div><div className="feature-main"><div className="feature-japanese" lang="ja">満ちてゆく</div><div className="feature-japanese-rule" aria-hidden="true"><span>✦</span></div></div><div className="feature-foot"><span>CHEN FUBIN</span><span className="feature-flower">✳</span></div><Mascots note="欢迎"/></div></div><a href="#about" className="hero-scroll" aria-label="向下浏览"><ArrowDown size={17}/> SCROLL TO EXPLORE</a></section>



    <section className="section-pad" id="about"><div className="container"><SectionTitle num="01" eyebrow="ABOUT & EDUCATION" title="教育" accent="经历"/><div className="about-grid"><div className="about-card card"><span className="card-kicker">PROFILE</span><h3>个人简介</h3><p>本科毕业于同济大学软件工程专业，2026 年 9 月起就读于早稻田大学。主要关注 AI Agent、计算机视觉和软件工程。</p><div className="about-mark"><Code2 size={24}/><span>SOFTWARE ENGINEERING</span></div></div><div className="education-stack"><article className="education-card card"><div className="edu-copy"><span className="card-kicker">2026.09 — 至今 / MASTER</span><h3>早稻田大学</h3><p>Waseda University · 硕士阶段</p></div><div className="edu-crest waseda"><img src="/assets/waseda-logo.png" alt="早稻田大学校徽"/></div></article><article className="education-card card"><div className="edu-copy"><span className="card-kicker">2022.09 — 2026.07 / BACHELOR</span><h3>同济大学</h3><p>Tongji University · 工学学士</p></div><div className="edu-crest tongji"><img src="/assets/tongji-logo-official.png" alt="同济大学校徽"/></div></article></div></div></div></section>

    <section className="section-pad tinted-section" id="awards"><div className="container"><SectionTitle num="02" eyebrow="MILESTONES" title="竞赛与" accent="荣誉"/><div className="award-list">{awards.map(([year, type, title, result], i) => <div className="award-item" key={title}><span className="award-index">0{i+1}</span><span className="award-year">{year}</span><div><span className="mini-label">{type}</span><h3>{title}</h3></div><strong>{result}</strong><ArrowUpRight size={18}/></div>)}</div></div></section>

    <section className="section-pad" id="projects"><div className="container"><SectionTitle num="03" eyebrow="SELECTED WORK" title="做过的" accent="项目"/><div className="project-grid">{projects.map((p) => <a className="project-card card project-link" key={p.no} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`查看 ${p.title} 的 GitHub 仓库`}><div className="project-visual"><span className="project-id">PROJECT / {p.no}</span><span className="project-glyph">{p.icon}</span><span className="project-visual-caption">GITHUB <ArrowUpRight size={16}/></span></div><div className="project-info"><span className="card-kicker">{p.year} · {p.role}</span><h3>{p.title}</h3><p>{p.text}</p><div className="tag-list">{p.tags.map(t => <span key={t}>{t}</span>)}</div></div></a>)}</div></div></section>

    <section className="section-pad soft-section" id="more"><div className="container"><SectionTitle num="04" eyebrow="MORE EXPERIENCE" title="更多" accent="项目实践"/><div className="more-grid">{moreProjects.map(([year, title, text, stack, url], i) => <a className="more-card card project-link" key={title} href={url} target="_blank" rel="noopener noreferrer" aria-label={`查看 ${title} 的 GitHub 仓库`}><div className="more-top"><span>0{i+1}</span><span>{year}</span></div><h3>{title}</h3><p>{text}</p><span className="more-stack">{stack} <ArrowUpRight size={15}/></span></a>)}</div></div></section>

    <section className="section-pad" id="skills"><div className="container"><SectionTitle num="05" eyebrow="SKILLS" title="技术与" accent="语言"/><div className="skills-grid"><article className="skill-card card"><span className="skill-symbol">&lt;/&gt;</span><span className="card-kicker">PROGRAMMING</span><h3>开发技术</h3><p>C/C++、Java、Python、HTML、CSS、JavaScript；Vue、Spring Boot、MySQL；Windows 与 Linux 虚拟机环境。</p></article><article className="skill-card card"><span className="skill-symbol">✧</span><span className="card-kicker">INTERESTS</span><h3>研究关注</h3><p>AI Agent、计算机视觉、语音识别与软件工程；有使用 OpenAI、Qwen、Claude 等大模型工具的经验。</p></article><article className="skill-card card"><span className="skill-symbol">あ</span><span className="card-kicker">LANGUAGES</span><h3>语言能力</h3><p>中文母语；英语 CET-4、CET-6 合格，TOEIC L&amp;R 905；日语 JLPT N2 156。</p></article></div></div></section>

    <section className="closing-section"><div className="container closing-inner"><span className="eyebrow">LET'S CONNECT</span><h2>联系我</h2><p>欢迎交流项目与合作机会。</p><a className="primary-button" href="mailto:shunrong233@gmail.com">给我写邮件 <ArrowUpRight size={18}/></a></div></section>
  </main>;
}
