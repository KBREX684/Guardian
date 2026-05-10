# Guardian — 项目架构书

> **Your Personal Weather Safety Companion**
>
> 版本：v1.0 MVP | 开发周期：3 天 | 技术决策：纯前端 PWA

---

## 目录

1. [项目概述](#1-项目概述)
2. [技术架构总览](#2-技术架构总览)
3. [目录结构](#3-目录结构)
4. [核心引擎设计](#4-核心引擎设计)
   - [4.1 Vulnerability Profile Engine（脆弱性画像引擎）](#41-vulnerability-profile-engine脆弱性画像引擎)
   - [4.2 Personal Risk Score Calculator（个人风险计算器）](#42-personal-risk-score-calculator个人风险计算器)
   - [4.3 Decision Tree Simulator（演练决策树模拟器）](#43-decision-tree-simulator演练决策树模拟器)
   - [4.4 Scenario Generator（场景生成器）](#44-scenario-generator场景生成器)
5. [数据模型](#5-数据模型)
6. [路由设计](#6-路由设计)
7. [组件树](#7-组件树)
8. [状态管理](#8-状态管理)
9. [天气 API 集成](#9-天气-api-集成)
10. [PWA 离线策略](#10-pwa-离线策略)
11. [3 天开发冲刺计划](#11-3-天开发冲刺计划)

---

## 1. 项目概述

### 1.1 定位

Guardian 是一个**深度个性化的天气安全伴侣**。它不是天气预报工具，而是回答一个核心问题：

> **"这个天气，对'我'意味着什么？我该具体做什么？"**

### 1.2 核心差异化

| 传统天气 App | Guardian |
|-------------|----------|
| 告诉你天气是什么 | 告诉你天气**对你**意味着什么 |
| 给出通用建议 | 基于**你的脆弱性画像**给出个性化建议 |
| 被动接收信息 | 通过 **Practice Mode** 主动演练应对 |
| 在线依赖 | PWA，离线可用 |

### 1.3 技术决策原则

- **纯前端优先**：所有核心逻辑在前端完成，不依赖后端服务
- **零付费 API**：天气数据用 Open-Meteo（免费、无 Key、全球覆盖）
- **PWA 优先**：从 Day 1 就设计离线架构
- **数据最小化**：所有用户数据存储在浏览器本地（IndexedDB），不上传任何服务器

---

## 2. 技术架构总览

```
┌──────────────────────────────────────────────────────────────────┐
│                        GUARDIAN PWA                              │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    PAGES (App Router)                       │ │
│  │  /            /build-profile   /dashboard   /practice      │ │
│  │  Landing      对话式画像构建    实时仪表盘    交互式演练     │ │
│  └──────────────────────────┬─────────────────────────────────┘ │
│                              │                                    │
│  ┌──────────────────────────▼─────────────────────────────────┐ │
│  │                    COMPONENTS                               │ │
│  │  ChatBubble  RiskGauge  DecisionCard  ProfileRadar         │ │
│  │  ActionCard  ScenarioPlayer  SafetyCard  ContrastView       │ │
│  └──────────────────────────┬─────────────────────────────────┘ │
│                              │                                    │
│  ┌──────────────────────────▼─────────────────────────────────┐ │
│  │                  CORE ENGINE (纯逻辑层)                      │ │
│  │                                                              │ │
│  │  ┌─────────────────┐  ┌─────────────────┐                   │ │
│  │  │ Profile Engine   │  │ Risk Calculator │                   │ │
│  │  │ • 因子采集        │  │ • 多因素加权     │                   │ │
│  │  │ • 画像构建        │  │ • 风险等级判定   │                   │ │
│  │  │ • 标签生成        │  │ • 行动建议映射   │                   │ │
│  │  └─────────────────┘  └─────────────────┘                   │ │
│  │                                                              │ │
│  │  ┌─────────────────┐  ┌─────────────────┐                   │ │
│  │  │ DecisionTree     │  │ ScenarioGen     │                   │ │
│  │  │ • 演练节点        │  │ • 场景模板       │                   │ │
│  │  │ • 分支逻辑        │  │ • 画像注入       │                   │ │
│  │  │ • 后果计算        │  │ • 场景装配       │                   │ │
│  │  └─────────────────┘  └─────────────────┘                   │ │
│  └──────────────────────────┬─────────────────────────────────┘ │
│                              │                                    │
│  ┌──────────────────────────▼─────────────────────────────────┐ │
│  │                    DATA LAYER                                │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │ │
│  │  │ Open-Meteo    │  │ IndexedDB    │  │ Zustand      │       │ │
│  │  │ 天气数据 API   │  │ 本地持久化    │  │ 运行时状态    │       │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘       │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                  OFFLINE LAYER                               │ │
│  │  Service Worker  │  Cache API  │  IndexedDB                 │ │
│  └────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

### 2.1 数据流向

```
用户输入位置 ──→ Open-Meteo API ──→ 天气数据
                                       │
用户对话式画像 ──→ Profile Engine ──→ 脆弱性画像
                                       │
                     ┌─────────────────┘
                     ▼
              Risk Calculator
                     │
          ┌──────────┼──────────┐
          ▼          ▼          ▼
      风险等级    行动建议    演练场景
          │          │          │
          ▼          ▼          ▼
      Dashboard   ActionCards  Practice Mode
```

---

## 3. 目录结构

```
Guardian/
├── ARCHITECTURE.md              ← 本文件
├── package.json
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
│
├── public/
│   ├── manifest.json            ← PWA manifest
│   ├── sw.js                    ← Service Worker (由 next-pwa 生成)
│   ├── icons/                   ← PWA 图标
│   │   ├── icon-192.png
│   │   └── icon-512.png
│   └── og-image.png             ← 社交分享图
│
└── src/
    ├── app/                     ← Next.js App Router 页面
    │   ├── layout.tsx           ← 根布局（PWA meta + 全局 Provider）
    │   ├── page.tsx             ← / Landing 页
    │   ├── build-profile/
    │   │   └── page.tsx         ← /build-profile 对话式画像构建
    │   ├── dashboard/
    │   │   └── page.tsx         ← /dashboard 实时安全仪表盘
    │   ├── practice/
    │   │   ├── page.tsx         ← /practice 演练大厅
    │   │   └── [scenario]/
    │   │       └── page.tsx     ← /practice/typhoon 等具体演练
    │   └── safety-card/
    │       └── page.tsx         ← /safety-card 安全卡片分享
    │
    ├── components/              ← UI 组件
    │   ├── chat/
    │   │   ├── ChatBubble.tsx          ← 对话气泡
    │   │   ├── ChatInput.tsx           ← 选项按钮组
    │   │   └── ProfileBuilder.tsx      ← 对话式画像完整组件
    │   ├── dashboard/
    │   │   ├── RiskGauge.tsx           ← 风险仪表盘刻度
    │   │   ├── WeatherCard.tsx         ← 天气数据卡片
    │   │   ├── ActionList.tsx          ← 行动建议列表
    │   │   ├── ContrastView.tsx        ← 多人对比视图 ★
    │   │   └── ProfileRadar.tsx        ← 脆弱性雷达图
    │   ├── practice/
    │   │   ├── ScenarioPlayer.tsx      ← 演练播放器 ★
    │   │   ├── DecisionCard.tsx        ← 决策选项卡片
    │   │   ├── ConsequenceModal.tsx    ← 后果揭示弹窗
    │   │   └── DebriefPanel.tsx        ← 演练复盘面板
    │   ├── safety/
    │   │   └── SafetyCard.tsx          ← 安全卡片内容
    │   └── ui/
    │       ├── Button.tsx
    │       ├── ProgressBar.tsx
    │       └── Badge.tsx
    │
    ├── engine/                  ← ★ 核心引擎（纯逻辑，无 UI 依赖）
    │   ├── profile/
    │   │   ├── questions.ts           ← 画像问题定义
    │   │   ├── buildProfile.ts        ← 画像构建主函数
    │   │   └── factors.ts             ← 风险因子映射表
    │   ├── risk/
    │   │   ├── calculate.ts           ← 风险计算主函数
    │   │   ├── thresholds.ts          ← 风险阈值定义
    │   │   └── actions.ts             ← 行动建议库
    │   ├── practice/
    │   │   ├── scenarios.ts           ← 演练场景定义
    │   │   ├── decisionTree.ts        ← 决策树核心逻辑
    │   │   └── consequences.ts        ← 后果计算函数
    │   └── scenario/
    │       └── generate.ts            ← 场景生成器
    │
    ├── hooks/                   ← 自定义 Hooks
    │   ├── useWeather.ts              ← 天气数据获取
    │   ├── useProfile.ts              ← 画像状态管理
    │   ├── useRiskCalculation.ts      ← 风险计算触发
    │   └── usePractice.ts             ← 演练流程控制
    │
    ├── store/                   ← Zustand 状态管理
    │   ├── profileStore.ts            ← 画像 + 脆弱性数据
    │   ├── weatherStore.ts            ← 天气数据
    │   ├── riskStore.ts               ← 风险计算结果
    │   └── practiceStore.ts           ← 演练状态
    │
    ├── lib/                     ← 工具库
    │   ├── weather.ts                 ← Open-Meteo API 封装
    │   ├── geo.ts                     ← 地理编码（城市名→坐标）
    │   ├── db.ts                      ← IndexedDB 封装
    │   └── utils.ts                   ← 通用工具
    │
    ├── types/                   ← TypeScript 类型定义
    │   ├── profile.ts                 ← Profile, VulnerabilityFactor
    │   ├── weather.ts                 ← WeatherData, WeatherRisk
    │   ├── practice.ts                ← Scenario, DecisionNode, Consequence
    │   └── risk.ts                    ← RiskLevel, ActionItem
    │
    └── data/                    ← 静态数据
        ├── personas.ts                ← Demo 预设画像（用于 ContrastView）
        ├── actionTemplates.ts         ← 行动建议模板库
        └── scenarioData.ts            ← 演练场景数据
```

---

## 4. 核心引擎设计

### 4.1 Vulnerability Profile Engine（脆弱性画像引擎）

**职责**：通过对话式交互收集用户关键信息，构建结构化的脆弱性画像。

#### 4.1.1 问题设计（8 个关键问题）

| # | 问题 | 选项 | 映射因子 | 权重 |
|---|------|------|----------|:---:|
| 1 | 你住在几楼？ | 平房/1-3楼/4楼以上 | `floodRisk` | 0.8 |
| 2 | 家里有 65 岁以上老人吗？ | 有(同住)/有(不同住)/无 | `elderlyDependency` | 0.9 |
| 3 | 有需要每天用药的人吗？ | 有/无 | `medicationDependency` | 0.9 |
| 4 | 有 5 岁以下儿童吗？ | 有/无 | `childDependency` | 0.7 |
| 5 | 主要出行方式？ | 步行/电动车/汽车/公交 | `mobilityConstraint` | 0.5 |
| 6 | 最近的医院/诊所多远？ | <1km/1-5km/>5km | `medicalAccess` | 0.6 |
| 7 | 家里有应急物资吗？ | 充足/有一些/没有 | `preparedness` | 0.6 |
| 8 | 是否有空调/暖气？ | 有/只有风扇/都没有 | `temperatureVulnerability` | 0.7 |

#### 4.1.2 因子计算伪代码

```
function buildProfile(answers: Answer[]): VulnerabilityProfile {
  const factors = {
    floodRisk:          calcFloodRisk(answers[0]),        // 0-10
    elderlyDependency:  answers[1] === '同住' ? 8 : answers[1] === '不同住' ? 5 : 0,
    medicationDependency: answers[2] === '有' ? 9 : 0,
    childDependency:    answers[3] === '有' ? 7 : 0,
    mobilityConstraint: answers[4] === '步行' ? 2 : answers[4] === '电动车' ? 5 : 1,
    medicalAccess:      answers[5] === '>5km' ? 8 : answers[5] === '1-5km' ? 4 : 1,
    preparedness:       answers[6] === '没有' ? 9 : answers[6] === '有一些' ? 5 : 1,
    temperatureVulnerability: answers[7] === '都没有' ? 10 : answers[7] === '只有风扇' ? 6 : 1,
  }

  const overallScore = weightedAverage(factors, weights)
  const criticalTags = generateTags(factors)  // e.g. ["洪水高危", "用药依赖", "独居老人"]

  return { factors, overallScore, criticalTags }
}
```

**关键设计原则**：
- 所有规则**透明可解释**，在 README 中公开映射表
- 不声称科学精确性，定位为**风险意识工具**
- 整体得分归一化到 0-100

---

### 4.2 Personal Risk Score Calculator（个人风险计算器）

**职责**：将天气数据与个人脆弱性画像交叉计算，生成**个人风险等级**和**个性化行动建议**。

#### 4.2.1 风险计算公式

```
PersonalRisk = WeatherRisk_Score × (1 + Vulnerability_Modifier)

其中：
  WeatherRisk_Score = 基于天气阈值的 0-10 分
  Vulnerability_Modifier = (VulnerabilityScore - 50) / 100
                          → 范围：-0.5 到 +0.5
```

#### 4.2.2 天气风险阈值

| 天气事件 | 触发条件 | WeatherRisk_Score |
|----------|----------|:---:|
| 台风/气旋 | 风速 > 118 km/h | 10 |
| 暴雨 | 降水量 > 100mm/24h | 8 |
| 洪水 | 降雨 > 50mm/h + 低洼区 | 9 |
| 极端高温 | 体感温度 > 40°C | 8 |
| 热浪 | 连续 3 天 > 35°C | 7 |
| 强风 | 阵风 > 60 km/h | 5 |
| 雷暴 | CAPE > 2000 J/kg | 6 |

#### 4.2.3 行动建议映射

```
function generateActions(risk: PersonalRisk, profile: VulnerabilityProfile): ActionItem[] {
  const actions = []

  // 通用规则
  if (risk.floodRisk > 6 && profile.factors.floodRisk > 5) {
    actions.push({ priority: 'HIGH', text: '准备撤离包，重要物品移至高层' })
  }

  // 个性化规则：用药依赖
  if (profile.factors.medicationDependency > 5 && risk.any > 5) {
    actions.push({ priority: 'CRITICAL', text: '确认至少 7 天药物储备' })
  }

  // 个性化规则：老人独居
  if (profile.factors.elderlyDependency > 5) {
    actions.push({ priority: 'HIGH', text: '联系邻居或家属确认互助安排' })
  }

  // 个性化规则：婴幼儿
  if (profile.factors.childDependency > 5 && risk.heatRisk > 5) {
    actions.push({ priority: 'HIGH', text: '准备充足饮用水和婴儿降温用品' })
  }

  return sortByPriority(actions)
}
```

---

### 4.3 Decision Tree Simulator（演练决策树模拟器）

**职责**：驱动 Practice Mode 的交互式灾害演练。

#### 4.3.1 决策树结构

```
                    [START: 台风 48h 后到达]
                    /         |          \
            [A: 立即撤离]  [B: 等待观望]  [C: 不做准备]
              /    \         /    \          /    \
         [正确]  [拥堵]  [准备]  [错失]  [危险]  [险情]
         正确但有  揭示了  好的   窗口期  严重   临界
         道路风险  未知风险  选择   已过   后果   警告
```

#### 4.3.2 节点数据结构

```typescript
interface DecisionNode {
  id: string
  scenario: string          // 场景描述 e.g. "台风预计 48 小时后登陆，目前你在..."
  context: {                // 基于用户画像注入的上下文
    location: string
    vulnerabilityTags: string[]
    timeRemaining: number   // 距离灾害到达的小时数
  }
  options: DecisionOption[]
}

interface DecisionOption {
  id: string
  label: string             // 选项文字
  isOptimal: boolean        // 是否为最佳选择
  consequence: {
    feedback: string        // 即时反馈
    riskDelta: number       // 对整体风险的影响 (-10 to +10)
    newFact: string         // 揭示一个用户可能不知道的事实
  }
  nextNodeId: string | null // 下一个节点（null = 演练结束）
}
```

#### 4.3.3 MVP 覆盖的两个场景

**场景 1：台风/洪水（5 个决策节点）**

```
Node 1: "台风 48h 后到达，你住在一楼，有 70 岁父亲同住。你做什么？"
├─ A: 立即开始准备应急包 ← 最优
├─ B: 等明天再看情况
└─ C: 我不在台风路径上，没事

Node 2 (A): "你做得很对！应急包基本准备好了。现在要决定父亲的事。"
├─ A: 让父亲搬到二楼亲戚家 ← 最优
├─ B: 父亲留在家里，你陪着
└─ C: 让父亲自己决定

... 共 5 个节点，约 3 分钟完整体验
```

**场景 2：极端高温（4 个决策节点）**

```
Node 1: "未来 3 天体感温度 42°C，你家只有风扇，有 6 个月大婴儿。"
├─ A: 去有空调的公共场所暂避 ← 最优
├─ B: 开风扇，多喂水
└─ C: 正常生活，太热了就开窗

...
```

#### 4.3.4 演练复盘设计

演练结束后展示三项复盘：

1. **你的选择总览**：决策树可视化（绿色=正确，黄色=可接受，红色=高风险）
2. **关键洞察**：揭示 2-3 个你在演练中没有意识到的风险
3. **改进建议**：基于你的画像给出具体的行为改进建议

---

### 4.4 Scenario Generator（场景生成器）

**职责**：根据用户的脆弱性画像和当前天气数据，动态装配演练场景。

```
function generateScenario(
  profile: VulnerabilityProfile,
  weatherRisk: WeatherRisk
): Scenario {

  // 1. 选择灾害类型（优先匹配当前最高天气风险）
  const disasterType = selectDisasterType(weatherRisk)

  // 2. 从模板库中选取基场景
  const baseScenario = scenarioTemplates[disasterType]

  // 3. 注入用户画像
  const personalizedScenario = injectProfile(baseScenario, {
    hasElderly: profile.factors.elderlyDependency > 3,
    hasChild: profile.factors.childDependency > 3,
    hasMedication: profile.factors.medicationDependency > 3,
    floodRisk: profile.factors.floodRisk,
    floorLevel: profile.factors.floodRisk,  // 从画像取
    mobility: profile.factors.mobilityConstraint,
  })

  // 4. 注入实时天气数据作为场景背景
  personalizedScenario.weatherContext = {
    currentTemp: weatherRisk.temperature,
    windSpeed: weatherRisk.windSpeed,
    rainfall: weatherRisk.precipitation,
  }

  return personalizedScenario
}
```

---

## 5. 数据模型

### 5.1 核心 TypeScript 类型

```typescript
// ========== 画像 ==========

interface VulnerabilityProfile {
  factors: {
    floodRisk: number              // 0-10
    elderlyDependency: number      // 0-10
    medicationDependency: number   // 0-10
    childDependency: number        // 0-10
    mobilityConstraint: number     // 0-10
    medicalAccess: number          // 0-10
    preparedness: number           // 0-10
    temperatureVulnerability: number // 0-10
  }
  overallScore: number             // 0-100
  criticalTags: string[]           // ["洪水高危", "用药依赖"]
  createdAt: number
}

interface ProfileQuestion {
  id: string
  text: string
  options: { value: string; label: string; next?: string }[]
  factorKey: keyof VulnerabilityProfile['factors']
}

// ========== 天气 ==========

interface WeatherData {
  current: {
    temperature: number
    feelsLike: number
    humidity: number
    windSpeed: number
    precipitation: number
    uvIndex: number
  }
  daily: DailyForecast[]
  alerts: WeatherAlert[]
}

interface WeatherRisk {
  type: 'typhoon' | 'flood' | 'heatwave' | 'thunderstorm' | 'strongWind' | 'none'
  score: number                    // 0-10
  triggers: string[]               // 触发的条件列表
}

// ========== 风险 ==========

interface PersonalRisk {
  weatherRisk: WeatherRisk
  vulnerabilityModifier: number
  overallScore: number             // 0-10, 归一化
  level: 'LOW' | 'MODERATE' | 'HIGH' | 'EXTREME'
  actions: ActionItem[]
}

interface ActionItem {
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
  text: string
  rationale: string                // 为什么这个建议对"你"重要
  category: 'evacuation' | 'supply' | 'health' | 'communication' | 'shelter'
}

// ========== 演练 ==========

interface Scenario {
  id: string
  disasterType: string
  title: string
  description: string
  nodes: DecisionNode[]
  startNodeId: string
}

interface DecisionNode {
  id: string
  scenario: string
  context: Record<string, unknown>
  options: DecisionOption[]
}

interface DecisionOption {
  id: string
  label: string
  isOptimal: boolean
  consequence: {
    feedback: string
    riskDelta: number
    newFact: string
  }
  nextNodeId: string | null
}

interface PracticeSession {
  scenarioId: string
  startedAt: number
  choices: { nodeId: string; optionId: string }[]
  completed: boolean
  riskScore: number                // 0-100（演练表现评分）
}

// ========== 安全卡片 ==========

interface SafetyCard {
  profile: VulnerabilityProfile
  risk: PersonalRisk
  topActions: ActionItem[]
  emergencyContacts: string[]
  generatedAt: number
}
```

### 5.2 IndexedDB 存储结构

```
Database: guardian-db
├── ObjectStore: profiles
│   └── key: "current" → VulnerabilityProfile
│
├── ObjectStore: weatherCache
│   └── key: "{lat},{lon}" → { data: WeatherData, cachedAt: number }
│
└── ObjectStore: practiceHistory
    └── key: autoIncrement → PracticeSession[]
```

---

## 6. 路由设计

| 路由 | 页面 | 状态要求 | 说明 |
|------|------|----------|------|
| `/` | Landing | 无 | 一句话介绍 + CTA 按钮 |
| `/build-profile` | 对话式画像构建 | 无 | 核心交互页，完成画像后自动跳转 |
| `/dashboard` | 个人安全仪表盘 | 需画像 + 天气 | 实时监测主页面 |
| `/practice` | 演练大厅 | 需画像 | 选择演练场景 |
| `/practice/[scenario]` | 交互式演练 | 需画像 + 场景 ID | 演练播放器 |
| `/safety-card` | 安全卡片 | 需画像 + 风险 | 分享/打印卡片 |

**路由守卫逻辑**：
- 未完成画像 → 访问 `/dashboard` 时重定向到 `/build-profile`
- 天气数据加载中 → `/dashboard` 显示骨架屏
- 演练页面需画像，但不需天气数据（可以做预存场景）

---

## 7. 组件树

```
<RootLayout>
  <PWAProvider>                          ← 注册 Service Worker
    <ProfileProvider>                    ← Zustand 状态桥接
      <WeatherProvider>
        ┌─ / (Landing)
        │   <HeroSection />
        │   <HowItWorks />
        │   <StartButton />
        │
        ├─ /build-profile
        │   <ProfileBuilder>
        │     <ChatBubble />             ← 系统消息气泡
        │     <ChatInput />              ← 用户选项按钮
        │     <ProgressBar />            ← 问题进度 1/8
        │   </ProfileBuilder>
        │   <ProfileCompleteCard />      ← 完成后展示画像摘要
        │
        ├─ /dashboard
        │   <DashboardHeader />
        │   <RiskGauge                   ← ★ 个人风险仪表盘
        │     score={personalRisk.score}
        │     level={personalRisk.level}
        │   />
        │   <WeatherCard />              ← 天气数据卡片
        │   <ActionList                  ← ★ 个性化行动建议
        │     actions={personalRisk.actions}
        │   />
        │   <ContrastView />             ← ★ 多人对比视图（展示用）
        │   <ProfileRadar                ← 脆弱性雷达图
        │     factors={profile.factors}
        │   />
        │
        ├─ /practice
        │   <ScenarioGrid>               ← 场景选择网格
        │     <ScenarioCard />           ← 单个场景卡片
        │   </ScenarioGrid>
        │
        ├─ /practice/[scenario]
        │   <ScenarioPlayer>             ← ★ 演练播放器
        │     <ScenarioHeader />
        │     <DecisionCard              ← 当前决策
        │       options={node.options}
        │     />
        │     <ConsequenceModal />       ← 揭示后果
        │     <ScenarioProgress />       ← 演练进度
        │   </ScenarioPlayer>
        │   <DebriefPanel />             ← 演练复盘（完成后展示）
        │
        └─ /safety-card
            <SafetyCard
              profile={profile}
              risk={personalRisk}
              actions={topActions}
            />
            <ShareButton />
            <PrintButton />
      </WeatherProvider>
    </ProfileProvider>
  </PWAProvider>
</RootLayout>
```

---

## 8. 状态管理

### 8.1 Zustand Store 设计

```typescript
// profileStore.ts
interface ProfileStore {
  profile: VulnerabilityProfile | null
  isBuilding: boolean
  currentQuestionIndex: number
  setProfile: (p: VulnerabilityProfile) => void
  clearProfile: () => void
  setCurrentQuestion: (i: number) => void
}

// weatherStore.ts
interface WeatherStore {
  weatherData: WeatherData | null
  isLoading: boolean
  error: string | null
  fetchWeather: (lat: number, lon: number) => Promise<void>
  clearWeather: () => void
}

// riskStore.ts
interface RiskStore {
  personalRisk: PersonalRisk | null
  isCalculating: boolean
  calculate: (weather: WeatherData, profile: VulnerabilityProfile) => void
}

// practiceStore.ts
interface PracticeStore {
  currentSession: PracticeSession | null
  currentNode: DecisionNode | null
  history: PracticeSession[]
  startSession: (scenarioId: string) => void
  makeChoice: (optionId: string) => void
  endSession: () => void
}
```

### 8.2 数据持久化流程

```
用户操作 ──→ Zustand Store (内存)
                  │
                  ▼ (关键操作后自动触发)
            IndexedDB 持久化
                  │
                  ▼ (Service Worker 拦截)
            Cache API 缓存静态资源
```

**持久化时机**：
- 画像构建完成 → 写入 IndexedDB
- 天气数据获取成功 → 写入 IndexedDB（含时间戳，15 分钟过期）
- 演练完成 → 写入 IndexedDB 历史记录

---

## 9. 天气 API 集成

### 9.1 Open-Meteo API 封装

```typescript
// lib/weather.ts

const OPEN_METEO_BASE = 'https://api.open-meteo.com/v1'

interface FetchWeatherParams {
  lat: number
  lon: number
}

async function fetchWeather(params: FetchWeatherParams): Promise<WeatherData> {
  const url = new URL(`${OPEN_METEO_BASE}/forecast`)
  url.searchParams.set('latitude', String(params.lat))
  url.searchParams.set('longitude', String(params.lon))
  url.searchParams.set('current', [
    'temperature_2m',
    'apparent_temperature',
    'relative_humidity_2m',
    'wind_speed_10m',
    'precipitation',
    'uv_index',
  ].join(','))
  url.searchParams.set('daily', [
    'temperature_2m_max',
    'temperature_2m_min',
    'precipitation_sum',
    'wind_speed_10m_max',
    'uv_index_max',
  ].join(','))
  url.searchParams.set('timezone', 'auto')
  url.searchParams.set('forecast_days', '7')

  const res = await fetch(url.toString())
  if (!res.ok) throw new Error('Weather fetch failed')
  return transformResponse(await res.json())
}
```

### 9.2 地理编码（城市名 → 坐标）

使用 Open-Meteo Geocoding API（同样免费）：

```typescript
async function geocode(cityName: string): Promise<{ lat: number; lon: number; name: string }> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`
  const res = await fetch(url)
  const data = await res.json()
  const result = data.results?.[0]
  return { lat: result.latitude, lon: result.longitude, name: result.name }
}
```

### 9.3 API 调用策略

- **请求频率**：最多每 15 分钟一次（缓存到 IndexedDB）
- **离线降级**：读取缓存数据，标记数据时间戳
- **错误处理**：展示"上次更新于 XX 分钟前"，不阻断核心功能
- **Demo 模式**：内置一组预设天气数据，确保演示时不需要真实网络

---

## 10. PWA 离线策略

### 10.1 缓存分层

| 资源类型 | 缓存策略 | 示例 |
|----------|----------|------|
| 静态资源 (JS/CSS/字体) | Cache First | Next.js 构建产物 |
| 演练场景数据 | Cache First | 场景模板 JSON |
| 天气 API 响应 | Network First + 15min 缓存 | Open-Meteo 数据 |
| 用户画像 | IndexedDB (始终可读) | 画像 JSON |
| 演练历史 | IndexedDB (始终可写) | PracticeSession |

### 10.2 Service Worker 逻辑（next-pwa 配置）

```javascript
// next.config.js
const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  runtimeCaching: [
    {
      // 天气 API：网络优先，缓存 15 分钟
      urlPattern: /^https:\/\/api\.open-meteo\.com\/.*/,
      handler: 'NetworkFirst',
      options: {
        cacheName: 'weather-api',
        expiration: { maxAgeSeconds: 60 * 15 },
      },
    },
    {
      // 演练场景：缓存优先
      urlPattern: /\/scenarios\/.*/,
      handler: 'CacheFirst',
      options: { cacheName: 'scenarios' },
    },
  ],
})
```

### 10.3 离线检测

```typescript
// hooks/useOnlineStatus.ts
function useOnlineStatus(): boolean {
  const [online, setOnline] = useState(navigator.onLine)
  useEffect(() => {
    const goOnline = () => setOnline(true)
    const goOffline = () => setOnline(false)
    window.addEventListener('online', goOnline)
    window.addEventListener('offline', goOffline)
    return () => {
      window.removeEventListener('online', goOnline)
      window.removeEventListener('offline', goOffline)
    }
  }, [])
  return online
}
```

离线状态下 Dashboard 显示 **"离线模式 — 显示上次更新的数据"** 提示条，演练模式正常可用。

---

## 11. 3 天开发冲刺计划

### Day 1 — 画像 + 天气 + 基础仪表盘

| 时段 | 任务 | 输出 |
|------|------|------|
| 09:00-10:00 | `npx create-next-app` + Tailwind + 目录搭建 | 项目可运行 |
| 10:00-12:00 | 画像引擎：`engine/profile/` 完整实现 | `buildProfile()` 可测试 |
| 12:00-13:00 | 天气 API 封装 + 地理编码 | `fetchWeather()` 可用 |
| 13:00-14:00 | 午休 | — |
| 14:00-16:00 | `/build-profile` 对话式 UI | 对话完成可构建画像 |
| 16:00-18:00 | 风险计算引擎：`engine/risk/` | `calculate()` 输出 PersonalRisk |
| 18:00-20:00 | `/dashboard` 基础 UI（RiskGauge + WeatherCard） | 仪表盘骨架可见 |
| 20:00-21:00 | 每日 Review + 修复 + README 初稿 | — |

### Day 2 — Practice Mode（核心日）

| 时段 | 任务 | 输出 |
|------|------|------|
| 09:00-11:00 | 决策树引擎：`engine/practice/decisionTree.ts` | 大树逻辑可单元测试 |
| 11:00-13:00 | 场景数据：台风场景 5 个节点 | 第一个场景数据完成 |
| 13:00-14:00 | 午休 | — |
| 14:00-16:00 | `/practice/[scenario]` 演练播放器 UI | 台风场景可完整走通 |
| 16:00-18:00 | ConsequenceModal + DebriefPanel UI | 演练闭环完成 |
| 18:00-20:00 | 场景 2：极端高温 4 个节点 | 第二个场景完成 |
| 20:00-21:00 | ContrastView（多人对比视图） | Demo 核心展示组件 |

### Day 3 — PWA + 打磨 + 演示准备

| 时段 | 任务 | 输出 |
|------|------|------|
| 09:00-11:00 | PWA 配置 + Service Worker + 离线测试 | 离线可用 |
| 11:00-13:00 | `/safety-card` 页面 + 打印/分享 | 安全卡片完成 |
| 13:00-14:00 | 午休 | — |
| 14:00-16:00 | UI 打磨：Framer Motion 动效 + 响应式 | 视觉完善 |
| 16:00-18:00 | Landing 页 `/` + 预设 Demo 数据 | 完整产品 |
| 18:00-19:00 | 1 分钟 Demo 视频录制 | 视频完成 |
| 19:00-21:00 | README + Devpost 文案 + 最终检查 | 提交就绪 |

---

## 附录 A：核心创新点总结

| 创新点 | 说明 | 为什么评委没见过 |
|--------|------|------------------|
| **Practice Mode** | 交互式灾害决策演练 | 没有人把"灾害演练"做成产品功能 |
| **个人脆弱性画像** | 多因素加权风险评估 | 大多数天气 App 不区分用户身份 |
| **对话式画像构建** | 非表单、非问卷，是渐进对话 | 交互范式中等创新 |
| **同一预警/三人对比** | Demo 的分屏对比展示 | 展示手法而非技术，但效果极强 |
| **全离线 PWA** | 从 Day 1 设计离线 | 不是事后加的 offline 标签 |

---

## 附录 B：技术风险与应对

| 风险 | 概率 | 影响 | 应对 |
|------|:---:|:---:|------|
| Open-Meteo API 限流 | 低 | 中 | 内置 3 组预设天气数据，Demo 时切预设 |
| Practice Mode 节点逻辑 bug | 中 | 高 | 每个场景写完立即手工测试 3 次 |
| PWA Service Worker 调试困难 | 中 | 中 | 预留时间，备选方案是简单 Cache-First |
| Framer Motion 性能问题 | 低 | 低 | 谨慎使用，只在关键交互加动效 |
| 地理编码不准确（用户输入中文城市名） | 中 | 中 | 提供城市名自动补全 + 手动选择列表 |

---

> **文档版本**: v1.0 | **最后更新**: 2026-05-10 | **作者**: Guardian Team
