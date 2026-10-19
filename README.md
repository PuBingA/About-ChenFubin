# 陈甫彬的个人主页

浅蓝、白色和粉色的三页个人网站：个人简历、兴趣收藏、生活日志。首页有首次进入动画。视觉参考 [碧蓝航线 BWIKI](https://wiki.biligame.com/blhx/首页)，页面布局和海景背景为本站原创。信浓、武藏 Q 版素材来自 BWIKI 对应文件页，来源链接见网站页脚。

## 页面与内容

- `/`：根据 `CV_Chen Fubin.pdf` 整理的学历、奖项、项目、技能；包含 2026 年 9 月起就读早稻田大学 IPS 的信息。
- `/interests`：动漫、游戏和音乐收藏。除碧蓝航线及信浓、武藏外，其他作品与歌单是可替换示例，见 `app/interests/page.tsx`。
- `/journal`：云端日志。站点主人登录后可发布文字和最多 4 张图片，也可删除自己的日志。文字存在 D1，图片存在 R2，跨设备同步。每张图片最多 5 MB，支持 JPG、PNG、WebP。新站点的日志初始为空。

目前 Sites 站点仍是仅主人可访问的私有站点。日志写入接口还会在服务端核对站点主人的登录邮箱。若日后开放站点访问，访客可以阅读，发布和删除仍仅限主人。

## 本地开发

需要 Node.js 22.13 或更新版本。安装依赖后运行 `npm run db:generate`（仅当修改 schema），将待执行的 `drizzle/*.sql` 按顺序应用到本地 D1，再运行 `npm run dev`。具体命令见 Sites Vinext starter 的 Local D1 migrations 说明。发布时使用 `.openai/hosting.json` 中已有的 Sites 项目 ID；云端迁移会随版本部署执行。

主要代码位于 `app/`；`db/schema.ts` 定义日志表；`public/assets/` 存放背景和 Q 版角色图片。
