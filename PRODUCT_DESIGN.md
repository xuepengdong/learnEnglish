# 英语学习打卡成长型小程序 - 产品设计文档

## 一、产品功能结构图

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        英语学习打卡成长型小程序                              │
│                        English Learning Check-in App                       │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│ 1. 用户系统 User System                                                  │
├─────────────────────────────────────────────────────────────────────────┤
│ ├── 微信授权登录 (WeChat Login)                                          │
│ │   ├── 手机号登录 (Optional)                                            │
│ │   └── 游客模式 (Guest Mode)                                            │
│ ├── 用户资料 (Profile)                                                    │
│ │   ├── 头像上传 (Avatar)                                                │
│ │   ├── 昵称设置 (Nickname)                                              │
│ │   ├── 学习目标 (Learning Goal)                                         │
│ │   └── 英语水平 (English Level)                                         │
│ ├── 学习目标设置 (Goal Settings)                                         │
│ │   ├── 每日学习时长 (Daily Duration)                                    │
│ │   ├── 学习类型偏好 (Type Preference)                                   │
│ │   └── 目标院校/考试 (Target School/Exam)                               │
│ ├── 英语水平选择 (Level Selection)                                       │
│ │   ├── 零基础 (Beginner)                                               │
│ │   ├── 初中级 (Elementary)                                             │
│ │   ├── 中级 (Intermediate)                                              │
│ │   ├── 中高级 (Upper-Intermediate)                                      │
│ │   └── 高级 (Advanced)                                                  │
│ └── 每日学习计划 (Daily Plan)                                            │
│     ├── 背单词 (Words)                                                   │
│     ├── 阅读 (Reading)                                                   │
│     ├── 听力 (Listening)                                                 │
│     ├── 跟读 (Shadowing)                                                 │
│     ├── 口语 (Speaking)                                                  │
│     └── 写作 (Writing)                                                   │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│ 2. 每日打卡系统 Daily Check-in System                                    │
├─────────────────────────────────────────────────────────────────────────┤
│ ├── 学习类型模块                                                         │
│ │   ├── 背单词 (Word Learning)                                          │
│ │   │   ├── 单词列表展示                                                 │
│ │   │   ├── 记忆曲线复习                                                 │
│ │   │   ├── 例句展示                                                     │
│ │   │   └── 发音播放                                                     │
│ │   ├── 阅读 (Reading)                                                   │
│ │   │   ├── 文章列表                                                     │
│ │   │   ├── 每日推荐                                                     │
│ │   │   ├── 阅读理解                                                     │
│ │   │   └── 生词标注                                                     │
│ │   ├── 听力 (Listening)                                                 │
│ │   │   ├── 听力材料库                                                   │
│ │   │   ├── 精听练习                                                     │
│ │   │   ├── 泛听推荐                                                     │
│ │   │   └── 听写训练                                                     │
│ │   ├── 跟读 (Shadowing)                                                 │
│ │   │   ├── 跟读材料                                                     │
│ │   │   ├── AI评分                                                       │
│ │   │   └── 录音回放                                                     │
│ │   ├── 口语 (Speaking)                                                  │
│ │   │   ├── 口语话题                                                     │
│ │   │   ├── AI对话                                                       │
│ │   │   └── 发音纠正                                                     │
│ │   └── 写作 (Writing)                                                   │
│ │       ├── 写作题目                                                     │
│ │       ├── 范文参考                                                     │
│ │       └── AI批改                                                       │
│ ├── 打卡记录                                                             │
│ │   ├── 自动打卡记录                                                     │
│ │   ├── 手动补签                                                         │
│ │   └── 打卡日历                                                         │
│ ├── 积分系统                                                             │
│ │   ├── 每日积分                                                         │
│ │   ├── 连续打卡积分                                                     │
│ │   └── 任务完成积分                                                     │
│ └── 成长值系统                                                           │
│     ├── 每日成长                                                         │
│     ├── 任务成长                                                         │
│     └── 特殊成就成长                                                     │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│ 3. 成长激励系统 Growth Incentive System                                 │
├─────────────────────────────────────────────────────────────────────────┤
│ ├── 等级体系 (Level System)                                              │
│ │   ├── 等级划分 (1-60级)                                               │
│ │   │   ├── Lv.1-10: 青铜 (Bronze)                                      │
│ │   │   ├── Lv.11-20: 白银 (Silver)                                     │
│ │   │   ├── Lv.21-30: 黄金 (Gold)                                       │
│ │   │   ├── Lv.31-40: 铂金 (Platinum)                                   │
│ │   │   ├── Lv.41-50: 钻石 (Diamond)                                    │
│ │   │   └── Lv.51-60: 王者 (Champion)                                   │
│ │   ├── 升级条件                                                         │
│ │   └── 等级特权                                                         │
│ ├── 勋章体系 (Badge System)                                             │
│ │   ├── 打卡类 (Check-in Badges)                                        │
│ │   │   ├── 初次打卡 (First Check-in)                                   │
│ │   │   ├── 7天连续 (7-Day Streak)                                      │
│ │   │   ├── 30天坚持 (30-Day Warrior)                                   │
│ │   │   ├── 100天坚持 (100-Day Master)                                  │
│ │   │   └── 365天坚持 (Year Champion)                                   │
│ │   ├── 学习类 (Learning Badges)                                        │
│ │   │   ├── 单词达人 (Word Master) - 掌握1000词                         │
│ │   │   ├── 阅读新星 (Reading Star) - 完成100篇                          │
│ │   │   ├── 听力高手 (Listening Pro) - 完成100篇                         │
│ │   │   └── 全能学霸 (All-Rounder) - 完成所有类型                       │
│ │   └── 特殊类 (Special Badges)                                         │
│ │       ├── 早起鸟 (Early Bird)                                         │
│ │       ├── 夜猫子 (Night Owl)                                          │
│ │       ├── 周末学习者 (Weekend Warrior)                                 │
│ │       └── 邀请达人 (Invitation Expert)                                 │
│ ├── 连续打卡奖励                                                         │
│ │   ├── 7天礼包 (7-Day Pack)                                            │
│ │   ├── 30天礼包 (30-Day Pack)                                          │
│ │   └── 100天礼包 (100-Day Pack)                                        │
│ ├── 学习排行榜                                                           │
│ │   ├── 总积分排行                                                       │
│ │   ├── 周排行                                                           │
│ │   ├── 日排行                                                           │
│ │   └── 好友排行                                                         │
│ ├── 学习PK                                                               │
│ │   ├── 好友PK                                                           │
│ │   ├── 随机匹配                                                         │
│ │   └── 班级对战                                                         │
│ └── 学习地图                                                             │
│     ├── 地图闯关                                                         │
│     ├── 里程碑节点                                                       │
│     └── 终点奖励                                                         │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│ 4. AI功能 AI Features                                                    │
├─────────────────────────────────────────────────────────────────────────┤
│ ├── AI每日鼓励语                                                         │
│ │   ├── 个性化鼓励                                                       │
│ │   ├── 连续打卡提醒                                                     │
│ │   └── 目标进度激励                                                     │
│ ├── AI英语例句                                                           │
│ │   ├── 语境例句生成                                                     │
│ │   ├── 难度自适应                                                       │
│ │   └── 语法解释                                                         │
│ ├── AI口语纠正                                                           │
│ │   ├── 发音评分                                                         │
│ │   ├── 语调指导                                                         │
│ │   └── 流利度评估                                                       │
│ ├── AI推荐学习内容                                                       │
│ │   ├── 智能推荐                                                         │
│ │   ├── 薄弱项强化                                                       │
│ │   └── 个性化路径                                                       │
│ └── AI学习总结                                                           │
│     ├── 每日总结                                                         │
│     ├── 周报生成                                                         │
│     └── 学习建议                                                         │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│ 5. 学习数据分析 Learning Analytics                                      │
├─────────────────────────────────────────────────────────────────────────┤
│ ├── 每周学习报告                                                         │
│ │   ├── 学习时长统计                                                     │
│ │   ├── 完成情况                                                         │
│ │   └── 进步分析                                                         │
│ ├── 学习时长统计                                                         │
│ │   ├── 今日/本周/本月                                                   │
│ │   ├── 各类型分布                                                       │
│ │   └── 时段分析                                                         │
│ ├── 打卡趋势图                                                           │
│ │   ├── 连续天数曲线                                                     │
│ │   ├── 积分变化趋势                                                     │
│ │   └── 等级进度                                                         │
│ ├── 弱项分析                                                             │
│ │   ├── 单词薄弱项                                                       │
│ │   ├── 语法薄弱项                                                       │
│ │   └── 听说读写弱点                                                     │
│ └── 单词掌握率                                                           │
│     ├── 已掌握词汇量                                                     │
│     ├── 待复习词汇                                                       │
│     └── 遗忘曲线提醒                                                     │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│ 6. 社交传播 Social Sharing                                               │
├─────────────────────────────────────────────────────────────────────────┤
│ ├── 打卡分享海报                                                         │
│ │   ├── 今日打卡海报                                                     │
│ │   ├── 成就分享                                                         │
│ │   └── 等级提升海报                                                     │
│ ├── 微信好友PK                                                           │
│ │   ├── 发起PK                                                           │
│ │   ├── PK结果分享                                                       │
│ │   └── PK排行榜                                                         │
│ ├── 学习邀请机制                                                         │
│ │   ├── 邀请码分享                                                       │
│ │   ├── 邀请链接                                                         │
│ │   └── 群聊邀请                                                         │
│ └── 裂变邀请奖励                                                         │
│     ├── 邀请有礼                                                         │
│     ├── 双向奖励                                                         │
│     └── 邀请排行榜                                                       │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│ 7. 后台管理系统 Admin System                                            │
├─────────────────────────────────────────────────────────────────────────┤
│ ├── 用户管理                                                             │
│ │   ├── 用户列表                                                         │
│ │   ├── 用户详情                                                         │
│ │   ├── 学习数据                                                         │
│ │   └── 状态管理                                                         │
│ ├── 内容管理                                                             │
│ │   ├── 单词库管理                                                       │
│ │   ├── 文章库管理                                                       │
│ │   ├── 听力材料管理                                                     │
│ │   └── 跟读材料管理                                                     │
│ ├── 打卡配置                                                             │
│ │   ├── 每日任务配置                                                     │
│ │   ├── 积分规则配置                                                     │
│ │   └── 等级规则配置                                                     │
│ ├── 活动配置                                                             │
│ │   ├── Banner管理                                                       │
│ │   ├── 弹窗活动                                                         │
│ │   └── 限时任务                                                         │
│ ├── 数据分析                                                             │
│ │   ├── DAU/MAU                                                          │
│ │   ├── 留存分析                                                         │
│ │   ├── 转化漏斗                                                         │
│ │   └── 业务报表                                                         │
│ └── 系统设置                                                             │
│     ├── 消息推送                                                         │
│     ├── 审核规则                                                         │
│     └── 权限管理                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 二、页面结构

### 2.1 小程序页面 (共20+页面)

```
┌────────────────────────────────────────────────────────────┐
│                      小程序页面结构                           │
└────────────────────────────────────────────────────────────┘

TabBar 页面 (5个主入口)
────────────────────────────────────────────────────────────
pages/
├── index/                          # 首页
│   ├── 今日学习状态卡片
│   ├── 连续打卡展示
│   ├── 今日任务列表
│   ├── AI推荐学习
│   └── 学习地图入口
│
├── clock/                          # 打卡页
│   ├── 今日打卡日历
│   ├── 打卡类型选择
│   ├── 学习完成确认
│   └── 打卡结果展示
│
├── learn/                          # 学习页
│   ├── 学习类型Tab (6个)
│   │   ├── 背单词
│   │   ├── 阅读
│   │   ├── 听力
│   │   ├── 跟读
│   │   ├── 口语
│   │   └── 写作
│   ├── 学习内容列表
│   └── 学习进度追踪
│
├── ranking/                        # 排行榜
│   ├── 总积分排行
│   ├── 周排行
│   ├── 日排行
│   ├── 好友排行
│   └── 学习PK入口
│
└── profile/                        # 我的
    ├── 用户信息卡片
    ├── 等级进度
    ├── 勋章墙
    ├── 设置入口
    └── 其他功能入口

功能页面
────────────────────────────────────────────────────────────
├── word-detail/                    # 单词详情页
│   ├── 单词信息展示
│   ├── 例句展示
│   ├── 发音播放
│   └── 添加到生词本
│
├── article/                        # 文章阅读页
│   ├── 文章内容
│   ├── 生词高亮
│   ├── 阅读理解
│   └── AI解读
│
├── listening/                      # 听力练习页
│   ├── 听力材料
│   ├── 播放控制
│   ├── 听力原文
│   └── 听写模式
│
├── reading/                        # 跟读练习页
│   ├── 跟读材料
│   ├── AI评分展示
│   ├── 录音对比
│   └── 跟读历史
│
├── ai-assistant/                   # AI助手页
│   ├── AI对话
│   ├── 学习推荐
│   └── 口语纠正
│
├── report/                         # 学习报告页
│   ├── 今日总结
│   ├── 周报
│   ├── 月报
│   └── 数据可视化
│
├── achievement/                    # 成就中心页
│   ├── 等级展示
│   ├── 勋章墙
│   ├── 成就进度
│   └── 成就详情
│
├── invite/                         # 邀请好友页
│   ├── 邀请码
│   ├── 邀请海报
│   ├── 邀请记录
│   └── 奖励领取
│
├── settings/                      # 设置页
│   ├── 学习目标设置
│   ├── 每日提醒
│   ├── 账号绑定
│   ├── 隐私设置
│   └── 关于我们
│
└── pk/                            # PK对战页
    ├── 发起PK
    ├── PK进行中
    └── PK结果

引导流程页面
────────────────────────────────────────────────────────────
├── guide/                         # 新手引导
│   ├── 欢迎页
│   ├── 目标选择
│   ├── 水平测试
│   └── 学习计划
│
└── login/                         # 登录页
    ├── 微信授权
    └── 手机号登录
```

### 2.2 后台管理页面 (共8个)

```
Admin/
├── index.tsx                      # 管理后台首页
│   ├── 数据概览
│   ├── 今日数据
│   ├── 用户趋势
│   └── 快捷入口
│
├── users/                         # 用户管理
│   ├── 用户列表
│   ├── 用户搜索
│   ├── 用户详情
│   └── 数据导出
│
├── content/                       # 内容管理
│   ├── word-lib/                  # 单词库管理
│   ├── article-lib/               # 文章库管理
│   ├── audio-lib/                 # 听力材料管理
│   └── reading-lib/               # 跟读材料管理
│
├── analytics/                     # 数据分析
│   ├── dashboard/                 # 数据大盘
│   ├── retention/                 # 留存分析
│   └── funnel/                   # 转化漏斗
│
└── activity/                      # 活动配置
    ├── banner/                    # Banner管理
    ├── popup/                     # 弹窗管理
    └── task/                      # 任务配置
```

---

## 三、数据库设计 (PostgreSQL)

### 3.1 ER图概述

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│    users      │     │   checkins   │     │   records    │
├──────────────┤     ├──────────────┤     ├──────────────┤
│ id (PK)       │────<│ id (PK)      │     │ id (PK)      │
│ openid        │     │ user_id (FK) │────<│ user_id (FK) │
│ nickname      │     │ date         │     │ checkin_id   │
│ avatar        │     │ types[]      │     │ type         │
│ level         │     │ points       │     │ content_id   │
│ exp_points    │     │ streak_days  │     │ duration     │
│ streak_days   │     │ created_at   │     │ score        │
│ english_level │     └──────────────┘     │ created_at   │
│ daily_goal    │                           └──────────────┘
│ created_at    │
└──────────────┘           │
      │                    │
      │                    │
      ▼                    ▼
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│    badges    │     │    words     │     │   articles   │
├──────────────┤     ├──────────────┤     ├──────────────┤
│ id (PK)      │     │ id (PK)      │     │ id (PK)      │
│ name         │     │ word         │     │ title        │
│ description  │     │ phonetic     │     │ content      │
│ icon         │     │ definition   │     │ level        │
│ type         │     │ examples     │     │ type         │
│ requirement  │     │ audio_url    │     │ audio_url    │
│ created_at   │     │ difficulty   │     │ created_at   │
└──────────────┘     └──────────────┘     └──────────────┘

┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   rewards    │     │   levels     │     │   invites    │
├──────────────┤     ├──────────────┤     ├──────────────┤
│ id (PK)      │     │ id (PK)      │     │ id (PK)      │
│ user_id (FK) │     │ level        │     │ inviter_id   │
│ type         │     │ min_exp      │     │ invitee_id   │
│ name         │     │ max_exp      │     │ reward       │
│ description  │     │ title        │     │ status       │
│ claimed      │     │ badge_id     │     │ created_at   │
│ created_at   │     │ icon         │     └──────────────┘
└──────────────┘     └──────────────┘
```

### 3.2 表结构详情

```sql
-- =============================================
-- 用户表 (users)
-- =============================================
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    openid VARCHAR(128) UNIQUE NOT NULL,           -- 微信OpenID
    unionid VARCHAR(128),                            -- 微信UnionID
    nickname VARCHAR(64),                            -- 昵称
    avatar VARCHAR(512),                             -- 头像URL
    phone VARCHAR(20),                              -- 手机号
    level INTEGER DEFAULT 1,                        -- 当前等级
    exp_points INTEGER DEFAULT 0,                   -- 经验值
    total_points INTEGER DEFAULT 0,                 -- 总积分
    streak_days INTEGER DEFAULT 0,                  -- 连续打卡天数
    max_streak_days INTEGER DEFAULT 0,              -- 最长连续天数
    last_checkin_date DATE,                         -- 最后打卡日期
    english_level VARCHAR(32) DEFAULT 'beginner',   -- 英语水平
    daily_goal_type VARCHAR(32) DEFAULT 'balanced', -- 每日目标类型
    daily_goal_minutes INTEGER DEFAULT 30,           -- 每日目标分钟数
    push_enabled BOOLEAN DEFAULT true,              -- 推送是否开启
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_openid ON users(openid);
CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_users_level ON users(level DESC);
CREATE INDEX idx_users_streak ON users(streak_days DESC);

-- =============================================
-- 用户等级配置表 (levels)
-- =============================================
CREATE TABLE levels (
    id SERIAL PRIMARY KEY,
    level INTEGER UNIQUE NOT NULL,
    min_exp INTEGER NOT NULL,
    max_exp INTEGER,
    title VARCHAR(64) NOT NULL,                     -- 等级称号
    icon VARCHAR(256),                              -- 等级图标
    color VARCHAR(32),                               -- 等级颜色
    privilege TEXT,                                 -- 等级特权JSON
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 初始化等级数据 (1-60级)
INSERT INTO levels (level, min_exp, max_exp, title, icon, color) VALUES
(1, 0, 100, '英语小白', 'bronze_1', '#CD7F32'),
(2, 100, 250, '初学者', 'bronze_2', '#CD7F32'),
-- ... 完整60级数据
(60, 999999, NULL, '英语王者', 'champion', '#FFD700');

-- =============================================
-- 打卡记录表 (checkins)
-- =============================================
CREATE TABLE checkins (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    checkin_date DATE NOT NULL,                      -- 打卡日期
    streak_days INTEGER DEFAULT 0,                   -- 当日连续天数
    total_minutes INTEGER DEFAULT 0,                -- 当日学习总时长
    total_points INTEGER DEFAULT 0,                  -- 当日获得积分
    is_supplement BOOLEAN DEFAULT false,             -- 是否补签
    supplement_date DATE,                            -- 补签的日期
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, checkin_date)
);

CREATE INDEX idx_checkins_user_date ON checkins(user_id, checkin_date);
CREATE INDEX idx_checkins_date ON checkins(checkin_date);

-- =============================================
-- 学习记录表 (records)
-- =============================================
CREATE TABLE records (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    checkin_id INTEGER REFERENCES checkins(id) ON DELETE SET NULL,
    type VARCHAR(32) NOT NULL,                       -- learning_type: word/reading/listening/shadowing/speaking/writing
    content_id INTEGER,                              -- 内容ID (单词/文章等)
    duration INTEGER DEFAULT 0,                      -- 学习时长(秒)
    score INTEGER,                                   -- 得分(如适用)
    correct_count INTEGER DEFAULT 0,                 -- 正确数量
    wrong_count INTEGER DEFAULT 0,                   -- 错误数量
    points_earned INTEGER DEFAULT 0,                 -- 获得积分
    exp_earned INTEGER DEFAULT 0,                   -- 获得经验
    ai_feedback TEXT,                                -- AI反馈
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_records_user ON records(user_id, created_at DESC);
CREATE INDEX idx_records_type ON records(type);
CREATE INDEX idx_records_date ON records(created_at);

-- =============================================
-- 单词表 (words)
-- =============================================
CREATE TABLE words (
    id SERIAL PRIMARY KEY,
    word VARCHAR(128) NOT NULL,
    phonetic_uk VARCHAR(128),                        -- 英式音标
    phonetic_us VARCHAR(128),                        -- 美式音标
    phonetic_audio_uk VARCHAR(512),                  -- 英式发音URL
    phonetic_audio_us VARCHAR(512),                  -- 美式发音URL
    definition TEXT,                                 -- 释义
    definition_cn TEXT,                              -- 中文释义
    examples JSONB,                                  -- 例句JSON: [{en, cn}]
    collocations JSONB,                              -- 搭配
    etymology VARCHAR(256),                          -- 词源
    difficulty INTEGER DEFAULT 1,                    -- 难度 1-5
    frequency INTEGER DEFAULT 0,                     -- 使用频率
    word_level VARCHAR(32),                          -- 对应等级: CET4/CET6/IELTS/TOEFL
    tags JSONB,                                      -- 标签: ['n', 'v', 'adj']
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_words_word ON words(word);
CREATE INDEX idx_words_level ON words(word_level);
CREATE INDEX idx_words_difficulty ON words(difficulty);

-- =============================================
-- 用户单词掌握表 (user_words)
-- =============================================
CREATE TABLE user_words (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    word_id INTEGER REFERENCES words(id) ON DELETE CASCADE,
    mastery_level INTEGER DEFAULT 0,                 -- 掌握程度 0-5
    correct_count INTEGER DEFAULT 0,                 -- 正确次数
    wrong_count INTEGER DEFAULT 0,                  -- 错误次数
    next_review_date DATE,                            -- 下次复习日期
    last_reviewed_at TIMESTAMP,
    is_learned BOOLEAN DEFAULT false,                -- 是否已学习
    is_mastered BOOLEAN DEFAULT false,               -- 是否已掌握
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, word_id)
);

CREATE INDEX idx_user_words_user ON user_words(user_id);
CREATE INDEX idx_user_words_review ON user_words(user_id, next_review_date);

-- =============================================
-- 文章表 (articles)
-- =============================================
CREATE TABLE articles (
    id SERIAL PRIMARY KEY,
    title VARCHAR(256) NOT NULL,
    title_cn VARCHAR(256),                           -- 中文标题
    content TEXT NOT NULL,                           -- 文章内容
    summary TEXT,                                    -- 文章摘要
    word_count INTEGER,                              -- 单词数
    reading_time INTEGER,                            -- 预估阅读时间(秒)
    difficulty VARCHAR(32),                          -- 难度等级
    category VARCHAR(64),                            -- 分类
    tags JSONB,                                      -- 标签
    cover_image VARCHAR(512),                        -- 封面图
    audio_url VARCHAR(512),                          -- 朗读音频
    source VARCHAR(128),                             -- 来源
    source_url VARCHAR(512),                         -- 原文链接
    is_featured BOOLEAN DEFAULT false,               -- 是否精选
    is_active BOOLEAN DEFAULT true,                  -- 是否启用
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_articles_difficulty ON articles(difficulty);
CREATE INDEX idx_articles_category ON articles(category);
CREATE INDEX idx_articles_featured ON articles(is_featured);

-- =============================================
-- 听力材料表 (audio_materials)
-- =============================================
CREATE TABLE audio_materials (
    id SERIAL PRIMARY KEY,
    title VARCHAR(256) NOT NULL,
    title_cn VARCHAR(256),
    content TEXT,                                    -- 原文内容
    audio_url VARCHAR(512) NOT NULL,                 -- 音频URL
    duration INTEGER,                                -- 音频时长(秒)
    transcript TEXT,                                 -- 完整字幕/原文
    difficulty VARCHAR(32),
    category VARCHAR(64),                            -- 分类: news/story/dialogue
    tags JSONB,
    is_featured BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    play_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audio_difficulty ON audio_materials(difficulty);
CREATE INDEX idx_audio_category ON audio_materials(category);

-- =============================================
-- 跟读材料表 (shadowing_materials)
-- =============================================
CREATE TABLE shadowing_materials (
    id SERIAL PRIMARY KEY,
    title VARCHAR(256) NOT NULL,
    content TEXT NOT NULL,                          -- 跟读文本
    audio_url VARCHAR(512) NOT NULL,                 -- 原音URL
    duration INTEGER,                                -- 音频时长(秒)
    transcript TEXT,                                 -- 完整原文
    difficulty VARCHAR(32),
    category VARCHAR(64),                            -- 分类
    tags JSONB,
    is_featured BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =============================================
-- 勋章表 (badges)
-- =============================================
CREATE TABLE badges (
    id SERIAL PRIMARY KEY,
    code VARCHAR(64) UNIQUE NOT NULL,                -- 勋章代码
    name VARCHAR(64) NOT NULL,                       -- 勋章名称
    description TEXT,                                -- 描述
    icon VARCHAR(256),                               -- 图标URL
    type VARCHAR(32),                                -- 类型: streak/learning/special
    requirement_type VARCHAR(32),                    -- 达成条件类型
    requirement_value INTEGER,                       -- 达成条件值
    reward_points INTEGER DEFAULT 0,                 -- 奖励积分
    reward_exp INTEGER DEFAULT 0,                    -- 奖励经验
    rarity INTEGER DEFAULT 1,                        -- 稀有度 1-5
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 初始化勋章数据
INSERT INTO badges (code, name, description, type, requirement_type, requirement_value) VALUES
('first_checkin', '初次打卡', '完成第一次打卡', 'streak', 'checkin_count', 1),
('streak_7', '7天连续', '连续打卡7天', 'streak', 'streak_days', 7),
('streak_30', '30天坚持', '连续打卡30天', 'streak', 'streak_days', 30),
('streak_100', '100天大师', '连续打卡100天', 'streak', 'streak_days', 100),
('streak_365', '年度冠军', '连续打卡365天', 'streak', 'streak_days', 365),
('word_100', '单词达人', '掌握100个单词', 'learning', 'word_count', 100),
('word_500', '单词专家', '掌握500个单词', 'learning', 'word_count', 500),
('word_1000', '单词大师', '掌握1000个单词', 'learning', 'word_count', 1000),
('reading_50', '阅读新手', '阅读50篇文章', 'learning', 'reading_count', 50),
('reading_100', '阅读达人', '阅读100篇文章', 'learning', 'reading_count', 100),
('early_bird', '早起鸟', '早上6点前完成打卡', 'special', 'early_checkin', 1),
('night_owl', '夜猫子', '晚上11点后完成打卡', 'special', 'late_checkin', 1),
('invite_5', '邀请达人', '邀请5位好友', 'special', 'invite_count', 5),
('invite_20', '邀请大师', '邀请20位好友', 'special', 'invite_count', 20);

-- =============================================
-- 用户勋章表 (user_badges)
-- =============================================
CREATE TABLE user_badges (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    badge_id INTEGER REFERENCES badges(id) ON DELETE CASCADE,
    earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_displayed BOOLEAN DEFAULT true,               -- 是否展示在主页
    UNIQUE(user_id, badge_id)
);

CREATE INDEX idx_user_badges_user ON user_badges(user_id);

-- =============================================
-- 每日奖励配置表 (daily_rewards)
-- =============================================
CREATE TABLE daily_rewards (
    id SERIAL PRIMARY KEY,
    streak_days INTEGER UNIQUE NOT NULL,             -- 连续天数
    reward_points INTEGER NOT NULL,                  -- 奖励积分
    reward_exp INTEGER NOT NULL,                    -- 奖励经验
    reward_type VARCHAR(32),                         -- 额外奖励类型
    reward_value INTEGER,                            -- 额外奖励值
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO daily_rewards (streak_days, reward_points, reward_exp) VALUES
(1, 10, 5),
(2, 15, 8),
(3, 20, 10),
(4, 25, 12),
(5, 30, 15),
(6, 35, 18),
(7, 50, 25),        -- 7天额外奖励
(14, 60, 30),
(21, 75, 40),
(30, 100, 50),      -- 30天额外奖励
(60, 120, 60),
(90, 150, 80),
(100, 200, 100),    -- 100天额外奖励
(180, 250, 120),
(365, 500, 250);    -- 365天额外奖励

-- =============================================
-- 邀请记录表 (invites)
-- =============================================
CREATE TABLE invites (
    id SERIAL PRIMARY KEY,
    inviter_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    invitee_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    invite_code VARCHAR(32) NOT NULL,               -- 邀请码
    status VARCHAR(32) DEFAULT 'pending',            -- pending/accepted/rewarded
    reward_points INTEGER DEFAULT 0,                 -- 邀请奖励
    rewarded_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    accepted_at TIMESTAMP
);

CREATE INDEX idx_invites_inviter ON invites(inviter_id);
CREATE INDEX idx_invites_code ON invites(invite_code);

-- =============================================
-- PK对战记录表 (pk_records)
-- =============================================
CREATE TABLE pk_records (
    id SERIAL PRIMARY KEY,
    user1_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    user2_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    user1_score INTEGER DEFAULT 0,
    user2_score INTEGER DEFAULT 0,
    winner_id INTEGER,
    pk_type VARCHAR(32),                            -- daily/weekly/friend
    status VARCHAR(32) DEFAULT 'ongoing',            -- ongoing/finished
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    finished_at TIMESTAMP
);

CREATE INDEX idx_pk_ongoing ON pk_records(status, started_at);

-- =============================================
-- 学习目标表 (learning_goals)
-- =============================================
CREATE TABLE learning_goals (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    goal_type VARCHAR(32),                         -- word/reading/listening等
    daily_target INTEGER,                           -- 每日目标数量
    weekly_target INTEGER,                          -- 每周目标数量
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, goal_type)
);

-- =============================================
-- 用户会话表 (sessions)
-- =============================================
CREATE TABLE sessions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(256) NOT NULL,
    platform VARCHAR(32),                          -- weapp/h5/app
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_sessions_token ON sessions(token);
CREATE INDEX idx_sessions_user ON sessions(user_id);

-- =============================================
-- Banner配置表 (banners)
-- =============================================
CREATE TABLE banners (
    id SERIAL PRIMARY KEY,
    title VARCHAR(128) NOT NULL,
    image_url VARCHAR(512) NOT NULL,
    link_type VARCHAR(32),                         -- article/word/pk/custom
    link_value VARCHAR(256),                        -- 内容ID或URL
    position VARCHAR(32),                          -- 位置: home/learn/profile
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    start_date DATE,
    end_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =============================================
-- 系统配置表 (system_configs)
-- =============================================
CREATE TABLE system_configs (
    id SERIAL PRIMARY KEY,
    key VARCHAR(64) UNIQUE NOT NULL,
    value TEXT,
    description VARCHAR(256),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO system_configs (key, value, description) VALUES
('version', '1.0.0', '系统版本'),
('maintenance_mode', 'false', '维护模式'),
('min_checkin_duration', '300', '最低打卡时长(秒)'),
('points_per_minute', '2', '每分钟学习积分'),
('exp_per_minute', '1', '每分钟学习经验'),
('max_daily_supplement', '2', '每日最大补签次数');
```

---

## 四、API接口文档

### 4.1 接口概览

```
基础URL: /api/v1

认证方式: Bearer Token (JWT)

接口分组:
├── 认证模块 /auth
├── 用户模块 /users
├── 打卡模块 /checkin
├── 学习模块 /learning
├── 成就模块 /achievements
├── 排行榜模块 /ranking
├── AI模块 /ai
├── 社交模块 /social
└── 管理模块 /admin
```

### 4.2 详细接口定义

#### 4.2.1 认证模块 (Auth)

```typescript
// POST /api/v1/auth/login
// 微信登录
Request:
{
  code: string,           // 微信授权code
  encryptedData?: string,  // 加密数据
  iv?: string,             // 加密偏移量
}

Response:
{
  code: 200,
  msg: "success",
  data: {
    token: string,         // JWT Token
    userInfo: {
      id: number,
      openid: string,
      nickname: string,
      avatar: string,
      level: number,
      expPoints: number,
      streakDays: number
    },
    isNewUser: boolean      // 是否新用户
  }
}

// POST /api/v1/auth/phone
// 手机号登录
Request:
{
  phone: string,
  code: string,             // 短信验证码
}

// POST /api/v1/auth/refresh
// 刷新Token
Request:
{
  refreshToken: string
}

Response:
{
  code: 200,
  data: {
    token: string,
    expiresIn: number
  }
}
```

#### 4.2.2 用户模块 (Users)

```typescript
// GET /api/v1/users/profile
// 获取用户详情
Response:
{
  code: 200,
  data: {
    id: number,
    openid: string,
    nickname: string,
    avatar: string,
    phone?: string,
    level: number,
    levelTitle: string,
    expPoints: number,
    expToNextLevel: number,
    totalPoints: number,
    streakDays: number,
    maxStreakDays: number,
    englishLevel: string,
    dailyGoalType: string,
    dailyGoalMinutes: number,
    todayStudyMinutes: number,
    todayPoints: number,
    badges: Badge[],
    createdAt: string
  }
}

// PUT /api/v1/users/profile
// 更新用户资料
Request:
{
  nickname?: string,
  avatar?: string,
  englishLevel?: string,
  dailyGoalType?: string,
  dailyGoalMinutes?: number
}

// GET /api/v1/users/stats
// 获取用户统计数据
Response:
{
  code: 200,
  data: {
    totalStudyDays: number,         // 总学习天数
    totalStudyMinutes: number,      // 总学习时长
    totalWordsLearned: number,      // 已学单词
    totalArticlesRead: number,       // 已读文章
    totalAudioHours: number,         // 听力时长
    weeklyData: {                    // 本周数据
      day: string,
      minutes: number,
      points: number
    }[],
    monthlyData: {                   // 本月数据
      week: string,
      minutes: number,
      points: number
    }[]
  }
}

// PUT /api/v1/users/goals
// 更新学习目标
Request:
{
  englishLevel?: string,
  dailyGoalType?: string,
  dailyGoalMinutes?: number,
  goals?: {
    type: string,
    dailyTarget: number
  }[]
}
```

#### 4.2.3 打卡模块 (Checkin)

```typescript
// GET /api/v1/checkin/today
// 获取今日打卡状态
Response:
{
  code: 200,
  data: {
    hasCheckedIn: boolean,
    checkinTime?: string,
    streakDays: number,
    todayMinutes: number,
    todayPoints: number,
    todayTasks: {
      type: string,
      name: string,
      completed: boolean,
      progress: number,
      target: number
    }[],
    canSupplement: boolean,         // 是否可以补签
    supplementCount: number          // 补签次数
  }
}

// POST /api/v1/checkin
// 打卡
Request:
{
  type: 'word' | 'reading' | 'listening' | 'shadowing' | 'speaking' | 'writing',
  contentId?: number,
  duration: number,
  score?: number,
  correctCount?: number,
  wrongCount?: number
}

Response:
{
  code: 200,
  data: {
    success: true,
    points: number,                  // 本次获得积分
    exp: number,                     // 本次获得经验
    totalPoints: number,             // 总积分
    levelUp: boolean,                 // 是否升级
    newLevel?: number,
    streakDays: number,              // 当前连续天数
    newBadges?: Badge[],             // 新获得的勋章
    streakReward?: {                 // 连续打卡奖励
      points: number,
      exp: number,
      dayCount: number
    }
  }
}

// GET /api/v1/checkin/calendar
// 获取打卡日历
Query: { year: number, month: number }
Response:
{
  code: 200,
  data: {
    year: number,
    month: number,
    days: {
      date: string,
      hasCheckin: boolean,
      minutes: number,
      points: number,
      types: string[]
    }[]
  }
}

// POST /api/v1/checkin/supplement
// 补签
Request:
{
  date: string,                      // YYYY-MM-DD
  type: string,
  duration: number
}
```

#### 4.2.4 学习模块 (Learning)

```typescript
// GET /api/v1/learning/words/daily
// 获取今日单词
Query: { count?: number, difficulty?: string }
Response:
{
  code: 200,
  data: {
    words: {
      id: number,
      word: string,
      phoneticUk: string,
      phoneticUs: string,
      definition: string,
      definitionCn: string,
      examples: { en: string, cn: string }[],
      masteryLevel: number,
      isNew: boolean
    }[],
    total: number,
    mastered: number,
    toReview: number
  }
}

// POST /api/v1/learning/words/review
// 复习单词
Request: {
  wordId: number,
  result: 'correct' | 'wrong'
}

Response: {
  code: 200,
  data: {
    masteryLevel: number,
    nextReviewDate: string,
    isMastered: boolean
  }
}

// GET /api/v1/learning/words/random
// 获取随机单词(用于测试)
Query: { count: number, level?: string }
Response: {
  code: 200,
  data: Word[]
}

// GET /api/v1/learning/articles
// 获取文章列表
Query: {
  page?: number,
  pageSize?: number,
  difficulty?: string,
  category?: string
}
Response: {
  code: 200,
  data: {
    articles: Article[],
    total: number,
    page: number,
    pageSize: number
  }
}

// GET /api/v1/learning/articles/:id
// 获取文章详情
Response: {
  code: 200,
  data: Article & {
    words: {                          // 文章中的生词
      id: number,
      word: string,
      definition: string
    }[]
  }
}

// POST /api/v1/learning/articles/:id/complete
// 完成文章阅读
Request: {
  readTime: number,
  wordIds?: number[]                   // 点击查询过的单词ID
}

// GET /api/v1/learning/audio
// 获取听力材料列表
Query: { page?: number, category?: string, difficulty?: string }
Response: {
  code: 200,
  data: {
    materials: AudioMaterial[],
    total: number
  }
}

// POST /api/v1/learning/audio/:id/listen
// 完成听力练习
Request: {
  duration: number,
  type: 'listen' | 'dictation',
  score?: number,
  correctCount?: number
}

// GET /api/v1/learning/shadowing
// 获取跟读材料
Query: { difficulty?: string }
Response: {
  code: 200,
  data: {
    materials: ShadowingMaterial[]
  }
}

// POST /api/v1/learning/shadowing/:id/submit
// 提交跟读
Request: {
  audioUrl: string,                    // 用户录音URL
  duration: number
}
Response: {
  code: 200,
  data: {
    score: number,                     // AI评分 0-100
    feedback: string,                  // AI反馈
    pronunciationScore: number,        // 发音得分
    fluencyScore: number,              // 流畅度得分
    improvement: string                // 改进建议
  }
}
```

#### 4.2.5 成就模块 (Achievements)

```typescript
// GET /api/v1/achievements/badges
// 获取所有勋章
Response: {
  code: 200,
  data: {
    allBadges: Badge[],
    earnedBadges: Badge[],
    pendingBadges: {                   // 进行中的勋章
      badge: Badge,
      progress: number,
      progressText: string
    }[]
  }
}

// GET /api/v1/achievements/levels
// 获取等级信息
Response: {
  code: 200,
  data: {
    currentLevel: Level,
    nextLevel: Level,
    progress: number,                  // 0-100
    expToNext: number
  }
}

// GET /api/v1/achievements/rewards
// 获取连续打卡奖励
Query: { streakDays: number }
Response: {
  code: 200,
  data: {
    currentReward: Reward,
    nextReward: Reward,
    daysToNext: number
  }
}
```

#### 4.2.6 排行榜模块 (Ranking)

```typescript
// GET /api/v1/ranking
// 获取排行榜
Query: {
  type: 'total' | 'weekly' | 'daily' | 'friends',
  page?: number,
  pageSize?: number
}
Response: {
  code: 200,
  data: {
    myRank: number,
    rankings: {
      rank: number,
      userId: number,
      nickname: string,
      avatar: string,
      level: number,
      value: number                   // 积分或天数
    }[]
  }
}

// POST /api/v1/ranking/pk/invite
// 发起PK
Request: {
  type: 'friend' | 'random',
  friendId?: number
}
Response: {
  code: 200,
  data: {
    pkId: number,
    inviteCode: string
  }
}

// GET /api/v1/ranking/pk/:id
// 获取PK状态
Response: {
  code: 200,
  data: {
    id: number,
    status: 'waiting' | 'ongoing' | 'finished',
    myScore: number,
    opponentScore: number,
    opponent?: UserBasicInfo,
    winnerId?: number,
    reward?: { points: number, exp: number }
  }
}
```

#### 4.2.7 AI模块 (AI)

```typescript
// GET /api/v1/ai/encourage
// 获取每日鼓励语
Response: {
  code: 200,
  data: {
    message: string,
    type: 'encourage' | 'streak' | 'achievement' | 'progress',
    imageUrl?: string
  }
}

// GET /api/v1/ai/sentence
// 获取AI例句
Query: { word: string, count?: number }
Response: {
  code: 200,
  data: {
    sentences: {
      en: string,
      cn: string,
      difficulty: string
    }[]
  }
}

// POST /api/v1/ai/speech/feedback
// 获取口语反馈
Request: {
  audioUrl: string,
  text: string                       // 原文
}
Response: {
  code: 200,
  data: {
    score: number,
    pronunciationScore: number,
    fluencyScore: number,
    feedback: string,
    improvements: string[]
  }
}

// GET /api/v1/ai/recommend
// 获取学习推荐
Response: {
  code: 200,
  data: {
    todayFocus: string,              // 今日重点
    recommendedWords: Word[],
    recommendedArticles: Article[],
    weaknessAreas: string[],
    tip: string
  }
}

// GET /api/v1/ai/report/daily
// 获取每日AI总结
Query: { date: string }
Response: {
  code: 200,
  data: {
    summary: string,
    highlights: string[],
    improvements: string[],
    tomorrowTip: string,
    studyTime: number,
    tasksCompleted: number,
    pointsEarned: number
  }
}
```

#### 4.2.8 社交模块 (Social)

```typescript
// GET /api/v1/social/invite
// 获取邀请信息
Response: {
  code: 200,
  data: {
    inviteCode: string,
    inviteUrl: string,
    invitedCount: number,
    rewardConfig: {
      inviterReward: number,
      inviteeReward: number
    }
  }
}

// POST /api/v1/social/share/poster
// 生成分享海报
Request: {
  type: 'checkin' | 'achievement' | 'levelup' | 'invite'
}
Response: {
  code: 200,
  data: {
    posterUrl: string                // 海报图片URL
  }
}

// GET /api/v1/social/friends
// 获取好友列表
Response: {
  code: 200,
  data: {
    friends: UserBasicInfo[]
  }
}

// POST /api/v1/social/friends/add
// 添加好友
Request: { friendId: number }
```

#### 4.2.9 管理模块 (Admin)

```typescript
// GET /api/v1/admin/users
// 用户列表
Query: {
  page?: number,
  pageSize?: number,
  keyword?: string,
  level?: string,
  dateFrom?: string,
  dateTo?: string
}

// GET /api/v1/admin/users/:id
// 用户详情
Response: {
  code: 200,
  data: UserDetail & {
    records: Record[],
    checkins: Checkin[],
    badges: Badge[]
  }
}

// GET /api/v1/admin/analytics/overview
// 数据概览
Query: { dateFrom?: string, dateTo?: string }
Response: {
  code: 200,
  data: {
    today: {
      dau: number,                   // DAU
      newUsers: number,
      checkinCount: number,
      avgStudyMinutes: number
    },
    trends: {                        // 趋势数据
      date: string,
      dau: number,
      newUsers: number,
      checkinRate: number
    }[],
    topBadges: {                     // 热门勋章
      badgeId: number,
      name: string,
      count: number
    }[]
  }
}

// GET /api/v1/admin/analytics/retention
// 留存分析
Query: { cohortDate: string }
Response: {
  code: 200,
  data: {
    dailyRetention: { day: number, rate: number }[],
    weeklyRetention: { week: number, rate: number }[]
  }
}

// CRUD 操作 (管理员)
// POST   /api/v1/admin/words
// PUT    /api/v1/admin/words/:id
// DELETE /api/v1/admin/words/:id

// POST   /api/v1/admin/articles
// PUT    /api/v1/admin/articles/:id
// DELETE /api/v1/admin/articles/:id

// GET    /api/v1/admin/banners
// POST   /api/v1/admin/banners
// PUT    /api/v1/admin/banners/:id
// DELETE /api/v1/admin/banners/:id
```

---

## 五、MVP开发方案

### 5.1 MVP范围定义

**MVP版本目标**：实现核心打卡学习流程，验证产品核心价值

### 5.2 MVP功能清单

```
Phase 1: 核心闭环 (2周)
────────────────────────────────────────
[ ] 用户登录 (微信授权)
[ ] 学习目标设置
[ ] 每日打卡 (6种学习类型)
[ ] 积分系统
[ ] 等级系统
[ ] 勋章系统
[ ] 连续打卡记录
[ ] 基础UI/UX

Phase 2: 学习内容 (1周)
────────────────────────────────────────
[ ] 单词学习 (含例句)
[ ] 文章阅读 (含列表)
[ ] 听力材料 (播放)
[ ] 跟读练习 (录音+评分)

Phase 3: 成长激励 (1周)
────────────────────────────────────────
[ ] 打卡日历
[ ] 学习报告
[ ] 排行榜
[ ] 学习PK

Phase 4: AI功能 (1周)
────────────────────────────────────────
[ ] AI鼓励语
[ ] AI例句
[ ] AI口语反馈
[ ] AI学习推荐

Phase 5: 社交传播 (1周)
────────────────────────────────────────
[ ] 分享海报
[ ] 邀请好友
[ ] 好友PK

Phase 6: 后台管理 (1周)
────────────────────────────────────────
[ ] 用户管理
[ ] 内容管理
[ ] 数据分析
[ ] 活动配置
```

### 5.3 技术架构

```
┌─────────────────────────────────────────────────────────────┐
│                        前端 (Taro)                           │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐           │
│  │  首页   │ │  打卡   │ │  学习   │ │  排行   │  TabBar   │
│  └────┬────┘ └────┬────┘ └────┬────┘ └────┬────┘           │
│       └────────────┼───────────┼───────────┘               │
│                    │           │                            │
│  ┌─────────────────▼───────────▼────────────┐               │
│  │              状态管理 (Zustand)          │               │
│  │   userStore | checkinStore | learningStore               │
│  └─────────────────┬───────────────────────┘               │
│                    │                                        │
│  ┌─────────────────▼───────────────────────┐               │
│  │           网络请求 (Network)            │               │
│  │   自动Token | 错误处理 | 日志打印        │               │
│  └─────────────────┬───────────────────────┘               │
└────────────────────┼────────────────────────────────────────┘
                     │
                     │ HTTP /api/v1/*
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    后端 (NestJS)                            │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                    Controllers                        │  │
│  │  auth | users | checkin | learning | achievements    │  │
│  │  ranking | ai | social | admin                       │  │
│  └─────────────────────────┬────────────────────────────┘  │
│                            │                                │
│  ┌─────────────────────────▼────────────────────────────┐  │
│  │                    Services                          │  │
│  │  业务逻辑层 | 积分计算 | 等级计算 | 成就判定          │  │
│  └─────────────────────────┬────────────────────────────┘  │
│                            │                                │
│  ┌─────────────────────────▼────────────────────────────┐  │
│  │                    TypeORM                            │  │
│  │  PostgreSQL | Redis Cache | 数据验证                  │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 六、页面代码实现 (MVP版本)

### 6.1 首页 (pages/index/index.tsx)

### 6.2 打卡页 (pages/clock/index.tsx)

### 6.3 学习页 (pages/learn/index.tsx)

### 6.4 排行榜页 (pages/ranking/index.tsx)

### 6.5 我的页 (pages/profile/index.tsx)

---

## 七、后台管理代码

### 7.1 管理首页

### 7.2 用户管理

### 7.3 内容管理

### 7.4 数据分析
