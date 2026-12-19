# 王浩源 · WHY

个人作品集，记录在华南理工大学人工智能专业的学习、项目实践、实习、数学建模竞赛和校园经历。

**在线访问：[klosewang2006.github.io/why](https://klosewang2006.github.io/why/)**

## 功能

- 完整中英文切换，支持深色与浅色主题。
- 响应式导航、经历展开与邮箱联系。
- 参考本人外貌制作的卡通宇航员，支持眼睛注视、头部轻微转向和玻璃头盔开关。
- 尊重系统减少动态效果设置；触屏设备保持人物正视。

## 技术与素材

原生 HTML、CSS、JavaScript，无框架、无构建步骤、无 CDN 依赖。人物转向采用 WebGL 实现单张图片的 2.5D 模拟；WebGL 不可用时保留静态人物。

网站在 AI 辅助下开发，文案与经历由本人提供并调整；人物、头盔、背景与虹膜等视觉素材使用 AI 工具生成或编辑。个人照片用于本人介绍。

## 本地查看

下载完整仓库后，直接打开 `index.html`；也可以在仓库目录运行：

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

然后访问 `http://127.0.0.1:4173/`。Safari 直接打开文件时使用 `assets/offline-art.js` 中的内嵌纹理，请完整保留资源目录。

## 内容维护与发布

- `index.html`：页面结构、个人介绍、教育与联系方式。
- `content.js`：项目、实习、竞赛、校园经历的中英文内容。
- `styles.css` / `theme.css`：布局、主题、响应式和动画。
- `app.js` / `head-motion.js`：交互与人物朝向效果。
- `assets/`：网页使用的本地素材和离线纹理。
- `assets/previews/` 仅放公开展示图。头像宽 560 像素，校园照片宽 720 像素。发布前请移除拍摄元数据，保留原图在本地。访客仍可保存展示图。

GitHub Pages 从 `main` 分支根目录发布，后续推送到 `main` 会自动更新网站。修改本地文件并检查后，在仓库目录执行：

```sh
git add index.html content.js styles.css theme.css app.js head-motion.js theme-init.js assets/previews README.md .gitignore .nojekyll
git diff --cached --stat
git commit -m "更新个人网页"
git push origin main
```

公开版本仅提供邮箱联系；完整简历和内部记录不属于公开仓库。

## Contact

Email: [2975438197@qq.com](mailto:2975438197@qq.com)

A bilingual personal portfolio built with vanilla HTML, CSS, JavaScript and a WebGL-based 2.5D character interaction. No build step is required.
