---
layout: home

title: VitePress
titleTemplate: Vite & Vue Powered Static Site Generator

hero:
  name: VitePress
  text: Vite & Vue Powered Static Site Generator
  tagline: Simple, powerful, and performant. Meet the modern SSG framework you've always wanted.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: View on GitHub
      link: https://github.com/vuejs/vitepress

features:
  - title: "Vite: The DX that can't be beat"
    details: Feel the speed of Vite. Instant server start and lightning fast HMR that stays fast regardless of the app size.
  - title: Designed to be simplicity first
    details: With Markdown-centered content, it's built to help you focus on writing and deployed with minimum configuration.
  - title: Power of Vue meets Markdown
    details: Enhance your content with all the features of Vue in Markdown, while being able to customize your site with Vue.
  - title: Fully static yet still dynamic
    details: Go wild with true SSG + SPA architecture. Static on page load, but engage users with 100% interactivity from there.
---

## 文件夹分类标准

笔记按「关注点」分组，扁平存放，不按语言或操作系统单独建目录，也不做多级嵌套。文件夹与文件名用两位数字前缀排序，编号同时保留在网址中，文件路径、相对链接和 Obsidian 解析保持一致。

| 文件夹         | 收纳内容                                                        | 不收纳                   |
| -------------- | --------------------------------------------------------------- | ------------------------ |
| `00-pending`   | 归属未定或尚未整理完的笔记                                      | 已成篇的稳定笔记         |
| `01-ai`        | 大模型原理、智能体、工具调用                                    | 业务代码中的 AI SDK 调用 |
| `03-fullstack` | 前端框架、浏览器机制、CSS、Canvas、网络、Electron、Python、Rust | 工具链与部署配置         |
| `05-devops`    | 包管理、版本管理、部署、CI、本地 HTTPS、Docker                  | 操作系统自身配置         |
| `07-platform`  | Windows、macOS、Linux、WSL、终端与 shell 环境                   | 语言语法与业务逻辑       |
| `99-archive`   | 过时或仅留作历史记录的文档                                      | 仍需查阅的内容           |

`09` 为预留编号，新增主题时可用；已有编号不因插入新文件而重排。文内链接使用相对 Markdown 链接（如 `./07-off-screen-canvas.md`），VitePress 与 Obsidian 都能按文件路径解析。

## 新增文件参考

1. 先按上表判断归属；不确定时放入 `00-pending`，不要新建文件夹。
2. 目录名格式 `NN-english-slug`，文件名格式 `NN-english-slug.md`，编号间隔为 2，例如 `01-nvm.md`、`03-pnpm-install.md`。
3. `index.md` 不编号，是分组首页；站点根部的 `index.md` 是首页，不要在分组 `index.md` 之外再建导航页。
4. 图片统一放在所属一级目录的 `images/`（如 `07-platform/images/`），Markdown 用 `./images/<图片名>` 引用。
5. 正文与注释用中文，标识符、命令、字段名保持原文；文档中不写本机用户名和 home 绝对路径。
6. 本地预览：`vp run docs:dev`；提交前构建：`vp run docs:build`。
