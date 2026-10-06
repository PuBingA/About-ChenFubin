# 个人主页

双页静态个人网站：技术简历与动漫、游戏、音乐兴趣页。打开 `dist/index.html` 即可查看；发布时使用 `dist` 目录。

## 替换内容

- `dist/index.html`：将“你的名字”、院校、时间、竞赛、项目、课设、邮箱与 GitHub 链接改为真实资料。
- `dist/afterhours.html`：把示例动漫、游戏、歌单改为自己的收藏。歌单是展示列表，不含音频播放。
- `dist/assets/tech-world.png` 与 `dream-city.png`：原创生成的背景图。

页面采用纯 HTML、CSS、JavaScript，没有构建依赖。入口动画只在同一个浏览器会话中显示一次；键盘可用 Escape 跳过。两页均适配手机和减少动态效果设置。
