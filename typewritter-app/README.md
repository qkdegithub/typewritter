# Typewriter 演讲展示工具

一个可自行粘贴演讲稿、带打字机动画、并同步显示段落总结要点的演讲演示工具。纯静态站点，无依赖、无构建。

## 功能
- 文稿按空行分段
- 左侧逐字/逐句播放演讲内容
- 右侧同步显示当前段落总结要点
- 支持开始/暂停/重播与速度调节

## 本地启动（推荐：本地静态服务器）

### 1) 进入项目目录
```bash
cd /Users/qinkun/Downloads/pythonProject/typewritter-app
```

### 2) 启动静态服务器（Python 3）
```bash
python3 -m http.server 4173
```

看到类似输出表示成功：
```text
Serving HTTP on :: port 4173 (http://[::]:4173/) ...
```

### 3) 打开网页
在浏览器打开：
- http://localhost:4173/

### 4) 停止服务
在运行服务器的终端里按：
- Ctrl + C

## 本地启动（备选：直接双击打开）
你也可以直接打开 [index.html](file:///Users/qinkun/Downloads/pythonProject/typewritter-app/index.html)，但部分浏览器/环境可能对 `file://` 资源加载有安全限制。若遇到样式或脚本不生效，使用上面的 “本地静态服务器” 方式即可解决。

## 使用方法
1. 在页面上方输入框粘贴你的演讲稿（用空行分段）
2. 点击“加载文稿”
3. 点击“开始播放”，按需要切换“逐字/逐句”并调节速度

## 文件说明
- [index.html](file:///Users/qinkun/Downloads/pythonProject/typewritter-app/index.html)：页面结构与控件
- [styles.css](file:///Users/qinkun/Downloads/pythonProject/typewritter-app/styles.css)：样式与布局
- [app.js](file:///Users/qinkun/Downloads/pythonProject/typewritter-app/app.js)：分段、总结、播放、同步逻辑

## 公网部署
见 [README_DEPLOY_GHPAGES.md](file:///Users/qinkun/Downloads/pythonProject/typewritter-app/README_DEPLOY_GHPAGES.md)

