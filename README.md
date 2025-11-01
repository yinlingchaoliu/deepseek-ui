# DeepSeek UI 聊天应用
> 提示词与理解文档请参考: [README-PROMPT.md](README-PROMPT.md)

## 项目简介

这是一个基于React和Redux构建的聊天界面应用，模仿DeepSeek AI聊天平台的核心功能和用户体验。该应用提供多会话管理、消息发送接收、AI模拟回复等功能，采用现代化的前端技术栈开发。

## 技术栈

- **前端框架**: React 19
- **状态管理**: Redux Toolkit
- **路由管理**: React Router
- **构建工具**: Vite
- **开发工具**: ESLint
- **样式方案**: CSS (自定义样式)

## 功能特性

### 会话管理
- 创建新会话
- 删除会话（带确认对话框）
- 会话列表显示和切换
- 会话自动命名（基于首条消息）

### 消息功能
- 发送文本消息
- 模拟AI助手回复
- 消息复制功能
- 支持"深度思考"和"联网搜索"选项

### 界面交互
- 响应式布局设计
- 侧边栏可折叠
- 输入框自适应高度
- 会话切换时输入内容独立保存
- 消息区域自动滚动到底部

### 其他特性
- 初始模拟数据
- 加载状态提示
- 复制成功提示

## 项目结构

```
├── public/              # 静态资源目录
│   ├── deepseek-icon.svg  # 应用图标
│   └── vite.svg          # Vite默认图标
├── src/                 # 源代码目录
│   ├── components/      # UI组件
│   │   ├── ChatWindow.jsx    # 聊天窗口组件
│   │   ├── ConfirmDialog.jsx # 确认对话框组件
│   │   ├── InputArea.jsx     # 输入区域组件
│   │   └── Sidebar.jsx       # 侧边栏组件
│   ├── pages/           # 页面组件
│   │   └── ChatPage.jsx      # 聊天主页面
│   ├── store/           # Redux状态管理
│   │   ├── chatSlice.js      # 聊天相关状态切片
│   │   └── index.js          # Redux store配置
│   ├── mock/            # 模拟数据
│   │   └── chatData.js       # 聊天历史和回复数据
│   ├── router/          # 路由配置
│   │   └── index.jsx         # 应用路由定义
│   ├── assets/          # 资源文件
│   ├── App.jsx          # 应用主组件
│   ├── App.css          # 应用样式
│   ├── index.jsx        # 应用入口
│   └── index.css        # 全局样式
├── index.html           # HTML模板
├── package.json         # 项目配置和依赖
├── vite.config.js       # Vite配置
└── README.md            # 项目说明文档
```

## 安装与运行

### 安装依赖

```bash
npm install
```

### 开发模式运行

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 使用说明

1. **开始聊天**：进入应用后，可以在侧边栏点击"新建会话"或在空状态下点击"开始聊天"按钮
2. **发送消息**：在输入框中输入文字，点击发送按钮或按Enter键发送
3. **选择模式**：可以选择"深度思考"和"联网搜索"选项来调整AI回复的方式
4. **管理会话**：可以创建多个会话，点击会话切换不同的聊天内容
5. **删除会话**：可以删除不需要的会话，删除前会显示确认提示

## 项目特点

- **组件化设计**：采用模块化的组件结构，便于维护和扩展
- **状态集中管理**：使用Redux Toolkit进行状态管理，实现数据流的可预测性
- **响应式布局**：适配不同屏幕尺寸的设备
- **用户体验优化**：输入框自适应、消息自动滚动、操作确认等细节处理
- **模拟数据支持**：提供初始聊天历史和AI回复内容，方便开发和演示

## 开发与贡献

1. Fork 项目仓库
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 开启 Pull Request

## 许可证

本项目采用 ISC 许可证