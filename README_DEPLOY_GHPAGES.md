# 公开部署：GitHub Pages

本项目为纯静态站点（无构建），已内置 GitHub Pages 工作流与配置。你只需把此目录推到 GitHub 的公开仓库 `main` 分支，Actions 会自动发布。

## 步骤
1. 在 GitHub 创建一个公开仓库，例如 `typewriter-app`，保持默认分支为 `main`。
2. 在仓库 Settings → Pages，将 Source 设为 “GitHub Actions”。
3. 在本地执行（将 `<YOUR_GITHUB_REPO_URL>` 替换为你的仓库地址）：
   ```bash
   git init
   git add .
   git commit -m "init: typewriter presentation tool"
   git branch -M main
   git remote add origin <YOUR_GITHUB_REPO_URL>
   git push -u origin main
   ```
4. 推送后，打开仓库的 Actions 标签，等待 “Deploy to GitHub Pages” 工作流完成。
5. 成功后，GitHub Pages 会给出访问地址，通常为：
   - `https://<username>.github.io/<repo>/`

## 说明
- `.github/workflows/pages.yml` 已配置为将当前目录直接作为静态资源上传与发布，无需任何构建步骤。
- `.nojekyll` 用于禁用 Jekyll 处理（保证下划线开头等文件也能正常发布）。
- 若后续你需要绑定自定义域名，可在仓库根目录新增 `CNAME` 文件，内容为你的域名（例如 `talk.example.com`），并在 DNS 添加 `CNAME` 到 GitHub Pages 提供的域名。

## 常见问题
- 提示 404：首次发布完成后，等待几分钟再访问；或检查仓库 Settings → Pages 是否已启用 “GitHub Actions”。
- 资源未生效：确认推送到了 `main` 分支，且工作流运行成功。
