# Budget Buddy - DeepSeek API 配置指南

## 快速开始

### 1. 获取 DeepSeek API Key

访问 [DeepSeek 开放平台](https://platform.deepseek.com/) 注册并获取 API Key。

### 2. 配置环境变量

在项目根目录创建 `.env` 文件：

```env
VITE_DEEPSEEK_API_KEY=your-deepseek-api-key-here
```

### 3. 启动开发服务器

```bash
npm run dev
```

## 功能特性

✅ **真实AI对话** - 使用 DeepSeek Chat API 进行智能对话
✅ **上下文记忆** - 支持多轮对话，AI会记住之前的聊天内容
✅ **System Prompt驱动** - 完整的人格设定和行为规范
✅ **消费分析** - 识别消费行为、冲动消费，提供专业建议
✅ **现代化UI** - React + Tailwind CSS，年轻化AI产品风格

## API 配置说明

### DeepSeek API 参数

- **Endpoint**: `https://api.deepseek.com/chat/completions`
- **Model**: `deepseek-chat`
- **Temperature**: `0.7` (控制回复的创造性)
- **Max Tokens**: `800` (单次回复最大长度)

### 代码结构

```
src/pages/AIChat.jsx
├── SYSTEM_PROMPT      # AI人格设定
├── LLM_CONFIG         # API配置
├── callDeepSeek()     # API调用函数
├── apiCall()          # 统一API接口
└── AIChat()           # 主组件
```

## System Prompt 说明

Budget Buddy 的 AI 人格定位：

- **不是** 卖萌聊天机器人
- **不是** 专业金融顾问
- **而是** 懂大学生消费行为的AI搭子

核心能力：
1. 分析消费行为
2. 识别冲动消费
3. 提供轻量化建议
4. 提供适度陪伴感
5. 帮助建立攒钱意识

回复风格：
- 先分析，再指出问题，最后给建议
- 简洁自然，不大量使用emoji
- 像朋友一样聊天，不说教
- 专业但不高冷

## 错误处理

如果遇到 API 调用失败，请检查：

1. ✅ `.env` 文件是否在项目根目录
2. ✅ API Key 是否正确配置
3. ✅ 是否重启了开发服务器
4. ✅ 网络连接是否正常

## 开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 技术栈

- React 18
- React Router v6
- Tailwind CSS v3
- Lucide React (图标)
- DeepSeek Chat API
- Vite (构建工具)

## License

MIT
