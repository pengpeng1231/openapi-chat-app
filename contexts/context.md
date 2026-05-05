# 项目上下文：OpenAPI Chat App

## 1. 项目概述
一个基于 Next.js 和 OpenAI 的高级 AI 对话应用，旨在提供极致的用户体验和现代化的界面设计。

## 2. 技术栈
- **框架**: Next.js 14+ (App Router)
- **AI 交互**: OpenAI API + Vercel AI SDK
- **样式**: 原生 CSS (Vanilla CSS) - 遵循高级审美规范
- **语言**: TypeScript

## 3. 核心功能
- [x] 实时 AI 对话流式响应
- [x] 玻璃拟态 (Glassmorphism) UI 设计
- [x] 响应式布局（适配移动端和桌面端）
- [x] 暗黑模式优先
  - [x] Markdown 语法支持 (代码高亮、GFM)
  - [x] 自动滚动到底部功能

## 4. 架构适配说明 (AI SDK 6.x)
本项目使用了处于前沿架构的 AI SDK 版本，涉及以下重大 API 变更及适配方案：
- **状态属性**：使用 `status` (可能值为 `ready`, `submitted`, `streaming`, `error`) 替代了原有的 `isLoading`。
- **消息发送**：使用 `sendMessage` 替代了 `append`，不再自带 input 管理，需结合 `useState` 手动控制。
- **内容结构**：`UIMessage` 移除了直接的 `content` 字符串，转而采用支持多模态的 `parts` 数组结构（遍历渲染 `part.type === 'text'`）。

## 5. 开发规范
- 遵循中文优先的注释规范
- 保持 CSS 的纯粹性和高性能动画
