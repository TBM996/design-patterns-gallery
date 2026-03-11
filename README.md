# 设计模式图鉴 (Design Patterns Gallery)

一个交互式的设计模式学习网站，使用 React + TypeScript + Vite 构建，支持亮色/暗色主题切换。

🌐 **在线访问**：[https://TBM996.github.io/design-patterns-gallery/](https://TBM996.github.io/design-patterns-gallery/)

---

## 📖 内容

收录 **16 种**经典 GoF 设计模式，每种模式均提供：
- 📝 简洁的定义说明
- 🎭 生活化的类比场景
- 🧩 适用场景举例
- 💻 TypeScript 代码示例与注释

### 创建型模式 (Creational)
| 模式 | 说明 |
|------|------|
| 单例模式 Singleton | 保证一个类仅有一个实例 |
| 工厂方法模式 Factory Method | 让子类决定实例化哪一个类 |
| 抽象工厂模式 Abstract Factory | 创建相关对象的家族 |
| 建造者模式 Builder | 分步骤构建复杂对象 |
| 原型模式 Prototype | 通过复制创建新对象 |

### 结构型模式 (Structural)
| 模式 | 说明 |
|------|------|
| 适配器模式 Adapter | 让不兼容的接口协同工作 |
| 装饰器模式 Decorator | 动态地给对象添加职责 |
| 代理模式 Proxy | 为对象提供代理以控制访问 |
| 外观模式 Facade | 为子系统提供统一入口 |
| 桥接模式 Bridge | 将抽象与实现分离 |
| 组合模式 Composite | 将对象组合成树形结构 |

### 行为型模式 (Behavioral)
| 模式 | 说明 |
|------|------|
| 观察者模式 Observer | 定义对象间的一对多依赖 |
| 策略模式 Strategy | 定义算法族并使它们可互换 |
| 状态模式 State | 根据状态改变对象的行为 |
| 命令模式 Command | 将请求封装为对象 |
| 迭代器模式 Iterator | 顺序访问集合元素 |

---

## 🛠️ 技术栈

- **React 19** + **TypeScript**
- **Vite 7** - 构建工具
- **Tailwind CSS 3** - 样式
- **Framer Motion** - 动画
- **React Router DOM 7** - 路由
- **React Syntax Highlighter** - 代码高亮
- **Fuse.js** - 模糊搜索

---

## 🚀 本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

---

## 📦 部署

详细部署说明请参考 [DEPLOY.md](./DEPLOY.md)，支持：
- 🐳 Docker 部署
- ⚙️ Nginx 直接部署
- ☁️ GitHub Pages（自动 CI/CD）
