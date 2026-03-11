# Stage 1: Build the React application
FROM node:18-alpine as builder

WORKDIR /app

# 设置 npm 镜像源，加速构建
RUN npm config set registry https://registry.npmmirror.com

# 复制 package.json 和 lock 文件
COPY package*.json ./

# 安装依赖
RUN npm install

# 复制源代码
COPY . .

# 构建项目 (生成 dist 目录)
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine

# 复制构建产物到 Nginx 目录
COPY --from=builder /app/dist /usr/share/nginx/html

# 复制自定义 Nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 暴露 80 端口
EXPOSE 80

# 启动 Nginx
CMD ["nginx", "-g", "daemon off;"]
