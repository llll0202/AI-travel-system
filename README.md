# AI 智能旅游规划助手

基于 Vue3 + Vite + Vant + Node.js + Express + LangChain 开发的 AI 智能旅游规划 H5 应用。项目支持根据城市、预算和旅行天数生成个性化行程方案，并提供 AI 旅游问答和流式对话体验。

## 项目简介

用户可以在移动端页面中选择目的地、输入预算和旅行天数，系统会调用后端 AI 服务生成旅游规划，包括每日行程安排、景点介绍、交通建议、预算明细、旅行提示等内容。

项目采用前后端分离架构：

- `travel-h5`：前端 H5 应用，负责页面展示和交互。
- `travel-server`：后端 Express 服务，负责 AI 行程生成和对话接口。

## 项目截图

<p align="center">
  <img src="docs/images/home.png" width="260" alt="首页" />
  <img src="docs/images/recommend.png" width="260" alt="行程推荐" />
  <img src="docs/images/chat.png" width="260" alt="AI 对话" />
</p>

## 功能特点

- 智能生成旅游行程：根据城市、预算、天数生成个性化旅行方案。
- 行程详情展示：展示每日早中晚安排、景点介绍、交通方式和门票信息。
- 预算明细展示：展示住宿、餐饮、交通、门票和其他费用分配。
- AI 旅游问答：支持用户输入旅游相关问题，AI 实时回复。
- 流式对话体验：后端分片返回 AI 内容，前端实时拼接展示，形成类似 ChatGPT 的对话效果。
- 移动端适配：基于 Vant 组件库实现 H5 页面、表单、弹窗、底部导航等交互。

## 技术栈

### 前端

- Vue 3
- Vite
- Vue Router
- Vant
- Axios
- Fetch + ReadableStream

### 后端

- Node.js
- Express
- LangChain
- OpenAI 兼容模型接口
- CORS
- dotenv

## 项目结构

```text
project_travel
├── travel-h5
│   ├── src
│   │   ├── components
│   │   ├── router
│   │   ├── utils
│   │   └── views
│   ├── package.json
│   └── vite.config.js
├── travel-server
│   ├── src
│   │   ├── routes
│   │   ├── services
│   │   └── utils
│   ├── .env.example
│   └── package.json
└── README.md
```

## 本地启动

### 1. 启动后端

进入后端目录：

```bash
cd travel-server
```

安装依赖：

```bash
pnpm install
```

复制环境变量示例文件，并创建 `.env`：

```bash
cp .env.example .env
```

根据自己的模型服务填写 `.env`：

```env
PORT=8080
MODEL_PROVIDER=DEEPSEEK

DEEPSEEK_API_KEY=your_api_key
DEEPSEEK_BASE_URL=https://api.deepseek.com
DEEPSEEK_MODEL=deepseek-chat
```

启动后端服务：

```bash
pnpm run dev
```

后端默认运行在：

```text
http://localhost:8080
```

### 2. 启动前端

进入前端目录：

```bash
cd travel-h5
```

安装依赖：

```bash
pnpm install
```

启动开发服务：

```bash
pnpm run dev
```

浏览器访问终端中显示的本地地址即可。

## 接口说明

后端接口统一前缀：

```text
/api/travel
```

主要接口：

| 接口                    | 方法 | 说明                             |
| ----------------------- | ---- | -------------------------------- |
| `/api/travel/recommend` | POST | 根据城市、预算、天数生成旅游行程 |
| `/api/travel/chat`      | POST | AI 旅游问答，支持流式响应        |

## 部署说明

GitHub Pages 只能部署前端静态页面，不能运行 Node.js 后端服务。因此：

- 前端 `travel-h5` 可以构建后部署到 GitHub Pages。
- 后端 `travel-server` 需要单独部署到支持 Node.js 的服务器或云平台。
- 前端上线后，需要将接口地址从本地 `localhost` 修改为真实后端服务地址。

前端打包：

```bash
cd travel-h5
pnpm run build
```

构建产物位于：

```text
travel-h5/dist
```

## 注意事项

- `.env` 文件包含 API Key 等敏感信息，不要提交到公开仓库。
- 如果部署到 GitHub Pages，需要在 `vite.config.js` 中配置正确的 `base` 路径。
- 线上环境中，前端请求地址不能使用 `localhost`，需要替换为已部署的后端接口地址。

## 项目亮点

- 前后端分离架构，职责清晰，便于部署和维护。
- 基于 LangChain 封装大模型调用，支持 AI 行程推荐和旅游问答。
- 使用流式响应实现 AI 内容实时输出，提升用户交互体验。
- 前端将行程卡片、预算表格、聊天气泡等封装为独立组件，提高代码复用性。
