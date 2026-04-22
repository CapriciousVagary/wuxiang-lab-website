# 吴翔课题组网站框架

这是一个无构建工具的静态网站，浏览器直接打开 `index.html` 或用本地服务器访问都可以。

## 文件说明

- `index.html`: 页面骨架，一般不需要改。
- `styles.css`: 视觉样式和响应式布局。
- `app.js`: 页面路由、语言切换、成员详情和渲染逻辑。
- `content.js`: 网站内容数据，后续主要编辑这个文件。
- `assets/instrument.jpg`: 首页图片，可以替换为课题组正式照片，文件名保持不变即可。

## 修改内容

打开 `content.js`，分别编辑 `zh` 和 `en` 两套内容：

- `research`: 研究方向。
- `publications`: 论文列表。
- `memberGroups`: 成员、状态、去向和个人介绍。
- `news`: 活动新闻。
- `contact`: 联系方式。

成员详情页由 `memberGroups` 中每个成员的 `id` 自动生成，例如 `#/members/wu-xiang`。新增成员时确保 `id` 不重复。

## 本地访问

在 `site` 目录运行：

```powershell
python -m http.server 8080 --bind 0.0.0.0
```

本机访问 `http://127.0.0.1:8080/`，局域网访问使用本机 IP 加端口。

## GitHub Pages

如果把本文件夹上传到 GitHub 仓库，可以在仓库设置中开启 Pages：

1. 打开仓库的 `Settings`。
2. 进入 `Pages`。
3. Source 选择 `Deploy from a branch`。
4. Branch 选择 `main`，目录选择 `/root`。
5. 保存后等待 GitHub 生成访问链接。
