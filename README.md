---
name: 物业缴费页面开发
overview: 改造uni-app首页为物业缴费查询页面，集成Pinia状态管理和请求封装
---

## 产品概述

物业缴费小程序首页，提供房号查询物业费用的功能入口。

## 核心功能

1. **首页顶部背景**: 展示物业主题背景图(107px高度，使用static/home-banner-bg.png)
2. **查询卡片**: 渐变边框卡片(212px高，15px边距，8px圆角，边框渐变色0%#DDFAFF 49%#5599FF 100%#DDFAFF)
3. **房号输入**: 左侧图标(static/NO..png) + 输入框(渐变边框，圆角8px，占位符"输入房号快速查询费用")
4. **查询按钮**: 渐变背景按钮(#3B7FFF到#396ED0，圆角48px，显示loading并防重复点击)
5. **网络请求封装**: 新建api目录，封装uni.request方法(支持超时、baseURL、token、拦截器)
6. **状态管理**: 集成Pinia并配置持久化存储

## 技术栈

- **框架**: uni-app + Vue3
- **状态管理**: Pinia + pinia-plugin-persistedstate
- **样式**: CSS3 渐变边框、Flex布局
- **请求**: 基于uni.request封装

## 实现方案

### 渐变边框实现

使用伪元素 + background-clip 实现渐变边框效果，内部白色背景覆盖。

### 请求封装设计

- 支持请求/响应拦截器
- 支持超时配置
- 支持baseURL配置
- 支持token自动注入
- 支持loading状态管理

### Pinia持久化

使用pinia-plugin-persistedstate插件，将store数据持久化到本地存储。

## 目录结构

```
f:/Desktop/property-management/
├── api/                          # [NEW] 请求封装目录
│   ├── request.js               # [NEW] 请求核心封装
│   └── index.js                 # [NEW] API接口汇总
├── stores/                       # [NEW] Pinia状态目录
│   ├── index.js                 # [NEW] Store入口
│   └── user.js                  # [NEW] 用户状态
├── pages/
│   └── index/
│       └── index.vue            # [MODIFY] 首页改造为物业缴费页
├── main.js                      # [MODIFY] 集成Pinia
├── manifest.json                # [EXISTING]
└── pages.json                   # [EXISTING]
```

