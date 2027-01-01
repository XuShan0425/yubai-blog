# 部署进度 · 余白博客

- 目标：把个人博客主页托管到 GitHub（账号 `XuShan0425`），启用 GitHub Pages 并验证线上可访问。
- 当前阶段：已上线，并通过桌面端与移动端线上验收
- 最后更新：2027-01-01
- 线上地址：<https://xushan0425.github.io/yubai-blog/>
- 代码仓库：<https://github.com/XuShan0425/yubai-blog>

## 任务清单

- [x] 检查 GitHub 登录状态、Git 工具与现有仓库
  - `gh` 已登录 `XuShan0425`，token 具备 `repo`、`workflow` 权限
  - 创建时目标仓库名 `yubai-blog` 未被占用
- [x] 确认部署参数（仓库名、可见性、线上地址）
- [x] 把站内占位域名与联系入口改为真实可用信息
- [x] 本地回归验证（静态检查 + 浏览器交互）
  - 绝对网址已统一为 `https://xushan0425.github.io/yubai-blog/`
  - 首页联系入口改为真实 GitHub 主页，移除无效邮箱占位
  - Playwright + 静态检查结果：`FAILURES: 0`
- [x] 初始化 Git 仓库并创建首个提交
  - 分支 `main`，提交作者 `XuShan0425 <149285202+XuShan0425@users.noreply.github.com>`
  - 33 个站点文件纳入版本控制；`preview/` 与本地缓存被忽略
- [x] 创建 GitHub 仓库并推送到 `main`
  - 公开仓库：<https://github.com/XuShan0425/yubai-blog>
  - 默认分支 `main`，首次提交 `21e5ea6`（`Initial commit: 余白个人博客`）
- [x] 启用 GitHub Pages（GitHub Actions 来源）
  - Pages API：`build_type=workflow`、`source=main:/`、`https_enforced=true`
  - 首次工作流因 Pages 尚未启用而在 `Configure GitHub Pages` 步骤失败；启用后重跑成功
- [x] 等待 Pages 部署成功并取得线上地址
  - Actions 运行：<https://github.com/XuShan0425/yubai-blog/actions/runs/53086874512>（`completed / success`）
  - 线上地址：<https://xushan0425.github.io/yubai-blog/>；HTTP 访问返回 301 跳转 HTTPS
- [x] 验证线上主页、文章页、RSS、sitemap 与静态资源
  - 线上验收脚本结果：`ok_count=85`、`FAILURES: 0`
  - 桌面 1440×1000、移动 390×844：主页与 4 篇文章均返回 200；缺失路径返回自定义 404；各页无横向溢出、字体与静态资源加载正常、无真实控制台或请求错误
  - 交互：主题切换与刷新记忆、搜索、分类筛选、移动端菜单打开 / Escape / 点击链接关闭、桌面端目录锚点跳转与复制链接
  - 订阅与索引：`feed.xml` 为合法 XML（4 条，链接均为线上地址）、`sitemap.xml` 为合法 XML（5 条，均为线上地址）、`robots.txt` 可访问
  - 验收脚本、截图与日志保存在本地 `preview/`，该目录已被 `.gitignore` 忽略，不随站点发布
- [x] 清理临时内容并完成收口
  - 无预览产物或本地缓存进入版本库；线上验收发现的失败项均为验收脚本选择器或断言错误，已修正后复测全通过
  - 最终进度同步到 `main` 后标记完成

## 当前阻塞 / 挂起记录

- 暂无。

## 关键决策

- 仓库使用 `yubai-blog`（项目站点），不占用 `XuShan0425.github.io` 根站点命名空间。
- 仓库设为 Public：GitHub Pages 免费方案要求公开仓库，博客本身也面向公众。
- 公开联系入口先使用 GitHub 主页（不虚构邮箱）；笔名与正文暂保留示例内容。
- 线上地址：`https://xushan0425.github.io/yubai-blog/`

## 后续维护

- 修改内容后提交并推送到 `main`，`.github/workflows/pages.yml` 会自动重新发布。
- 以后绑定自有域名时：先运行 `python tools/set_site_domain.py https://你的域名` 更新 canonical、RSS 与 sitemap，再在仓库 Pages 设置中填写 Custom domain 并配置 DNS。
- 笔名“予安”、头像与四篇示例文章为初始内容，可在对应 HTML 文件中替换为作者自己的资料。
