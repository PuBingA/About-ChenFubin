# CHEN FUBIN 的个人主页

## 访问地址

- [游客访问](https://about-chenfubin.shunrong233.chatgpt.site/)
- [本人管理登录](https://about-chenfubin.shunrong233.chatgpt.site/signin-with-chatgpt?return_to=/journal)

## 本地开发

需要 Node.js 22.13 或更新版本。安装依赖后运行 `npm run db:generate`（仅当修改 schema），将待执行的 `drizzle/*.sql` 按顺序应用到本地 D1，再运行 `npm run dev`。具体命令见 Sites Vinext starter 的 Local D1 migrations 说明。发布时使用 `.openai/hosting.json` 中已有的 Sites 项目 ID；云端迁移会随版本部署执行。

主要代码位于 `app/`；`db/schema.ts` 定义日志与兴趣收藏表；`public/assets/` 存放背景和 Q 版角色图片。简历两组项目卡片的 GitHub 地址定义在 `app/page.tsx`。

## 背景音乐

把音乐文件放在 `public/music/`，命名为 `background.mp3` 或 `background.flac`。两种文件都存在时优先播放 MP3；FLAC 播放取决于访客浏览器的解码支持。首次访问会在点击「进入」后尝试播放；之后的页面访问会尝试自动播放，浏览器拦截时可以点右上角的音乐按钮。按钮也可暂停或恢复播放。添加或替换文件后需要重新发布站点。

仓库包含当前使用的 `public/music/background.mp3`。请只替换为你有权在个人网站播放的音频。

## 图片来源

- [早稻田大学标识](https://commons.wikimedia.org/wiki/File:Waseda_University_Logo.png)；学校的[标识使用说明](https://www.waseda.jp/top/en/about/work/logos)。
- [同济大学学校标识](https://www.tongji.edu.cn/xxgk1/xxbs1.htm)。
- [信浓](https://wiki.biligame.com/blhx/文件:信浓Q版立绘.png)与[武藏](https://wiki.biligame.com/blhx/文件:武藏Q版立绘.png) Q 版形象：碧蓝航线 BWIKI。
