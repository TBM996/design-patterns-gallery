# 部署指南 (Deployment Guide)

本项目是一个纯静态的 React 单页应用 (SPA)，构建后生成静态 HTML/CSS/JS 文件。您可以选择使用 **Docker (推荐)** 或 **Nginx** 直接部署到您的服务器。

---

## 方式一：使用 Docker 部署 (最简单、推荐)

这种方式不需要在服务器上安装 Node.js 或 Nginx，只需要有 Docker 即可。

### 1. 上传代码
将整个项目文件夹上传到您的服务器。

### 2. 构建镜像
在项目根目录下运行：

```bash
docker build -t design-patterns-gallery .
```

### 3. 运行容器
运行以下命令启动服务（将容器的 80 端口映射到服务器的 8080 端口）：

```bash
docker run -d -p 8080:80 --name design-patterns-app design-patterns-gallery
```

现在，访问 `http://您的服务器IP:8080` 即可看到网站。

---

## 方式二：使用 Nginx 直接部署

如果您不想使用 Docker，可以在服务器上安装 Nginx 并手动部署。

### 1. 本地构建
在您的开发机上运行构建命令：

```bash
npm run build
```

这会在项目根目录下生成一个 `dist` 文件夹。

### 2. 上传文件
将 `dist` 文件夹内的**所有内容**上传到服务器的 Nginx 网站目录，例如 `/var/www/design-patterns`。

### 3. 配置 Nginx
编辑 Nginx 配置文件 (通常在 `/etc/nginx/sites-available/default` 或 `/etc/nginx/nginx.conf`)，添加以下配置：

```nginx
server {
    listen 80;
    server_name your_domain.com; # 换成您的域名或 IP

    root /var/www/design-patterns; # 指向您上传的 dist 目录
    index index.html;

    location / {
        # 关键配置：解决 React Router 刷新 404 问题
        try_files $uri $uri/ /index.html;
    }
}
```

### 4. 重启 Nginx
```bash
sudo nginx -t # 检查配置是否正确
sudo systemctl restart nginx
```

---

## 方式三：使用静态托管服务 (最省事)

您也可以将代码推送到 GitHub，然后连接到以下免费服务，它们会自动构建并部署：

- **Vercel** (推荐)
- **Netlify**
- **GitHub Pages**

这些服务通常只需要您授权 GitHub 仓库，即可一键上线。
