# 部署进度 · 余白博客

- 目标：把个人博客主页托管到 GitHub（账号 `XuShan0425`），启用 GitHub Pages 并验证线上可访问。
- 当前阶段：准备首次提交并推送
- 最后更新：2027-01-01

## 任务清单

- [x] 检查 GitHub 登录状态、Git 工具与现有仓库
  - `gh` 已登录 `XuShan0425`，token 具备 `repo`、`workflow` 权限
  - 目标仓库名 `yubai-blog` 当前未被占用
- [x] 确认部署参数（仓库名、可见性、线上地址）
- [x] 把站内占位域名与联系入口改为真实可用信息
- [x] 本地回归验证（静态检查 + 浏览器交互）
  - 绝对网址已统一为 `https://xushan0425.github.io/yubai-blog/`
  - 首页联系入口改为真实 GitHub 主页，移除无效邮箱占位
  - Playwright + 静态检查结果：`FAILURES: 0`
- [ ] 初始化 Git 仓库并创建首个提交
- [ ] 创建 GitHub 仓库并推送到 `main`
- [ ] 启用 GitHub Pages（GitHub Actions 来源）
- [ ] 等待 Pages 部署成功并取得线上地址
- [ ] 验证线上主页、文章页、RSS、sitemap 与静态资源
- [ ] 清理临时内容并完成收口

## 当前阻塞 / 挂起记录

- 暂无。

## 关键决策

- 仓库使用 `yubai-blog`（项目站点），不占用 `XuShan0425.github.io` 根站点命名空间。
- 仓库设为 Public：GitHub Pages 免费方案要求公开仓库，博客本身也面向公众。
- 公开联系入口先使用 GitHub 主页（不虚构邮箱）；笔名与正文暂保留示例内容。
- 预计线上地址：`https://xushan0425.github.io/yubai-blog/`
