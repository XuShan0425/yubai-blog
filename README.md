# 余白 · YUBAI NOTES

一个可以托管在 GitHub Pages 上的个人博客主页。暖纸色、宋体大标题与手绘感插画，全部由手写的 HTML、CSS 和少量原生 JavaScript 构成——**没有框架、没有依赖、没有构建步骤**，推送到仓库即可发布。

![余白博客分享封面](assets/images/og-cover.png)

> 当前站点已部署到 GitHub Pages：<https://xushan0425.github.io/yubai-blog/>，仓库为 <https://github.com/XuShan0425/yubai-blog>。笔名「予安」、头像与文章仍是示例内容，后续可按下方「上线后继续自定义」换成你自己的信息。

## 包含什么

- **首页**：首屏宣言、精选文章、手记摘录、全部文章（分类筛选 + 关键词搜索）、关于、订阅与页脚。
- **四篇完整文章**：每篇均有独立标题区、阅读进度条、自动生成的目录、沉浸式正文排版、代码块、引用、上下篇导航与分享按钮。
- **4 个内页**：`posts/why-i-blog.html`、`slow-morning.html`、`web-simplicity.html`、`reading-slowly.html`。
- **友好 404 页**：`404.html`，GitHub Pages 会自动使用。
- **视觉与交互**：响应式布局（手机 / 平板 / 桌面）、浅色与深色模式（记忆偏好）、开场入场动画、滚动显现、回到顶部、移动端全屏菜单、键盘焦点与「跳到正文」链接，并尊重系统的「减少动态效果」设置。
- **内容订阅**：`feed.xml`（RSS 2.0）、`sitemap.xml`、`robots.txt`。
- **社交分享图**：`assets/images/og-cover.png`（1200 × 630），已接入 Open Graph 与 Twitter Card。
- **自动部署**：`.github/workflows/pages.yml`，推送到 `main` 分支即自动发布。
- **自托管字体**：中文使用 Noto Serif SC 子集（415 KB），英文标题使用 Instrument Serif，均附 SIL OFL 许可文件，不依赖 Google Fonts CDN。
- **装饰插画**：首屏房间、四篇文章封面、头像、站点图标均为内联 SVG，无需外部图片。

## 目录结构

```text
yubai-blog/
├─ index.html                  # 主页
├─ 404.html                    # 404 页
├─ posts/                      # 文章页
│  ├─ why-i-blog.html
│  ├─ slow-morning.html
│  ├─ web-simplicity.html
│  └─ reading-slowly.html
├─ assets/
│  ├─ css/style.css            # 全站样式（颜色变量集中在 :root）
│  ├─ js/main.js               # 主题、菜单、筛选、目录、复制等交互
│  ├─ fonts/                   # 字体子集与 OFL 许可
│  └─ images/                  # 头像、站点图标、插画、og-cover.png
├─ feed.xml / sitemap.xml / robots.txt
├─ .github/workflows/pages.yml # GitHub Pages 部署工作流
├─ DEPLOY_PROGRESS.md          # 首次上线进度与验收记录
├─ .nojekyll
├─ tools/
│  ├─ build_font_subset.py     # 按站点实际用字重新生成中文字体子集
│  ├─ set_site_domain.py       # 一键替换站点绝对网址（可选替换占位邮箱）
│  ├─ og-cover.html            # 分享封面模板（1200 × 630）
│  └─ requirements.txt
└─ .gitignore
```

## 本地预览

直接双击 `index.html` 即可浏览；更推荐在项目目录启动一个本地静态服务器（这样 RSS 和相对路径行为与线上一致）：

```bash
python -m http.server 8000
# 打开 http://localhost:8000/
```

无需安装 Node.js，也无需执行任何构建命令。

## 部署与更新（GitHub Pages）

当前已上线：

- 线上地址：<https://xushan0425.github.io/yubai-blog/>
- 仓库地址：<https://github.com/XuShan0425/yubai-blog>（Public）
- Pages 发布来源：GitHub Actions（`.github/workflows/pages.yml`）

以后在本地改完站点，提交并推送到 `main` 就会自动重新部署：

```bash
git add .
git commit -m "Update site"
git push
```

工作流只把站点运行所需的文件（`index.html`、`404.html`、`posts/`、`assets/`、`feed.xml`、`sitemap.xml`、`robots.txt`、`.nojekyll`）打包上传，不会发布 `README.md`、`DEPLOY_PROGRESS.md`、`tools/` 或本地 `preview/` 截图。

如需在另一个仓库从零部署：

1. 在 GitHub 新建一个仓库，例如 `yubai-blog`（免费账户的 Pages 通常要求仓库为 Public）。
2. 在站点目录中初始化并推送：

   ```bash
   git init -b main
   git add .
   git commit -m "Initial commit: 余白个人博客"
   git remote add origin https://github.com/YOUR_NAME/yubai-blog.git
   git push -u origin main
   ```

3. 打开仓库的 **Settings → Pages → Build and deployment**，把 **Source** 设为 **GitHub Actions**。  
   如果首次推送时工作流因 Pages 未启用而失败，启用后进入 **Actions** 页重新运行 `Deploy static site to GitHub Pages` 即可。
4. 等 Actions 变绿后访问：
   - 项目站点：`https://YOUR_NAME.github.io/yubai-blog/`
   - 用户站点（仓库名为 `YOUR_NAME.github.io`）：`https://YOUR_NAME.github.io/`

### 绑定自定义域名（可选）

1. 在仓库 **Settings → Pages → Custom domain** 填入域名并保存。GitHub 会为域名创建 `CNAME` 文件。
2. 在域名服务商处配置 DNS：
   - 根域名：添加 4 条 `A` 记录指向 `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`
   - `www` 子域名：添加 `CNAME` 记录指向 `YOUR_NAME.github.io`
3. 等待 DNS 生效后，在 Pages 设置里勾选 **Enforce HTTPS**。

绑定域名不会影响仓库里的相对链接；只需替换站点地图、RSS、canonical 等处的绝对地址，见下一节。

## 上线后继续自定义

当前所有绝对网址已统一为 `https://xushan0425.github.io/yubai-blog/`，首页的 GitHub 入口已指向 `https://github.com/XuShan0425`；笔名「予安」、头像与正文仍为示例内容。之后可按需替换：

1. **更换站点地址**（会同步更新所有页面的 canonical、Open Graph、JSON-LD，以及 `feed.xml`、`sitemap.xml`、`robots.txt`）：

   ```bash
   # 迁到自定义域名
   python tools/set_site_domain.py https://your-domain.com --from-url https://xushan0425.github.io/yubai-blog

   # 或从当前地址迁到另一个 GitHub Pages 地址
   python tools/set_site_domain.py https://new-name.github.io/new-repo --from-url https://xushan0425.github.io/yubai-blog
   ```

   脚本只替换 `<head>` 与订阅文件中的绝对 URL；页面内页链接均为相对路径，无需改动。`robots.txt` 与 `sitemap.xml` 对项目站点（带子路径）不是必需的，保留亦无副作用。

2. **换成你的笔名、头像和简介**：在 `index.html`、四篇文章、`404.html` 和 `feed.xml` 中全局搜索「予安」。头像文件为 `assets/images/avatar.svg`，站点图标为 `assets/images/favicon.svg`。
3. **改写示例文章**：四篇文章的正文、日期与首页手记均为示例内容（日期设定在 2026–2027 年，方便你观察排版效果），请替换成你自己的文字。文章字数与阅读时长标注在 `posts/*.html` 的 `.article-meta-info` 和 `index.html` 的文章列表中，可一并调整。
4. **社交分享图**：`assets/images/og-cover.png` 由 `tools/og-cover.html` 渲染而来。修改文案后用浏览器打开该模板，按 1200 × 630 视口截图并覆盖原图即可。
5. **联系方式**：首页「关于」区的 GitHub 链接、订阅卡片的按钮和页脚均指向 `https://github.com/XuShan0425`；站点目前不公开邮箱。若想增加邮箱，直接把相应链接改成 `mailto:你的邮箱` 即可（`set_site_domain.py --email` 只用于替换仍存在的占位邮箱 `hello@example.com`）。各页页脚都带有 RSS 链接。

## 写一篇新文章

1. 复制任意一篇文章（推荐结构最完整的 `posts/web-simplicity.html`），另存为 `posts/your-slug.html`。
2. 修改这些位置：
   - `<head>` 中的 `<title>`、`meta name="description"`、`link rel="canonical"`、`og:url`、`og:title`、`og:description`、`og:image:alt`；
   - JSON-LD 里的 `headline`、`description`、`datePublished`、`dateModified`、`url`、`mainEntityOfPage`、`image`、`wordCount` 等字段；
   - 文章头部的眉题（栏目）、标题、导语、日期、阅读时间与字数；
   - 文章封面 `<img>` 指向 `../assets/images/` 中的插画；
   - `.prose` 正文；给每个 `<h2>` 一个唯一的 `id`，并在目录 `<nav class="toc">` 中添加对应的 `<a href="#...">`；
   - 文末「下一篇」卡片与上一篇的指向。
3. 在 `index.html` 的 `#post-list` 中按日期从新到旧插入一条 `.post-row`，填写 `data-category`（用于分类按钮）与 `data-search`（用于站内搜索关键词）；如需替换首页「最近在写的」精选，直接修改精选区链接和文案。
4. 在 `feed.xml` 与 `sitemap.xml` 里加入新文章（RSS 的 `pubDate` 用 RFC 822 格式，例如 `Fri, 01 Jan 2027 00:00:00 +0800`）。
5. 如果新文章包含此前站点没有出现过的汉字，重新生成中文字体子集（否则这些罕见字会回退到系统宋体，不影响阅读但观感略不同）：

   ```bash
   python -m pip install -r tools/requirements.txt
   python tools/build_font_subset.py
   ```

   脚本会扫描站点 HTML / CSS / JS 中的全部字符，下载完整的 Noto Serif SC 可变字体到本地缓存，再生成子集；需要联网，缓存目录 `tools/.cache/` 已被 `.gitignore` 忽略。
6. 本地预览确认后推送：

   ```bash
   git add .
   git commit -m "Add new post: 文章标题"
   git push
   ```

## 个性化调整

- **配色**：编辑 `assets/css/style.css` 顶部的 `:root`（纸色 `--paper`、墨色 `--ink`、陶土红 `--accent` 等）与 `[data-theme="dark"]` 中的对应变量即可整体换肤。插画使用固定色板；若大幅更换主色，可同步调整 `assets/images/*.svg` 里的填充色。
- **首页文案**：集中在 `index.html`。首屏标题、导语、精选、手记、关于、订阅区均为普通 HTML。
- **显示「手记」栏目**：目前首页的「手记」导航指向 `#notes` 区域（精选短句）。若以后写了独立手记页，把导航链接改为对应文件即可；也可以按需增加一个 `notes.html`。
- **动效**：入场与滚动显现样式在 `style.css` 的 `.reveal` 相关规则中；系统开启「减少动态效果」时会自动关闭。
- **字体**：若想换字体，可替换 `assets/fonts/` 中的文件并更新 `style.css` 顶部的 `@font-face` 与字体变量；商用前请确认所选字体的许可。

## 已验证事项

已用本地静态服务器与无头 Chrome 检查：

- 首页、四篇文章、404 页在 1440 px 桌面与 390 px 手机视口下渲染正常，无横向溢出、无控制台报错、无资源 404；
- 浅色 / 深色主题、移动端菜单、文章分类筛选与关键词搜索、无结果状态、文章目录锚点、复制链接、阅读进度条等交互可用；
- 站内链接、资源引用、RSS 链接与锚点目标完整；`feed.xml` 和 `sitemap.xml` 为合法 XML；
- 中文字体子集覆盖站点当前全部用字。

> 部署后的线上表现仍取决于你的 GitHub Pages 设置、DNS 与网络环境。

## 许可与致谢

- 页面代码与示例文字可自由修改使用；文章内容版权归你所有。
- **Noto Serif SC** 与 **Instrument Serif** 采用 SIL Open Font License 1.1，许可全文见 `assets/fonts/NotoSerifSC-OFL.txt`、`assets/fonts/InstrumentSerif-OFL.txt`。当前附带的中文子集仅包含本示例站点的 1106 个字符。
- 所有插画均为本项目手写 SVG，未使用第三方图片素材。
