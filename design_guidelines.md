# 英语学习打卡成长型小程序 - 设计指南

## 1. 品牌定位

**应用定位**：轻量化英语学习 + 游戏化打卡成长平台

**目标用户**：
- 小学生（6-12岁）：趣味学习为主
- 初高中生（13-18岁）：应试与能力并重
- 大学生（19-24岁）：综合能力提升
- 备考用户（托福/雅思）：针对性强化

**设计风格**：
- 年轻化、卡通化、轻量化
- 番茄钟 + 学习成长产品风格
- 简洁动效，注重成就感反馈

---

## 2. 配色方案

### 主色调（活力橙 + 学习蓝）

| 用途 | 颜色名称 | Tailwind 类名 | HEX |
|------|----------|---------------|-----|
| 主色-活力橙 | Primary Orange | `primary` | #FF8C42 |
| 主色-学习蓝 | Learning Blue | `learning-blue` | #4A90D9 |
| 成功-成长绿 | Success Green | `success-green` | #52C41A |
| 警告-提醒黄 | Warning Yellow | `warning-yellow` | #FAAD14 |
| 危险-打卡红 | Streak Red | `streak-red` | #FF4D4F |
| 等级-皇冠金 | Crown Gold | `crown-gold` | #FFD700 |

### 辅助色（学习场景）

| 用途 | Tailwind 类名 | HEX |
|------|---------------|-----|
| 背单词 | `word-purple` | #9B59B6 |
| 阅读 | `read-teal` | #1ABC9C |
| 听力 | `listen-blue` | #3498DB |
| 跟读 | `speak-orange` | #E67E22 |
| 口语 | `talk-pink` | #E91E63 |
| 写作 | `write-indigo` | #5C6BC0 |

### 中性色

| 用途 | Tailwind 类名 | HEX |
|------|---------------|-----|
| 背景色 | `background` | #F8FAFC |
| 卡片背景 | `card-bg` | #FFFFFF |
| 文字主色 | `text-primary` | #1A1A2E |
| 文字次色 | `text-secondary` | #6B7280 |
| 分割线 | `border-color` | #E5E7EB |

---

## 3. 字体规范

| 层级 | 字号 | 字重 | 说明 |
|------|------|------|------|
| H1-标题 | 24px | Bold (700) | 页面大标题 |
| H2-模块 | 20px | SemiBold (600) | 区块标题 |
| H3-卡片 | 18px | Medium (500) | 卡片标题 |
| Body | 16px | Regular (400) | 正文内容 |
| Caption | 14px | Regular (400) | 辅助说明 |
| Small | 12px | Regular (400) | 标签/徽章 |

---

## 4. 间距系统

| 名称 | 值 | 使用场景 |
|------|-----|----------|
| `xs` | 8px | 紧凑间距 |
| `sm` | 12px | 元素间距 |
| `md` | 16px | 标准间距 |
| `lg` | 24px | 区块间距 |
| `xl` | 32px | 大区块间距 |
| `2xl` | 48px | 页面边距 |

---

## 5. 组件使用原则

### 通用组件优先

所有以下类型的组件**必须**优先从 `@/components/ui/*` 导入：

| 组件类型 | 导入路径 | 使用场景 |
|----------|----------|----------|
| 按钮 | `@/components/ui/button` | 所有点击操作 |
| 输入框 | `@/components/ui/input` | 单行文本输入 |
| 文本域 | `@/components/ui/textarea` | 多行文本输入 |
| 卡片 | `@/components/ui/card` | 信息容器 |
| 徽章 | `@/components/ui/badge` | 状态标签 |
| 进度条 | `@/components/ui/progress` | 学习进度 |
| 对话框 | `@/components/ui/dialog` | 确认弹窗 |
| 标签页 | `@/components/ui/tabs` | 内容切换 |
| 滑块 | `@/components/ui/slider` | 数值调节 |
| 开关 | `@/components/ui/switch` | 设置切换 |

### 禁止手搓

以下场景**禁止**使用 `View/Text` 手搓：
- 按钮（必须用 Button 组件）
- 输入框（必须用 Input 组件）
- 卡片容器（必须用 Card 组件）
- 徽章/标签（必须用 Badge 组件）
- 进度指示（必须用 Progress 组件）
- 弹窗确认（必须用 Dialog/AlertDialog 组件）

---

## 6. 导航结构

### TabBar 配置（5个核心入口）

```
┌─────────────────────────────────────────┐
│  首页 (home)      打卡 (clock)          │
│  学习 (learn)     我的 (profile)         │
│  排行 (ranking)                        │
└─────────────────────────────────────────┘
```

### 页面层级

```
TabBar页面（5个）
├── 首页 (pages/index/index)
├── 打卡 (pages/clock/index)
├── 学习 (pages/learn/index)
├── 排行 (pages/ranking/index)
└── 我的 (pages/profile/index)

功能页面
├── 单词详情 (pages/word-detail/index)
├── 文章阅读 (pages/article/index)
├── 跟读练习 (pages/reading/index)
├── 听力练习 (pages/listening/index)
├── AI助手 (pages/ai-assistant/index)
├── 学习报告 (pages/report/index)
├── 成就中心 (pages/achievement/index)
├── 邀请好友 (pages/invite/index)
└── 设置 (pages/settings/index)

后台管理页面
├── 管理首页 (pages/admin/index)
├── 用户管理 (pages/admin/users)
├── 内容管理 (pages/admin/content)
├── 数据分析 (pages/admin/analytics)
└── 活动配置 (pages/admin/activity)
```

---

## 7. 视觉规范

### 圆角系统

| 元素 | 圆角值 |
|------|--------|
| 按钮 | 8px (rounded-lg) |
| 卡片 | 16px (rounded-2xl) |
| 头像 | 50% (rounded-full) |
| 输入框 | 12px (rounded-xl) |
| 徽章 | 6px (rounded) |

### 阴影系统

| 级别 | 用途 | Tailwind |
|------|------|----------|
| 轻阴影 | 卡片悬停 | `shadow-sm` |
| 标准阴影 | 卡片默认 | `shadow-md` |
| 大阴影 | 弹窗/浮层 | `shadow-xl` |
| 彩色阴影 | 成就/等级 | 使用主题色 |

### 动效规范

| 动效类型 | 时长 | 缓动函数 | 使用场景 |
|----------|------|----------|----------|
| 淡入 | 200ms | ease-out | 内容出现 |
| 淡出 | 150ms | ease-in | 内容消失 |
| 缩放 | 300ms | ease-in-out | 按钮点击 |
| 滑动 | 300ms | cubic-bezier | 页面切换 |
| 弹跳 | 400ms | spring | 打卡成功 |
| 进度 | 600ms | ease-out | 进度动画 |

---

## 8. 空状态与加载态

### 空状态设计

- 图标 + 文案 + 操作按钮
- 插画风格统一
- 鼓励性文案引导

### 加载态设计

- 骨架屏优先（使用 Skeleton 组件）
- 禁止使用纯灰色块假 UI
- 加载文案简洁明确

### 错误状态设计

- 友好错误提示
- 提供重试操作
- 联系方式（客服）

---

## 9. 小程序特殊约束

### 包体积优化

- 单个分包不超过 2MB
- 公共库按需引入
- 图片资源走 TOS 对象存储
- 字体文件压缩

### 性能要求

- 首屏渲染 < 1s
- 列表滑动 60fps
- 网络请求 < 200ms
- 缓存策略合理

### 适配要求

- 适配 iPhone SE ~ iPhone 15 Pro Max
- 适配主流 Android 机型
- 横屏模式暂不支持

---

## 10. 设计资源

### 图标库

使用 `lucide-react-taro` 图标库：
- 学习相关：Book, Headphones, Mic, Pen, BookOpen
- 成就相关：Trophy, Medal, Star, Crown, Zap
- 操作相关：Check, Plus, Settings, Share, Bell
- 导航相关：Home, User, BarChart, Calendar, Heart

### 插画风格

- 扁平化插画
- 圆润线条
- 活泼配色
- 学习主题元素（书本、铅笔、奖杯等）

### 情感化设计

- 打卡成功：庆祝动画 + 音效
- 连续打卡：火焰特效 + 数字跳动
- 等级提升：金光特效 + 徽章展示
- 里程碑达成：全屏动画 + 分享引导
