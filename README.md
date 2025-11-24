# DevTools - 苹果风格开发者工具箱

一个功能全面、支持离线使用的开发者工具箱，拥有精美的苹果风格用户界面。基于 Python Flask 和现代原生 JavaScript 构建，专注于美学、性能和用户体验。

[English](README.en.md)


## ✨ 特性

- **30+ 常用工具**: 涵盖格式化、编码/解码、生成器、转换器、文本/数据处理和网络工具。
- **苹果风格 UI**: 实现了毛玻璃效果 (Glassmorphism)、流畅的弹簧动画以及符合 macOS/iOS 审美的精致排版。
- **深色模式支持**: 完全自适应的深色模式，支持跟随系统设置或手动切换。
- **收藏夹系统**: 可以将常用的工具“加星”收藏，方便快速访问（本地持久化存储）。
- **响应式设计**: 针对桌面端和移动端浏览进行了优化。
- **离线可用**: 所有核心逻辑均在本地运行或通过内置库实现。

## 🛠 包含的工具

### 格式化工具
- JSON 格式化
- HTML/CSS/JS 代码格式化
- SQL 格式化

### 编码与加密
- Base64 编码/解码
- URL 编码/解码
- JWT 解码
- HTML 实体编码
- AES 加密
- 哈希生成 (MD5, SHA)

### 生成器
- UUID/GUID 生成器
- Cron 表达式生成器
- 密码生成器
- Lorem Ipsum 文本生成器
- 二维码生成器
- CSS 渐变生成器
- 盒子阴影 (Box Shadow) 生成器

### 转换器
- Unix 时间戳转换
- 颜色转换 (HEX/RGB/HSL)
- 大小写转换 (camelCase, snake_case 等)
- 进制转换 (二进制, 八进制, 十六进制)

### 文本与数据
- 正则表达式测试
- 文本差异对比 (Diff)
- 字符/单词计数
- Markdown 预览
- 数学计算器
- 文本排序
- 数据去重

### 网络及其他
- User-Agent 解析
- IP 地址查询
- HTTP 状态码查询

## 🚀 快速开始

### 前置要求
- Python 3.8+
- pip (Python 包管理器)

### 安装步骤

1. **克隆仓库**
   ```bash
   git clone https://github.com/yourusername/dev-tools.git
   cd dev-tools
   ```

2. **安装依赖**
   ```bash
   pip install -r requirements.txt
   ```

3. **运行应用**
   ```bash
   python app.py
   ```

4. **访问工具箱**
   打开浏览器并访问 `http://127.0.0.1:5000`

## 📂 项目结构

```
dev-tools/
├── app.py                 # Flask 应用入口
├── requirements.txt       # Python 依赖
├── static/
│   ├── css/
│   │   ├── style.css      # 核心样式 (毛玻璃, 布局)
│   │   └── animations.css # 关键帧动画
│   ├── js/
│   │   ├── main.js        # 全局逻辑 (主题, 收藏, 搜索)
│   │   └── tools.js       # 特定工具逻辑
│   └── icons/             # SVG 图标
└── templates/
    ├── base.html          # 基础布局
    ├── index.html         # 首页 (分类视图)
    ├── category.html      # 分类工具列表
    ├── favorites.html     # 收藏页
    └── tools/             # 单个工具模板
```

## 🎨 设计理念

本项目旨在复刻苹果设计语言的高级感：
- **通透感**: 大量使用 `backdrop-filter: blur()` 来创造深度。
- **动效**: 使用基于弹簧物理的动画，带来自然的交互手感。
- **排版**: 使用系统字体 (`-apple-system`, `SF Pro`) 以获得原生阅读体验。
- **简约**: 界面干净，留白充足，专注于内容本身。

## 📄 许可证

本项目开源并基于 [MIT License](LICENSE) 许可证发布。
