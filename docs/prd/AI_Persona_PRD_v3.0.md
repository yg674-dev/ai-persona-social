# AI Persona — Local & Creator Ecosystem

**Product Requirements Document（PRD） | V3.0 | 2026-12-26（产品战略与执行评审稿 / Strategy & execution draft）**

项目状态：V1.1 早期工程需求；Claude V2.1 原型自述；V2.2 合并基线；V3.0 为美国市场本土化与 Creator 生态升级。原型自述未运行验证，TikTok 无确认合作，新增功能均为待实现的提案，不是上线状态。  
面向：创始人、产品、设计、工程、算法、Trust & Safety、运营。  
产品形态：Web-first 响应式 MVP（保留深色原型）；后续移动端。  
核心主张：**Find your people. Do what you love.** / People come for answers and shared curiosity. They stay for relationships and grow through belonging.

## 00. US Market & TikTok Ecosystem — 美国市场战略分析

### 产品战略 / Product thesis

AI Persona 不与 TikTok 争夺观看时长，而是解决内容引发兴趣之后，用户如何找到同伴、真正参与、长期学习和获得归属感。把产品定位为 AI-powered Interest-to-Connection Platform。

AI Persona should not compete for watch time. It helps people turn curiosity sparked by content into participation, recurring human relationships, accumulated knowledge and belonging. Position it as an AI-powered Interest-to-Connection Platform.

### 市场信号 / Market signals

Pew 的 2025 年调查显示，美国成年人每天使用 TikTok 的比例为 24%，18–29 岁为 47%。TikTok 于 2026 年 2 月宣布美国 Local Feed，按位置、主题和发布时间呈现本地内容、活动和商家。[S01–S02] 这证明发现渠道存在，不证明用户一定愿意在 AI Persona 中结伴，后者要实测。

Pew’s 2025 survey reports daily TikTok use of 24% among U.S. adults and 47% among ages 18–29. TikTok announced a U.S. Local Feed in February 2026, featuring local content, events and businesses ranked by location, topic and recency. [S01–S02] These are discovery signals, not proof of demand for AI Persona.

### 问题假设 / Problem hypothesis

用户收藏视频不一定行动；陌生人找共同活动常存在发起成本、时间协调、信任和持续性问题。美国社会连接报告提供公共议题背景 [S03]，不是本产品降低孤独感的证据。通过 15–20 次访谈和 4 周 NYC pilot 验证，不对用户贴孤独标签，不做临床心理承诺。

Saved content may not turn into action; coordinating participation with unfamiliar people may be difficult. The U.S. social-connection advisory establishes context [S03], not evidence that this product reduces loneliness. Validate with interviews and a four-week NYC pilot; never infer loneliness or promise clinical benefit.

### 产品切入 / Beachhead

先做 NYC 本地摄影，邀请年满18岁的摄影初学者、刚到城市的成年居民、学生与年轻职业人士，以及经审核的摄影组织者。Cornell Tech/校园社团、本地 Photo Walk 主办方是潜在招募渠道，未获得合作承诺。[S09] 不同时开放所有垂直社区。

Start with adult NYC beginner photographers, newcomers, students, young professionals and vetted organizers. Campus clubs and local photo-walk hosts are candidate recruitment channels, not secured partnerships. [S09] Do not launch every vertical community at once.

### 差异化 / Competitive wedge

既有内容平台重在发现，问答工具重在解答，社区论坛重在讨论，活动平台重在组织。AI Persona 将自愿的非敏感目标、专业知识、匹配、共同任务和重复经历连成闭环；没有任何 TikTok API 时也能独立交付。

Content platforms optimize discovery; assistants answer; forums support discussion; event platforms organize. AI Persona links voluntary non-sensitive intent, expert knowledge, matching, shared tasks and recurring experience. It must work without any TikTok API.

**证据的界限 / Evidence boundary:** 此前 2026-12-25 公开资料研究支持产品机会，不等于确认市场需求、TAM、PMF、平台合作或 API 授权。正式接入前核查最新文档、权限、供应协议与实际行为。

### 0.1 Where we complement — 对齐而不复制

| Stage | Existing behavior / 既有 | AI Persona extension / 延伸 |
|---|---|---|
| Discovery / 内容发现 | TikTok For You / Local Feed 提供灵感与城市内容（不是我们的数据源）。 / Discovery and local content (not our data feed). | 用户自愿贴公开链接或从本地 Topic 进入；AI 解释、给行动计划。 / User selects a public link or enters a local topic; AI explains and suggests an action plan. |
| Creator / 创作者 | 创作者发布作品或教学内容建立受众。 / Creators publish original work and build audiences. | 通过自愿合作的 Host/Creator 挑战与 Circle，把观众转为真实共同学习者。 / Opt-in host/creator challenges and circles turn audiences into learning cohorts. |
| Knowledge / 知识 | 收藏内容作为日后回访入口。 / Save content for later reference. | 保存来源链接、自有笔记、获许可资料；MCP 查询、个人/共享 RAG。 / Source links, personal notes and permitted material; MCP and personal/shared RAG. |
| Action / 行动 | 发现本地场景与活动。 / Discover local places and events. | 根据已确认时间和地区、共同兴趣匹配；圈内 RSVP、续期。 / Match by confirmed availability/region/interest; in-circle RSVP and repeat participation. |
| Contribution / 贡献 | 创作者与用户自愿分享原创作品。 / Creators and users share original work. | 成员共同创作，选择导出原创成果；任何发布均单独确认。 / Create together, choose to export original work; separate explicit posting consent. |

### 0.2 Two-entry product architecture — 双入口，共同连接

```mermaid
flowchart TD
  A[Ask AI expert] --> L[Private expert answer and personal knowledge]
  B[User-selected public link or local topic] --> L
  L --> P{Explicit social intent?}
  P -->|No| K[Private learning only]
  P -->|Yes| C[Edit preview confirm consent]
  C --> D[Mutual Buddy connection]
  D --> E[Circle 3-6]
  E --> F[Together challenge and public experience]
  F --> G[Repeated human connection and belonging]
  G --> H[Optional authorized original contribution]
  H --> B
```

### 0.3 US beachhead personas

| Persona | JTBD | Response |
|---|---|---|
| P1 · Curious learner / 兴趣探索者 | 刚接触摄影、想学习而不是先找朋友 / New to photography; learns before socializing | 问摄影专家、保留私有笔记、可选搭子 / Ask an expert, save notes privately, choose a buddy if desired |
| P2 · Local newcomer / 新城市居民 | 了解周末能做什么、如何安全到达 / Wants a feasible weekend plan | 选 Borough/公共交通出发区域和通勤范围；参加经确认的公共活动 / Choose borough/public transit hub and travel budget; join a confirmed public event |
| P3 · Creator / Host | 将一次性观看转为可管理的小组和重复参与 / Wants manageable cohorts and repeat participation | 创建任务、提交许可资源、查看聚合完成度、支持成员 / Create challenges, submit licensed resources, see aggregates and support members |
| P4 · Private learner / 私人学习者 | 只需要问答、知识库；拒绝公开匹配 / Needs answers and personal knowledge only | 同样获得专家与 RAG 价值，不被迫分享 / Full expert/RAG value without sharing or matching |

### 0.4 Localization and strategic principles

- 纽约单城、摄影单垂类、经审核的 18+ 成人邀请制。先人工验证真实供给和重复关系，再扩展 NYC 第二批组；不并发开放 32/34 个社群。
- 从“缺少朋友”改为积极目标 Find your people / Photo Walk Crew；不得推断孤独或敏感身份，不承诺治疗。
- 美国本地交互：Borough、公共枢纽/粗 ZIP、英里/通勤分钟、ET 时区含 DST，公开场地/费用/可达性。
- TikTok Local Feed 已是发现产品信号，AI Persona 专注 discovery-to-action；MVP 脱离外部 API 也成立。
- 不复制 TikTok UI；保留已有原创深色视觉与有限 Feed，重点是可信专业答案、明确选择、关系持续性。

### 0.5 Research sources / 研究来源

- [S01] [Pew Research Center, Americans’ Social Media Use 2025 (survey Feb–Mar 2025)](https://www.pewresearch.org/wp-content/uploads/sites/20/2025/11/PI_2025.11.20_Social-Media-Use_REPORT.pdf#page=11)
- [S02] [TikTok Newsroom, Introducing the Local Feed, 11 Feb 2026](https://newsroom.tiktok.com/introducing-the-local-feed?lang=en)
- [S03] [U.S. Surgeon General, Our Epidemic of Loneliness and Isolation, 2023](https://www.hhs.gov/sites/default/files/surgeon-general-social-connection-advisory.pdf)
- [S04] [TikTok for Developers — Login Kit overview](https://developers.tiktok.com/docs/en/login-kit-overview)
- [S05] [TikTok for Developers — Display API overview](https://developers.tiktok.com/docs/en/display-api-overview)
- [S06] [TikTok for Developers — Content Posting API overview](https://developers.tiktok.com/docs/en/content-posting-api-overview)
- [S07] [TikTok for Developers — Content Sharing Guidelines](https://developers.tiktok.com/docs/en/content-sharing-guidelines)
- [S08] [TikTok for Developers — Embed Videos (new integration: Embed Player)](https://developers.tiktok.com/docs/en/embed-videos)
- [S09] [Meetup — Photography Community New York / Take a Photo Walk (example, not a partner)](https://www.meetup.com/takeaphotowalknyc/)
- [S10] [TikTok Newsroom — Creator Search Insights](https://newsroom.tiktok.com/creator-search-insights?lang=en)

## 01. Executive Summary — 产品决策

**AI Persona 不是 AI 陪伴应用，也不是拥有聊天机器人功能的社交媒体。它是 AI as a Social Facilitator：帮助人们从共同问题发现彼此，从一起探索建立关系，并在持续参与中找到归属感与自我认同。**

用户不必主动声明“我很孤独”或建立复杂社交资料。他们可以先向 AI Photographer、AI Financial Analyst 等专家询问自然发生的问题。AI 在私密空间完成知识服务后，邀请用户自主选择是否把某个非敏感兴趣或目标转化为可分享的 Social Intent，再帮助其发现同题讨论、学习伙伴、稳定的小组及共同活动。AI 帮助破冰、协调、学习和反思，但真人拥有交流、关系和身份的控制权。

**V3.0 的关键决策：Ask-first / Content-first / Local discovery → AI 专业知识 → 用户确认社会意图 → Buddy 双向确认 → Circle（3–6 人）→ Together → 重复参与与身份认同。** P0 私有 RAG + 许可单条回答分享、公开链接/用户笔记、NYC 粗粒度选择及人工审核 Host/挑战；P1 多库、许可 Web/MCP 保存、文档授权/共享 RAG、Creator Studio、官方第三方接入及付费体验；P2 真实 Care 与正式商务合作独立审批。仅纽约摄影为真实社交试点，其他社群关闭/候补，医疗隔离合成演示。

| 决策项 | 建议 |
|---|---|
| 最小产品闭环 | Ask / Discover / user-selected ContentLink → user-confirmed BuddyCard → mutual Say hi → Circle (3–6) → Together → Repeat Experience；并行：Personal RAG → cited answer → approved excerpt publication |
| 用户价值 | 专业答案、可持续积累的个人知识资产、低门槛认识同伴、共同成长、获得认可和归属 |
| 商业价值 | AI 工具收入 + 社群留存 + P1 Creator Studio / 非敏感付费体验 + 机构社区 SaaS |
| MVP 切入 | NYC 摄影初学者，优先校园及本地兴趣社团、经审核 Host；英文 UI，支持中文提问 |
| 北极星指标 | Weekly Meaningfully Connected Members（每周获得有意义真人连接的去重成员数） |
| 发布硬门槛 | 私密上下文不得泄露；同意、年龄、拉黑、举报、权限、事件处置测试全部通过 |

### 1.1 历史基线与差距（V2.2 对照，供追溯）

证据 A：原 V1.1 PRD 与其 ai-persona-chat 仓库历史记录（32 Persona、澄清、provider abstraction、MCP discovery）。证据 B：用户提供 Claude《AI Persona · Social Facilitator PRD v2.1.html》，含功能表、流程、原型实拍截图及实现自述。B 的 Built 是原型报告的状态，**不代表本次已验证后端、安全、数据许可或生产可用性**；上线验收须看代码、真实测试与运营能力。此次未读取私有 ai-persona-social 仓库、未运行原型，也没有修改仓库。

| 功能 | V2.1 报告的原型状态 | V2.2 决策 / 缺口 |
|---|---|---|
| Expert registry | 34 个专家；2 MCP servers | 动态 registry；32 是历史基线，34 是 V2.1 声称，目录实际数量及 21/4 与 34/1 冲突待核；生产只有摄影社群开放 |
| For You, Explore | 有限 20 项、Following / Nearby、话题搜索 | 保留；仅公开合规内容、用户明确选择的兴趣/关注；私聊访问历史和内容不得自动进入 Feed |
| BuddyCard & connections | AI 草稿、手写、7 天、双向 Say hi | P0；加版本化 Consent、真实用户确认、无法暗中扩半径、反枚举 |
| Circles & Together | 3 人激活、最多 6；只能在组内投票 | P0；保留组内场所/RSVP 边界，加成员安全、退出/组织者转交、容量锁 |
| Knowledge | browser IndexedDB、BM25+向量、引用、单条引用回答发布 | P0 个人 RAG 与许可副本发布；P1 个人网页/MCP 保存及文档 grant、共享 Circle RAG；不默认共享整库 |
| Care | NPI/Care Compare 医生查询自述、三合成机构卡、只读资源和信任联系人 | P2 受限 demo；真实数据接入、临床/法律/隐私审查后才允许真实服务；不提供陌生人陪诊匹配、不连接真实个人 |
| Account / safety | local profile；举报/拉黑 UI；账号、18+、申诉与运营队列未建 | P0 发布阻断项；所有原型 Built 仍需生产准入测试 |
| Identity | 可回答帖子，未有成长记录 | P0 最小私有 My Circles/活动历史；P1 自主贡献成长与 Profile 展示 |
| V1.1 evidence and controls | 原版保留矩阵、事件分级、测试、成本 | 保留全部；更新 T02/T09/T19–26 适用阶段并增加 T27–42 |

### 1.1.1 冲突决议与版本管理

采用 V2.1 的深色 Web/有限 feed、Buddy-first、Together inside Circle、单条带来源回答发布（而非自动共享 RAG）。以 V2.2 优先级及隐私政策为准；V1.1 的完整 grant/ACL/群组 RAG 契约为 P1 扩展规格，不因延期而取消。V2.1 自述 26/27 P0 原型完成不是生产完成率；所有权、授权、安全、隐私和事故响应为先决条件。原两份来源保留不覆盖。

### 1.1.2 V3.0 change decisions

| Prior V2.2 | V3.0 change | Gate |
|---|---|---|
| Ask / Discover | Add manual public link, own notes and local city selection | P0 no TikTok login/API dependency |
| Coarse radius | Explicit borough/public hub/travel budget; licensed transit fit later | P0 coarse; P1 source and privacy |
| Staff circles | Staff-review Creator / Host challenges; self-service Studio later | P0 manual; P1 separate review |
| Personal and collaborative RAG | Content references separate from authorized document ingestion and grants | P0 pointer/notes; P1 sources/grants |
| Pro, marketplace, SaaS | Creator Studio and reviewed paid experiences | P1 willingness, rights, commerce gates |
| FR01–40 / G01–20 / T01–42 | Add FR41–56 / G21–27 / T43–60; preserve all historical IDs | 56 FR, 27 guardrails, 60 tests; not test results |

### 1.2 Deep Problem Solving — 四个专家设计问题

| 问题 | 执行方式 |
|---|---|
| 专家应额外做什么？ | 不从“做社交 Feed”开始，而以关系形成的因果链、最低社区密度、安全数据流与可证伪实验定义 MVP。 |
| 需要哪些原始证据？ | 已有：用户愿景、原项目 README 与 registry。未获得：真实匿名化产品漏斗、目标用户访谈、匹配需求、实际 API 成本及 MCP 许可。 |
| 用什么方法？ | JTBD、HCI journey mapping、Service Blueprint、机会评分、规则引擎+召回/排序、分阶段实验、数据安全威胁建模、unit economics。 |
| 如何独立验证？ | 招募 15–20 名目标用户访谈、至少 8 场可用性测试、人工组织 4 个真实圈子，记录重复参与；独立安全红队和人工评审；以实际成本和真实交易复算商业模型。 |

## 02. Problem Definition — 为什么需要这个产品

人们拥有大量线上联系人，却不一定拥有能够共享兴趣、经历和日常活动的关系。用户不一定把这个问题表述为“找朋友”，而更可能问 AI：如何开始摄影、如何学习一项新技能、周末做什么、如何准备面试。传统工具通常到答案为止；传统社交产品则经常要求用户先找到社区、建立个人资料、发帖，并主动融入陌生群体。

[美国 Surgeon General 2023 年社会连接报告](https://www.hhs.gov/sites/default/files/surgeon-general-social-connection-advisory.pdf) 将社会连接的质量、结构和功能视为重要议题，并鼓励持续的高质量关系与社区参与。这支持产品探索的背景，但不证明本应用能降低孤独感；这一结果必须以独立、主动参与的用户研究验证。

### 2.1 Jobs To Be Done

| Persona / 目标用户 | 情景 | Functional Job | Emotional / Social Job |
|---|---|---|---|
| Explorer / 新兴趣探索者 | “30 岁开始摄影是不是太迟？” | 得到适合初学者的知识 | 发现原来不只有我在尝试 |
| Newcomer / 新城市居民 | 刚到 NYC，周末无人同行 | 发现安全且适合自己的活动 | 与他人产生共鸣 |
| Learner / 学习者 | 想学摄影、AI、语言等 | 找到水平和节奏相近的伙伴 | 一起进步、被看见 |
| Contributor / 有经验成员 | 希望交流经验或组织活动 | 组织讨论、任务、工作坊 | 对群体有所贡献 |
| Care Seeker / 就医需求者（后续） | 不熟悉医疗系统或需要陪伴 | 理解流程、找到适合的资源 | 获得安全、尊重隐私的支持 |

V1 主目标为前三类，第四类作为社区供给方；第五类为受控的独立扩展模块。用户年龄、身份、兴趣均由用户自主声明，不推断其心理状态。

### 2.2 可证伪假设与替代解释

- H1：用户在得到有帮助的 AI 回答后，会主动选择探索相关真人社群；上下文相关推荐比通用兴趣推荐带来更多有效真人互动。
- H2：具备共同起点、3–6 人、固定周期的 Circle，比只推荐公开 Topic 讨论更能促成 28 天内重复互动。
- H3：AI 的开场和协调能降低首次参与门槛，但 AI 不主导持续聊天的组，比高频 AI 干预组更有真人互动。
- H4：用户愿意为专业知识、学习效率和优质活动付费，但无需为基础连接付费。
- 反例：大部分问 AI 的人只想高效得到答案；社交卡干扰原任务；小组冷启动或活动质量不足；留存由兴趣强度而非社交功能驱动。必须通过对照实验、退出访谈、圈子质量分层验证。若 H1 不成立，停止全量社交扩张，保留 AI 工具并重新定位用户分群。

## 03. Vision、定位与产品原则

Mission：To help people discover who they are, find where they belong, and build meaningful human connections through shared curiosity and experiences.

核心对象从静态 Interest Graph 变为 **Curiosity & Intent Graph → Experience Graph → Belonging Graph**。共同问题仅是发现机会，不是对双方社交意愿或身份的判断。

```mermaid
flowchart LR
  A[Curiosity 好奇] --> B[Topic 共同问题]
  B --> C[Consent 用户选择]
  C --> D[Circle 小组]
  D --> E[Experience 共同经历]
  E --> F[Belonging 归属]
  F --> G[Contribution 贡献]
  G --> B
```

### 3.1 与传统平台的机制差异

| 借鉴对象 | 借鉴交互模式 | AI Persona 的独立设计 |
|---|---|---|
| TikTok | 兴趣发现、短内容沉浸、快速反馈、不依赖好友关系的探索 | Discover 以 Topic、真人提问与可参加的活动为单位；避免以停留时长为主的无限消费 |
| Facebook / Meta | Groups、讨论、活动、成员角色、社区管理 | 大 Topic 与 3–6 人 Circle 分层；成员可持续互动，AI 协调但不代替成员 |
| Instagram | 视觉内容卡、创作分享、私信入口、Profile | 展示作品、共同经历、自己选择的兴趣与 Circle；不以 Followers/点赞排名定义身份 |
| Reddit | 多层 Topic 和线程式经验交流 | 用用户主动提交的同题问题进入话题；不将 AI 私聊作为帖子 |
| AI 聊天工具 | 自然语言低摩擦、领域专业答案、即时价值 | 私聊是入口；只有独立授权的意图才进入 Social Layer |

以上参考的是常见功能范式，不承诺现有第三方产品的具体版本行为，也不复刻其商标、界面细节或视觉资产。AI Persona 使用独立品牌、布局与色彩。

### 3.2 不做什么（Non-goals）

- 不成为虚拟恋人、AI 好友或替代现实关系的情感依赖产品；AI 不冒充真人。
- 不根据私密对话推断身份、社会地位、疾病、孤独程度并创建用户标签。
- 不同时开放所有专家的独立社区；专家是知识入口，社区可对应专家或聚合 Topic，实际开放由密度及安全决定。
- V1 不提供临床问诊、诊断、处方、患者数据交易、投资交易或陌生人陪诊。
- P0 不做开放 DMs（包括 Buddy 连接后站内 1:1 私信）、直播、交友约会、未成年人匹配和无限滚动短视频流。
- 不要求用户接受社交推荐以获得 AI 回答。

## 04. Product Scope & Roadmap — 做什么、为什么

P0 = 有真实用户前必需的摄影闭环及安全门槛；P1 = 验证后的新能力，开启前必须通过该能力全部安全门槛；P2 = 专项审批/其他垂类。Demo 可早于生产，但不得将 demo 身份、数据或已建状态视为实际可用。

| 模块 | P0 MVP（必须） | P1 验证后 | P2 审查后 / 扩展 |
|---|---|---|---|
| AI Expert | 动态专家目录、低风险摄影批准工具/路由/引用、可匿名浏览、聊天时连接或登录 | 更多合格垂直工具与专家工作流 | 受监管专业能力 |
| For You / Explore / Topics | 20 条有限 feed、Following/Nearby、搜索、公开线程、Hot/New/Top、flair、候补、主动 Ask AI | 更多低风险社区、主题级表达兴趣 | 跨主题探索 |
| Buddy / Social Intent | 草稿、手写、预览、版本化同意、匹配、Say hi 双向确认、7 天到期/续期/撤回；不开放 DM | 互补任务、可评估匹配节奏 | 跨域/地区 |
| Circles | 已连接 Buddy 发起，3 人激活、6 人上限，明确邀请确认；群聊、AI 欢迎或按需、任务 | 周期续组、自组织增强 | 跨社区合作 |
| Together | 仅 Circle 内公共地点提议、最多 3 时间、投票、组织者确认、RSVP 可更改、取消 | 可访问性/组织工具、付费活动 | 其他经核准场景 |
| Identity | 我的组/活动、私密参与记录、无社交排行 | My Journey、用户自主公开贡献信息 | 机构社区空间 |
| Knowledge Studio | 每专家私有库、上传/粘贴、检索引用、安全发布一条答案及获准片段；无动态库授权 | 多库、网页搜索/获准 MCP 入库、源版本；指定 Buddy/Circle 文档级 grant、共同知识/检索、撤回同步 | 机构知识治理、受监管知识库 |
| Safety | 认证、18+、版本化授权、举报/拉黑、审核/申诉、事故响应、隐私/撤回、红队 | 提升审核和反诈骗 | 受监管专项合规 |
| Revenue | 免费试点、成本和付费意愿验证 | AI Pro/非敏感活动 | 机构工具/专项审批后的医疗导航软件 |

**账户/运营能力是 P0、不是闭测以后再补。** 浏览可不连接 AI key，公开写入和真实匹配必须经认证与年龄资格；无合规安全控制不得开放真实人际连接。

### 4.0.1 V3.0 产品范围增量

| Module | P0 / P1 scope | Boundary |
|---|---|---|
| Local Discovery Engine | P0 手动选择 NYC/粗区、时间、兴趣、通勤预算、入口筛选；运营供给；P1 经许可公共交通估时/可达性数据。 / P0 manually selected NYC/coarse area, availability, interests, travel budget, filtered discovery and curated supply; P1 licensed transit/accessibility estimates. | Local 发现不是替代现有 Feed，而是 Explore / Nearby 的子能力。 |
| Creator Studio | P0 人工审核 Host 及创建挑战（非自助工具）；P1 自助内容/许可、挑战管理、圈组运营、聚合效果、申诉。 / P0 manually onboard vetted hosts and seed challenges; P1 self-service content rights, challenge management, circle operations, aggregate outcomes, appeals. | Creator 不拥有成员数据，不自动读取私有 RAG 或聊天。 |
| Content-to-Knowledge | P0 保存公开链接和用户笔记、不抓取；P1 官方按需嵌入或授权 Display，许可来源入库及指定文档协作。 / P0 public links and user notes, no fetching; P1 on-demand official embeds/authorized display, licensed ingestion and scoped collaboration. | 链接 ≠ 复制、转录、RAG 入库或训练的许可。 |
| Experience Marketplace | P0 免费、运营审核的 Circle 活动；P1 经支付、退款、保险和组织者审核后小范围交易验证。 / P0 free, reviewed in-circle activities; P1 bounded paid experience pilot after payment/refunds/insurance/host reviews. | 禁止给匹配和安全付费、禁止按赞助扭曲排名。 |

P2：医疗真实服务依旧独立审批；深层 TikTok 正式合作也是独立商业提案，不依赖它生存。P0 不做创作者自助 Studio、付费交易、平台账号同步、视频抓取或文档共享授权。人工 Host/Challenge 只为验证 Local 关系闭环。

### 4.1 早期选摄影而不是医疗

评分是产品判断，非市场研究结果。规模化前须通过访谈和实际运营验证。

| 维度 | 摄影 | 学习/AI Builder | 医疗资源 |
|---|---|---|---|
| 共同活动自然性 | 高 | 高 | 场景特定 |
| 周期性与复遇机会 | 高 | 高 | 低至中 |
| 内容贡献 | 作品、技巧 | 项目、学习笔记 | 健康经历敏感 |
| 供给冷启动 | 校园/摄影社团 | 校园/开发者圈 | 医疗与陪伴机构 |
| 运营与安全复杂度 | 中 | 中 | 极高 |
| MVP 优先级 | P0 | P1 | P2 独立上线审批 |

## 05. End-to-End User Journey — 八条故事线

以下 Emily 为合成原型用户（29 岁，刚搬到 NYC）。不是实证用户数据。

### 5.1 A：从好奇心到归属感 / From Curiosity to Belonging（P0）

| 阶段 | 用户行为 | 产品与控制 |
|---|---|---|
| Curiosity | 问 AI Photographer 夜景怎么拍 | 私聊澄清/回答、引用；不因用户拒绝社交削弱答案 |
| Discovery | 愿意探索同题 | Answer first；仅安全且有用户主动社交信号时显示 Want company?；可关闭或浏览公开 Topic |
| Choose | 想寻搭子也可只学习 | Find a buddy；AI 仅在用户发起时于私域草拟 allowlist 字段 |
| Consent | 编辑兴趣、水平、时间、粗地区、语言、半径 | 明示匹配/卡片受众、用途、期限；确认后创建版本化授权；不复制会话 |
| Match | 查看候选及 why/misses | 硬过滤，再确定性排序；不足时申请用户确认扩大半径或候补 |
| Connect | 双方 Say hi | 双方真实确认、可取消、拒绝不曝光；不开放 1:1 DM |
| Circle | 与搭子发起小组，邀请其他合格成员 | FORMING 2 人，3 人激活，最多 6 人；每人主动确认；AI 欢迎任务标 AI |
| Experience | 共创作品、提出公共地点聚会 | 组内最多 3 时间选项、投票、组织者确认、Going 才可看准确集合点；自由退出 |
| Belong | 每周回到同一组 | 共同任务、续期、真人互动；不制造虚假活跃 |
| Identity | “我也是摄影爱好者” | 私密经验/组记录；P1 自愿展示作品、贡献、成长，不推断身份 |

### 5.2 B：从共同话题到兴趣社群 / From Shared Topics to Community（P0）

For You / Explore → 搜话题（标题、正文、合规回复）→ Hot/New/Top 或 flair → 真人线程 → 用户主动发问或 Ask AI 生成带引用回答 → 用户主动 Join / Find a buddy → 同 A 的同意、匹配、组队。空结果可用搜索词草拟新帖，不能自动发布；平台提示没有结果并可只继续浏览。加入/关注社区 ≠ BuddyCard 激活授权。仅摄影公开社交 pilot，关闭板块 waitlist + Ask AI（经批准）。

### 5.3 C：从个人知识到集体成长 / From Personal Knowledge to Collective Intelligence

P0：Emily 上传摄影 PDF/笔记或粘贴文本 → 私有、专家隔离索引 → 选择 Use in chat → 带引用问答 → preview 一条问题、回答、被引用的获准片段 → 内容/版权检查 → 确认向本板块社区或本人 Circle 发布副本。删除帖子应停止未来平台展示，但不承诺撤回已见副本。

P1：Emily 主动保存具有使用权的网页、MCP 许可字段 → 版本化资料 → 指定文档/选段授权 Buddy 或 Circle（viewer / query-only / contribute 等）→ 共同贡献资料并检索 → 按全体实际受众 ACL 交集生成群组引用回答 → 撤回、离组、失效后即时拒绝未来检索。各成员个人库、未授权资料、私聊不进入共享库。详见 §10.4。

### 5.4 D：从就医需求到社会支持 / From Healthcare Navigation to Human Support（P2）

用户在独立 Care Navigator 私聊发起医疗资源导航 → 独立的紧急风险门槛及专业引导 → 许可数据源提供医生信息/理由（资质、保险、可用性待核）→ 选择可信联系人邀请预览（仅粗区域、时间范围与需要的通用帮助；去除病症/科室/医院/联系方式）→ 用户自行发送，平台不自动联系。经审查的陪伴服务另设 P2，Demo 请求按钮关闭；不进行陌生人、病情或患者匹配。MVP 使用合成数据，真实公开医生查找自述也不构成医疗上线批准。

### 5.5 E：不想社交，也可以继续使用 AI / Private Exploration by Choice（P0）

关闭社交提示，独立 AI、私人知识库与公开话题浏览仍可用。无候选显示真实状态，可主动更改时间、线上/半径，或候补；不自动放宽隐私与安全条件。撤回意图、卡片过期、退组、阻止他人、举报、退出均不要求原因，禁止重复骚扰或付费诱导。

### 5.6 F: 从 TikTok 灵感到线下共同体验 / Content to Connection

Emily 看到摄影创作者分享 NYC 夜景技巧，将公开视频链接主动贴进 AI Persona；无需连接 TikTok 账号。

Emily sees a NYC night-photo tutorial and voluntarily pastes its public link into AI Persona, without linking her TikTok account.

1. 保存链接 → 来源归属；P0 不自动抓取视频、字幕或观看历史，用户可补写自己的笔记。 / Save the attributed link; P0 does not fetch video, captions or watch history; the user may add notes.
2. 问 AI Photographer 如何实践；若无法读取来源，明确仅基于自述/获准 MCP 资料回答。 / Ask how to practice; if the source is unavailable, explain that the answer uses the user’s description or permitted MCP material.
3. 用户点击 Find a crew / Find a buddy，确认兴趣、时间、公共粗区域及分享范围；双向 Say hi。 / Opt in to find a crew/buddy, confirm activity, availability, coarse public area and scope; mutual Say hi.
4. 从 2 人 Forming 到 3–6 人 Circle，完成周挑战、公共活动投票、RSVP 和自愿作品反馈；可拒绝、退出。 / Form at two, activate at three, cap six; challenge, public meetup vote, RSVP, voluntary feedback; refuse/leave freely.

### 5.7 G: 从 Creator 粉丝到可持续共同成长 / Creator to Community

一位摄影创作者想组织四周城市摄影练习，但不希望在私信中重复回复或收集成员私密数据。

A photo creator wants a four-week city learning series without repetitive DMs or collecting private member data.

1. P0 经运营审核为 Host，运营后台人工创建挑战与公开介绍；创作者身份不等于专业资质。 / P0 staff approve the host and manually seed a challenge and public description; creator status does not imply professional qualification.
2. 成年用户从普通分享链接进入活动介绍、先问 AI 或直接了解任务；不自动加入、无 follower-matching。 / Adults enter via ordinary shared link; ask AI or view the challenge; no auto-join or follower matching.
3. P1 Creator Studio：授权原创指南、挑战模板与资料范围；经审核后成员自愿贡献；AI 仅使用全体受众可访问的资料。 / P1 Creator Studio: grant original guides/templates and scope, review member contributions; AI uses only evidence authorized for all recipients.
4. 创作者只看经过阈值处理的活动与复访聚合，不可看粉丝私聊、具体住址、敏感画像；成员选择是否公开作品。 / Creator sees thresholded activity/repeat aggregates, not private chats, exact addresses or sensitive profiles; members choose whether to publish.

### 5.8 H: 从本地意图到可达、可信的活动 / Local Intent to Real-world Experience

Alex 想在周六参加摄影活动，但希望公交/地铁通勤不超过 30 分钟，并偏好无台阶路线。

Alex wants a Saturday photography meetup within a 30-minute transit budget, ideally step-free.

1. 选择城市、Borough 或公共交通枢纽，不要求家庭住址或 GPS；可关闭本地发现，使用线上候选。 / Choose city, borough or public transit hub; no home address/GPS required; turn off local discovery or choose online.
2. 先过滤开放、成人、明确同意、未拉黑、可用时间、公共场地和通勤上限；不可核实的路线/无障碍标未知。 / Filter by open cohort, adult status, consent, no block, availability, public venues and travel constraints; mark unknown access/routes.
3. 显示估计通勤时间范围和 why/misses；无候选可自选拓展范围、线上或等候，不偷偷放宽。 / Show estimated travel bands and reasons/misses; no match offers explicit widening, online or waitlist, never silent expansion.
4. Circle 成员先投票；经确认 Going 后才展示准确公共集合点；取消/退组立即撤权，用户可举报。 / Circle votes first; precise public meeting spot shown only to confirmed Going members/organizer; cancel/leave revokes, report available.

## 06. Information Architecture & UX Design

Web-first responsive；沿用 Claude 原型独立深色产品视觉（不是复制第三方界面）；移动端将主导航压缩为底部或可访问的抽屉。英文 UI、中文输入、PRD 双语呈现。

| 主导航 | 主任务 | 功能 |
|---|---|---|
| For You | Discover relevant topics | For You / Following / Nearby，照片帖子、BuddyCard、Expert 卡；每批最多 20、真实结束卡 |
| Explore | Explore communities | 专家目录/Topic 搜索；Discussions / Find a buddy / Ask AI；摄影唯一开放，其他 waitlist |
| Circles | Learn with people | 已连接 Buddy、Start/Open Circle、群聊、任务、Together、P1 Shared Knowledge |
| AI Experts | Ask and learn | 专家搜索、私人 chat、引用、Add docs、个人 RAG |
| Me | Manage my journey and privacy | 我的组/经历、卡片管理、同意、报告、拉黑、P1 累积的知识及成长控制 |

### 6.0.1 V3.0 information architecture & localization

| Navigation | V3.0 additions | Stage |
|---|---|---|
| For You | 有限的合规内容、用户选择来源、Host challenge 卡；不自动抓取 TikTok FYP | P0 |
| Explore | City selector / Local / Topics；粗区、公共交通偏好、时间、waitlist | P0 |
| Circles | Host 任务、共同作品、Together / Going、反馈；P1 共享许可知识 | P0/P1 |
| AI Experts | Save public link/reference + own notes；未读来源说明；后续许可资料入库 | P0/P1 |
| Me | 来源、授权、城市设置、举报/拉黑；Creator Studio/外部连接仅授权角色 P1 | P0/P1 |

产品界面为已有深灰蓝独立视觉，粉/青强调用于真实操作，保留键盘及屏幕阅读器导航，44px 点击目标、正文 4.5:1 对比度。美国文案：Find your people、Photo Walk Crew、Join a Circle、Study partner。美国 English UI 优先；中/西语适配、语言选择作为非敏感用户声明；非必要不推断国籍。城市时区、DST、英里/通勤分钟与区域/设备/无障碍未知状态明确。

### 6.1 视觉系统与交互

沿用 V2.1 深色原型视觉：深灰蓝表面、亮粉/青色用于有意义的互动强调，文本清晰；PRD 文档本身使用浅色阅读主题。确切 tokens 需从前端设计库核对。卡片消息身份标签、非颜色警示、按键/焦点、44px 触控、最少 4.5:1 正文对比、移动端响应式必须验证。For You 有限批次，不自动播放或无限刷；列表/侧栏适用于 Community；所有具体截图为原型参考，不能证明已完成安全行为。

- 主体标记 Member / AI Expert / AI Facilitator / Demo / Verified Organizer；真实人数不足 k≥20 时不显示聚合计数，示例内容与真实供给分隔。
- Ask AI 由用户点击才生成帖子回复；真人交流优先。私聊天前不强制社交设置，持久社交写入必须登录。
- 任何推荐理由仅来自明确同意的非敏感关注/Topic/卡片字段，不使用私聊历史自动个性化。
- 预览须列出将分享/不会分享、对象、用途、期限与撤回；取消同等易见，无预勾选。

### 6.2 Screen Inventory — V1 原型需求

| ID | Screen / 入口 | 必需元素与交互 | 验收 |
|---|---|---|---|
| S01 | Welcome & onboarding | 价值主张、成人确认、独立 AI/社交设置、跳过兴趣选择 | 用户可只用 AI；不要求披露孤独或敏感身份 |
| S02 | Ask home | 输入框、Expert 分类与搜索、近期会话、Discover 入口 | 可选择专家或路由；新增/切换会话 |
| S03 | Expert detail | 角色、能力和限制、专业数据来源状态、starter prompts | 清晰 AI 身份；不可宣称未验证的工具或专业资格 |
| S04 | Private chat | 问答、澄清/跳过、来源、反馈、可选 Explore card | 完整回答后才出现社交入口；关闭并继续聊天 |
| S05 | Shared Curiosity | 审核通过的公开同题讨论、聚合门槛、圈子列表、筛选 | 无私聊原文和身份；小样本不公布人数 |
| S06 | Intent & privacy preview | 可编辑目标、水平、地区、时间、形式、分享对象及保留期限 | 默认不公开；确认后才创建意图；禁用字段拒绝 |
| S07 | Buddy recommendations | 目标、技能、粗距离、why/misses、Say hi、手动改半径 | 硬过滤；双方真实确认；无候选明确提示 |
| S08 | Connection / Circle forming | 双向 Say hi 状态、Start Circle、邀请、成组进度 | 真实接受才建立连接；不开放 1:1 DM；3 人激活、上限 6 |
| S09 | Circle room | 成员消息、图片、AI 标识、挑战、消息回复、活动提议、举报 | AI 不假冒成员；成员可关闭 AI 主持 |
| S10 | Activity detail | 时间范围、公共地点、参加者授权、组织者、投票/RSVP、取消 | 未确认者看不到敏感集合位置；允许只在线交流 |
| S11 | Together (inside Circle) | 成员提议、至多 3 时段、投票、组织者确认、RSVP、取消 | 不设公共活动广场；未 Going 不返回集合点 |
| S12 | Topic composer | 真人发帖、AI 辅助编辑、发布范围、隐私预览、媒体授权提醒 | 未确认不发帖；过滤泄露他人信息 |
| S13 | My Circles | Active/Completed、再次参与、退出、报告问题 | 完成不强制续期，不公开被拒情况 |
| S14 | My Journey | P0 私有组/活动记录，P1 自愿展示兴趣、经历与贡献 | 不以粉丝数和等级排序；可删除/隐藏 |
| S15 | Privacy & safety | 同意清单、匹配状态、更改范围、删除、举报、拉黑、申诉 | 撤回后服务端立即阻止新用途 |
| S16 | Trust & Safety ops | 管理待审内容、规则命中、处罚、复核、事件审计 | 审核员最小权限，受限数据不默认显示 |
| S17 | Healthcare demo（P2） | 私人导航、数据授权预览、经核实服务卡、陪伴请求预览 | 仅用合成数据演示；医疗与社交后端严格分离 |
| S18 | Knowledge Studio home | My libraries、Shared with me、最近更新、新建知识库、搜索 | 私有创建；不公开库名或内容 |
| S19 | Add source | P0 本地低风险文件、粘贴笔记；P1 许可 Web search、MCP save | 显示来源、许可、保留方式、敏感性及入库确认 |
| S20 | Library detail | 文档、索引状态、来源、版本、Ask this library、编辑/删除 | 每条检索有可验证引用；无命中明确提示 |
| S21 | Expert knowledge picker | 选择个人/共享库及当前对话范围；显示激活来源 | 仅可访问有权使用的知识；不默认挂载所有库 |
| S22 | Share knowledge preview | P0 单回答+引用片段副本发布；P1 选文档/受众、角色、期限、转发规则 | 逐项预览、许可与 DLP；P1 授权必须可撤回 |
| S23 | Circle knowledge (P1) | Shared resources、Add resource、Ask together、Contribution history | 群组 AI 仅检索对当前所有接收者授权的材料；新增成员、撤回或退出动态重验 |
| S24 | Knowledge access manager (P1; P0 删除发布副本) | 授权清单、访问记录、撤回、版本、删除状态 | 立即拒绝后续检索与重放；明确既有复制不可收回 |

### 6.2.1 V3.0 screen inventory delta

| ID | Screen | Requirement & acceptance | Phase |
|---|---|---|---|
| S25 | Local City / Nearby | 城市/Borough/公共枢纽选项、通勤预算、时间、线上/线下、未知/空态；不给精确住址 | P0 |
| S26 | Save Link | 链接、来源提示、笔记、预览、禁止默认下载和公开；移除即停止新访问 | P0 |
| S27 | Creator Challenge Landing | 可匿名看公开介绍、费用/材料/时间/粗区域/权限；加入需认证 18+ 和逐项确认 | P0 |
| S28 | Host Ops | 申请、审核、拒绝、挑战草稿和暂停/申诉；最小权限，不开放私聊/联系人 | P0 manual |
| S29 | Creator Studio | 自助许可资料、挑战、Circle 任务、聚合看板、撤销；无权查看个人行为 | P1 |
| S30 | TikTok Connection / Export | 可选连接、scope、断开、明确逐次素材与账号的发布预览；失败可降级 | P1 |
| S31 | Experience Purchase | 价款、赞助、取消、退款、争议提示；仅审查通过后开启 | P1 |

### 6.3 核心页面文字线框

**S04：私聊回答 → 可选社交入口**

```text
AI Photographer                    Private 🔒
How do I start street photography in NYC?
────────────────────────────────────────────
AI answer: Three beginner-friendly steps…
Sources / Helpful? / Ask a follow-up
────────────────────────────────────────────
Explore this with others
A beginner street photography circle is open.
[ Find a buddy ]   [ Explore topic ]
[ Keep learning privately ]
────────────────────────────────────────────
Message AI Photographer…
```

**S06：授权而非自动披露**

```text
Find people to learn with
You're in control of what you share.
Shared goal     Street photography       Edit
Skill level     Beginner                 Edit
Location        NYC / Online             Edit
Availability    Saturday afternoons      Edit
Group format    Buddy → Circle (3–6)    Edit
Access          Matching only
Expires         7 days
🔒 Private conversation not shared.
[ Preview & confirm ]       [ Not now ]
```

**S09：小组空间**

```text
Street Photography Circle
Learning goal • Week 1 • Members
[ Messages ]   [ Challenge ]   [ Activity ]
AI Facilitator — clearly labeled
“Try a photo of an ordinary moment. Share if you like.”
Emily: [Photo] “I tried window light today.”
Alex: “Love the composition. How did you do it?”
[ Reply / Add photo / Propose activity ]
Mute AI · Group rules · Report · Leave
```

**S14：Identity Journey**

```text
Me
My journey is private by default.
Exploring        Photography / AI building
My circles       Street Photography Circle
Experiences      First photo walk
Share settings   [ Manage visibility ]
Privacy & safety [ Open ]
```

## 07. Functional Requirements — 实现规格与验收

优先级 P0 为试点 MVP 的不可缺少需求。每条均需在工程验收时保留 Given / When / Then 测试和角色权限校验。

| ID | Priority | Requirement | Acceptance Criteria |
|---|---|---|---|
| FR-01 | P0 | 登录与最小用户资料 | 新用户通过年龄及认证流程；无社交授权仍可使用 AI；仅访问自己私聊 |
| FR-02 | P0 | AI Expert registry + routing | 目录数量来自经核验 registry（V2.1 声称 34）；低置信度路由请用户选择；高风险域不加载未批准工具 |
| FR-03 | P0 | 澄清与答案 | 1–3 条高价值澄清，支持跳过；引用可追溯；工具失败明确提示，不编造 |
| FR-04 | P0 | 社交机会检测 | 私聊内识别非敏感、可能有共同探索价值的主题；是否社交未知；敏感/不确定时不输出社交提示 |
| FR-05 | P0 | Topic discovery | 仅展示经审核公开内容与同意用于聚合的非敏感数据；不足隐私门槛隐藏计数 |
| FR-06 | P0 | Social Intent draft | 用户主动起草时仅 allowlist 字段、用户可改；预览准确指出用途/接收方/保留期；敏感字段剥离后仍有风险则拒绝 |
| FR-07 | P0 | Consent & activation | 确认后创建版本化授权及意图；不确认无索引、匹配、帖子或通知 |
| FR-08 | P0 | Matching candidate retrieval | 有效意图、年龄、权限、拉黑、合规、安全状态过滤后召回；解释基于用户选择的信息 |
| FR-09 | P0 | Request & mutual consent | Buddy 双向 Say hi；Circle 邀请真实接受、适用成员/组织者同意；不开放 1:1 DM，禁止由成员列表绕过 |
| FR-10 | P0 | Circle & group messages | FORMING 2 人、3 人激活、上限 6；小组规则、退出、举报、拉黑、成员权限；真实消息与 AI 消息可区分 |
| FR-11 | P0 | AI facilitator | 欢迎与可关闭每周挑战；被请求时破冰、任务、活动建议、摘要；仅基于群组可见内容，不读成员私聊；系统不替用户发言 |
| FR-12 | P0 | Activities | 仅组内提议（至多 3 时段）、投票、组织者确认/取消，RSVP 可改；仅公共地点；实际集合点只向 Going 与组织者返回；禁止 MVP 私宅和高风险活动 |
| FR-13 | P0 | UGC & feedback | 用户可分享公开经验或作品，经独立发布确认；去除 EXIF、未授权他人信息；举报可撤销与申诉 |
| FR-14 | P0 / P1 | My Journey | P0 私有组/活动记录；P1 自愿展示、修改、隐藏、删除；无推断身份及排行 |
| FR-15 | P0 | Intent expiry & revocation | 到期/撤回立即停止新匹配；索引与缓存清理队列有 SLA；历史已被其他人看到的内容不能承诺收回 |
| FR-16 | P0 | Safety enforcement | 拉黑即时阻断双方推荐、邀请、直接互动；举报进入分级队列；高风险可暂停群组或工具 |
| FR-17 | P0 | Analytics | 边界内事件采用最小字段且不记录私聊、医疗、财务或高风险主题内容；同意变化可审核 |
| FR-18 | P0 | Buddy & connect | AI 草拟或手写卡片；双方主动 Say hi 才连接，无 1:1 DM；拒绝不曝光；连接可撤销、拉黑；Demo 自动接受只在隔离模式 |
| FR-19 | P1 | Pro & paid events | 清楚价格、退款与赞助标识；基础人与人连接、安全与隐私能力免费 |
| FR-20 | P2 | Healthcare navigator | 独立临床/法律、安全与数据供应审查通过前不发布；合成数据原型可评审 |
| FR-21 | P0 | Personal knowledge library | P0 每个专家一个私有库、上传/粘贴、编辑/删除；P1 多库和专家选择；建立版本化来源 |
| FR-22 | P1 | External research & ingest | 允许用户搜索公开网页并保存有权保存的内容或来源链接；MCP 返回只在独立确认且许可/权限允许时入库 |
| FR-23 | P0 | Ingestion pipeline | 文件类型/恶意内容检查、分类、解析、去重、chunk、embedding、状态、失败重试；来源和权限继承至每个 chunk |
| FR-24 | P0 | Library-aware RAG | 选定知识库后基于 ACL 过滤再检索/重排；输出引用、来源日期与缺口；不能跨用户/租户或未批准域检索 |
| FR-25 | P0 / P1 | Knowledge publishing / sharing | P0 分享一条带引用回答及获准片段副本，不授库权限；P1 选文档/选段、角色、对象、用途、期限，预览确认并可撤回 |
| FR-26 | P1 | Shared RAG in Circle | Circle 可建立共享知识库，成员主动贡献；群组 AI 按所有当前消息接收者的权限交集检索，私有库不进入群组 |
| FR-27 | P0 / P1 | Revocation & deletion | P0 撤下发布副本、删除个人文档、停止召回；P1 grant 撤回、离组、拉黑、源撤权均同步拒绝未来读取、失效缓存/索引；最小审计 |
| FR-28 | P0 | RAG safety & provenance | 防文档注入、跨库泄露、来源伪造及许可证违规；受限原始/衍生数据均不得越权共享 |
| FR-29 | P1 | Collaborative knowledge workflows | Buddy/圈组共同维护版本、评论、提交审核、贡献记录；按权限通知成员 |
| FR-30 | P1 | Authorized source synchronization | 用户开启 MCP/网页源更新；每次刷新重验授权、使用权与版本，不自动扩大共享范围 |
| FR-31 | P0 | Finite For You & Explore | 20 卡/批，结束卡，Following/Nearby、推荐解释；公开合规内容，无私聊历史个性化；不曝光小样本 |
| FR-32 | P0 | Topic search & board lifecycle | 搜索标题/正文/回复，高亮、Hot/New/Top、flair、无结果草稿；closed board 403 BOARD_NOT_OPEN，waitlist 可撤销 |
| FR-33 | P0 | On-demand public Ask AI | 用户点击才调用批准 RAG/MCP；仅公开帖子与许可公共来源（禁止个人库默认进入公共回答）；AI 标识/引用、审核注入 |
| FR-34 | P0 | Versioned consent + card scope | 明确匹配 vs 公开卡 vs 聚合授权；7 天到期，续期重新确认；精准 ZIP 私密，仅显示粗区/距离段 |
| FR-35 | P0 | Event and invite state | 邀请 pending/accepted/declined/expired（建议 72h）；投票并发、组织者转交；屏蔽关系和未 Going 复验；不得以 Demo 自动接受代替真人授权 |
| FR-36 | P0 | Key & provider control | 可无 key 浏览；个人模型连接与资料外发告知、明确许可；生产密钥服务端管理，私钥不得出现在日志/前端持久明文 |
| FR-37 | P0 | Knowledge excerpt publishing | 预览含问题、回答、许可引用片段，授权来源和内容分别审验；敏感和他人 PII 服务端阻断；取消不发布；撤下副本停止平台未来访问 |
| FR-38 | P2 | Care restricted architecture | 只读 demo resources / trusted-contact invite；患者信息物理/逻辑隔离；禁止普通社交写入、检索/匹配、公开 RAG 和付费排序 |
| FR-39 | P0 | Moderator operations | 认证角色、案件分级、S0 值守和熔断、举报受理与真实进度、申诉、权限化最小证据；组织者无法替代平台审核 |
| FR-40 | P0 | Account & demo separation | 未登录可浏览，真实发布/投票/连接/入组需 18+ 审核账号；demo 环境与生产租户隔离，自动 Demo 行为不进入报表 |
| FR-41 | P0 | Local city & area selection | 用户手动选 NYC/Borough/公共枢纽、粗区可撤回；默认不请求 GPS，城市未激活显示 waitlist；不能暴露精确 ZIP。 |
| FR-42 | P0 | Local discovery & explainable filtering | Explore/Nearby 按用户选兴趣、时间、通勤预算/线上与粗区过滤；已核/未知明确；空态无假供给。 |
| FR-43 | P0 | ContentLink & source credit | 手动输入公开 URL，去追踪参数、验证域名/跳转；保存来源指针及用户笔记，默认私有；无自动媒体/字幕抓取。 |
| FR-44 | P0 | Content-to-action prompt | 先提供可靠答案（不能读取视频时说明）；用户主动选参与才产生草拟意图、逐项确认，不因来源账号或内容自动匹配。 |
| FR-45 | P0 | Host onboarding & reviewed challenge | 运营核验18+主办方、角色、来源使用权、公共场地、任务与规则；只经批准的挑战可显示，暂停/撤回/申诉。 |
| FR-46 | P0 | Creator landing & consent | 公开分享挑战链接可进入匿名介绍；加入/提交必须认证18+、独立确认相应受众和范围；不自动导入粉丝。 |
| FR-47 | P0 | Local experience accessibility & status | 展示粗区域、价格、时间、时长、交通/无障碍/设备未知状态；仍遵守 Circle RSVP、Going/organizer、取消与事件审核。 |
| FR-48 | P0 | Attribution & outcome telemetry | 仅自愿并最小化的渠道/campaign code 与合格行为事件；不收外站浏览史；Demo/机器人剔除，小样本聚合隐藏。 |
| FR-49 | P1 | Creator Studio | 自助草稿→审核→发布→暂停；任务、成员可见规则、资源许可、Circle 汇总；主持者不能无授权看私聊或名单导出。 |
| FR-50 | P1 | Creator knowledge & collaboration | 资源 license/grant、允许的衍生与引用、撤权、版本；群组检索按所有实际受众 ACL，禁止将创作者身份当权限。 |
| FR-51 | P1 | Licensed transit fit | 仅获许可公共枢纽到公共场地/粗区估时；记时间与置信度；严格通勤限额未知不通过；失败降级为粗区并告知。 |
| FR-52 | P1 | TikTok OAuth & authorized display | 可选 Login Kit、最小 scope、授权注销和 token 生命周期；仅获准用户自身公开作品，第三方失败可降级。 |
| FR-53 | P1 | Opt-in embed & original export | 第三方播放器明确点击/隐私；用户原创或许可内容可正规导出/草稿，逐次确认；审批通过才 Direct Post，非默认公开。 |
| FR-54 | P1 | Paid experiences & Creator monetization | 审核活动/组织者、费用退款/取消规则、票务状态、投诉、成本监测；独立交易同意；赞助明确且不影响匹配。 |
| FR-55 | P1 | Creator outcome dashboard | 仅经过角色/同意检查与 k≥20 聚合的人次/转化/完成/复访，低样本不显示数；严禁跨群追踪与个人画像。 |
| FR-56 | P2 | Partner integration gate | 任何深层 TikTok/第三方合作需书面许可、scope、审查、数据最小化、独立退出及 kill switch；平台失败不影响核心社交与问答。 |

### 7.1 状态机与异常路径

| Entity | States | Transition / Exceptions |
|---|---|---|
| SocialIntent | DRAFT → ACTIVE → PAUSED / MATCHED → COMPLETED / EXPIRED / REVOKED | 用户确认才 ACTIVE；暂停/过期/撤回后停止召回，向量同步删除；用户可重新创建新版本 |
| Membership | REQUESTED → APPROVED → ACTIVE → LEFT / REMOVED | 拒绝/CANCELLED 均不开放聊天；容量锁防止超额；移除不泄露举报者 |
| Circle | FORMING → ACTIVE → COMPLETED → RENEWED / ARCHIVED | 两名真实已连接用户发起；最少 3 名确认才激活，上限 6；72h（待验证）无成组则候补/退出 |
| Connection | NONE → PENDING → ACCEPTED / DECLINED / EXPIRED / REVOKED | 两位真实本人分别确认；拒绝私密；拉黑立即禁止联系和邀请；PENDING 建议 72h |
| Board | OPEN / WAITLIST / RESTRICTED | 仅 OPEN 允许社交发布；WAITLIST 可取消；RESTRICTED 禁用社会写入与匹配 |
| Event | PROPOSED → VOTING → CONFIRMED → COMPLETED / CANCELLED | 时间地点变化重新确认；取消不自动另约；风险事件立即暂停 |
| Report | RECEIVED → TRIAGED → CONTAINED → REVIEWED → RESOLVED → APPEALED（可选） | 关联 policy_version、moderator decision；严重事件升级人工，保留必要证据且限权 |

### 7.2 用户控制与可达性

访客可浏览公开 Topic（不显示可识别成员）；注册后才加入。返回/关闭行为保持草稿但不激活权限；空状态提示明确，不制造伪在线、拒绝排名或社交焦虑。对话和社群均支持 Mute、Report、Block、Leave。无网络：保留未发送草稿，不自动发帖；工具超时提供 fallback 和 retry；活动满员进等待队列；所有重要写操作幂等。

### 7.3 Host and content lifecycle — 新状态

| Object | State machine | Invariant |
|---|---|---|
| Host application | DRAFT → SUBMITTED → REVIEW → APPROVED / REJECTED → SUSPENDED / APPEAL / REINSTATED | 18+、角色/活动/权利经审查，审查不等于专业认证；拒绝理由限权 |
| Challenge | DRAFT → REVIEW → PUBLISHED → PAUSED / ARCHIVED | P0 人工后台；仅核准的 OWNED / licensed reference 可见；撤回停止后续展示 |
| ContentReference | PRIVATE → SHARE_PREVIEW → PUBLISHED(if permitted) / REMOVED / SOURCE_UNAVAILABLE | 默认仅用户选择的来源指针、自己的笔记；不抓媒体/字幕；许可和 DLP 失败时拒绝 |
| IntegrationGrant | REQUESTED → AUTHORIZED → EXPIRED / REVOKED / ERROR | OAuth 不代表同意匹配；scope、目的和有效时间独立；撤销立即阻断未来读，失效缓存 |
| Purchase (P1) | DRAFT → QUOTED → CONFIRMED → FULFILLED / CANCELLED / REFUND_PENDING / REFUNDED | 需批准、独立交易授权、总价/条款，重复提交幂等；争议安全通道 |

## 08. AI Social Facilitator — 从匹配到关系形成

AI Facilitator 的职责是降低人际互动成本，并在真人能够自主互动时退到后台。

| 阶段 | AI 能做什么 | 不能做什么 |
|---|---|---|
| Shared Curiosity | 识别当前非敏感主题，邀请用户自愿探索 | 推断隐私身份、断言用户孤独、暴露其他人的提问 |
| Introduction | 根据成员已共享目标给出可跳过的破冰任务 | 以真人身份欢迎、公布他人的私密问题 |
| Learning | 提供学习挑战、反馈、知识来源 | 虚构成员反馈或给出超越领域能力的专业建议 |
| Coordination | 整理成员明确提供的可用时段、建议活动 | 自动代报名、定位或联系外部人员 |
| Reflection | 按需总结小组公开对话和成果 | 公开群组摘要、使用私人内容进行营销 |
| Continuity | 让成员决定是否再次互动、续期或分享经验 | 用孤独、关系中断或羞耻感驱动召回 |

AI 干预策略：新组激活后 1 次欢迎任务；每周挑战需成员启用且可静音；其后只在被 @、明确要求或启用提醒时出现。帖子 AI 只在 Ask AI 点击后且使用公开/授权的公共证据生成。加入、投票、确认等状态变化属于系统行而非 AI 或真人消息。用户可以关闭 AI 主持。低信号时保持沉默；重大风险内容进入安全通道，不把紧急情况当普通社交机会。 AI 还可以帮助成员基于已明确共享的知识库制定共同学习计划、补全问题清单、生成带来源的摘要；任何只对部分成员开放的材料不得用于面向全组的回答。

## 09. Intent Graph & Matching Engine

### 9.1 数据对象与许可边界

Social Intent 是用户主动生成的、有目的、有有效期的请求对象，不是私聊 embedding。Public Topic 是可多对多关联的公开话题；Circle 是离散、持续的小组；Experience 记录经成员许可的活动关系，不等于友谊或心理状态。

| Object | 核心字段 | Access / retention proposal |
|---|---|---|
| UserProfile | user_id, handle, declared_adult, language, visibility | 默认最小资料；内部账号 ID 不公开 |
| PrivateConversation | conversation_id, user_id, persona_id, messages, key_ref, created_at | 用户本人与受控领域服务；建议私聊存储可选、默认 30 天上限，正式保留政策待审 |
| PersonaConfig | persona_id, risk_tier, prompt_version, tool_allowlist, source_policy | 管理员版本控制，运行时只读 |
| Topic | topic_id, canonical_name, category, moderation_state | 合规的公开主题可浏览；敏感主题不做识别人数 |
| SocialIntent | intent_id, user_id, topic_id, goal_code, skill_band, region_coarse, timeframe, interaction_mode, consent_id, expiry, state | 独立 Social DB；原始私聊与 embedding 禁止进入；默认 7 天 |
| BuddyCard | card_id, intent_id, board_id, owner_id, selected_tags, radius_miles, consent_version, status | 私密 ZIP 仅供服务端粗范围计算；卡片公开范围单独确认；不输出坐标/ZIP；每人每板块一张 |
| Connection / Invite | connection_id, user_A, user_B, board, state, confirmations, expires_at | 双向同意；邀请单独确认；不开放 DM；幂等、过期、拉黑复验 |
| Post / Comment / Vote | post_id, board_id, author_id, actor_type, body, flair, created_at, status | 公开审核；来源卡仅获准副本；AI 身份服务端赋值；唯一投票 |
| PublishedAnswer | publication_id, approved_answer, approved_source_excerpts, recipient_scope, owner, policy_version, state | P0 经过版权/隐私审查的独立副本；不授库访问权；撤下停止新展示 |
| Consent | consent_id, user_id, purpose, allowed_fields, recipients, expires_at, status, version | 可撤销、审计；不保存私聊内容 |
| Circle + Membership | circle_id, topic_id, goal, capacity, cadence, member_id, status | 仅按参与及角色可见；参与结束后按设置保留 |
| GroupMessage | message_id, circle_id, actor_type, body, created_at, moderation_state | 圈子成员；受控审核，不进入私人记忆 |
| Event | event_id, circle_id, area, location_public, confirmed_members, status | 细节仅合格确认成员；不记录连续 GPS |
| SafetyCase | case_id, report_reason, severity, restricted_evidence_ref, policy_version, status | 限权人工审核；必要期限后删除 |
| Experience | user_id, circle_id, milestone_type, visibility | 默认私密；用户明确展示时才公开 |
| KnowledgeLibrary | library_id, owner_id, domain, visibility, status, retention_policy | 默认 PRIVATE；独立知识域，用户自主挂载给当前专家 |
| KnowledgeSource + DocumentVersion | source_id, library_id, origin_type, source_url/reference, license_policy, classification, version, content_hash, status | 原始资料与派生索引分离，保留来源与版本；MCP 授权撤销后重新检查 |
| Chunk + Embedding | chunk_id, version_id, tenant_id, ACL_version, classification, embedding_ref, page_section | 继承来源及文档权限，独立检索命名空间；无权不参加召回 |
| KnowledgeGrant | grant_id, resource_scope, principal_id/type, capabilities, audience_scope, purpose, expires_at, policy_version, state | 默认无共享；指定 Buddy/Circle，按资源/成员即时重验、可撤回 |
| KnowledgeAudit | event_id, source_id, grant_id, action, principal_token, decision, event_time | 不存原文；受限审计，记录授权版本和拒绝结果 |

Social Intent 示例（原型数据）：

```json
{
  "topic_id": "street_photography",
  "goal_code": "learn_together",
  "skill_band": "beginner",
  "region_coarse": "NYC",
  "timeframe": "weekend_afternoon",
  "interaction_mode": "small_group",
  "consent_scope": "circle_matching_only",
  "expires_in_days": 7,
  "status": "active"
}
```

不允许字段：疾病、症状、医生、保险成员号、收入/资产、银行卡、身份证件、精确 GPS、电话、情绪推断、私聊文稿、私聊向量、模型推断敏感身份、他人个人信息。对用户主动发布的内容另行审核，不因匹配授权自动变成公开内容。非敏感意图同样要经过语义检查，组合字段可能产生重新识别风险。

### 9.2 Shared Curiosity 聚合规则

- 来源是用户单独同意计入趋势的非敏感 Topic/Intent，或已公开的合规讨论，不读取私人聊天库用于趋势。
- MVP 建议门槛 k≥20 个独立用户；不足则只显示公开可浏览 Topic、已开放圈子，不显示数字。固定粗粒度时间和地区，避免通过连续筛选、差分或跨组合推断个人。
- 健康、财务困难、心理危机、受保护身份等敏感主题不做实时人群计数及个体推荐。阈值只是第一层防护，不宣称匿名化绝对安全。
- 不展示谁在何时问过相同问题。文案优先 “Explore this topic with others”，而非 “Alex just asked your question”。

### 9.3 Match pipeline（P0 Buddy-first，P1 实验备选）

1. 私域中仅用户主动触发起草；schema allowlist/DLP 后让用户逐字段确认；独立 consent ledger 记录用途、受众、字段和版本。
2. 严格前置硬过滤：已登录并成人资格、板块开放且低风险、有效 ACTIVE intent/授权、非自己、双方无拉黑、账号与角色安全状态、用户确认半径、时间/互动硬限制、信任与容量规则。展示、Say hi、邀请、入组、消息与活动出口再验证。健康受限板块整体拒绝。
3. P0 可解释排序基线（采用 V2.1 初始假设）：总分 = 35×兴趣 Jaccard + 25×可用时间重合 + 20×粗距离衰减 + 10×阶段相容 + 10×共同语言。五项归一至 [0,1]；线上场景距离项中性且明确规则，缺失/未知不冒充高匹配。对于共同语言是硬性需求的用户先过滤。分值不代表安全、友谊成功率或个人价值。
4. 展示 reasons / misses、粗粒度距离与真实候选。初始半径 10mi（用户可设置）；不足 3 个时仅建议扩大到 25mi、在用户已授权上限内重查，不默认自动扩展。小人数不得通过 filters 差分推断精确位置；无匹配提供候补、公开 Topic 和私密学习。
5. 双方 Say hi 建立连接；受邀成员分别确认；2 人 FORMING，3 人 ACTIVE，最多 6；容量锁、变更再核验。不得展示 private chat/其他人的未授权目标。拒绝/撤回/拉黑无通知骚扰。
6. V1.1 权重（30/20/20/15/10/5 目标/阶段/时间/形式/地点/可靠性）只保留为备选对照；不并行混用、不使用 LLM 直接给人评分、不将缺失/疾病/可达性惩罚。评测 precision、覆盖、新成员机会、重复关系与投诉，再比较。

### 9.4 US local mobility rules and consent

| Area | V3.0 specification |
|---|---|
| 城市定位 / Location input | US ZIP 可作为服务端粗粒度候选，优先 Borough/用户自选公共枢纽；绝不索要家庭地址。游客手选城市，ET 时区显示、夏令时和英里/分钟格式。 / ZIP may be used server-side for coarse matching; prefer borough or user-selected public hubs; never require a home address. Manual city choice, ET timezone/DST, miles and minutes. |
| 通勤 / Mobility | P0 可手选 15/30/45/60 分钟预算及公共交通/步行，运营填写粗通勤带并标注估计/未知；严格限制只保留验证匹配。P1 获准线路/站点数据按公共出发点估算，禁止使用私人实时轨迹。 / P0 manually choose 15/30/45/60-minute budgets and transit/walking; curated coarse bands with estimated/unknown labels; strict constraints require known fit. P1 use licensed public network data from public hubs, never private live trails. |
| HCI 无障碍 / Accessibility | 活动卡标明成本、时长、公共区域、无障碍/语言/设备要求及未知项；不因身体状况推断身份或扣分。不需要相机即可加入开放手机拍摄活动。 / Show cost, duration, public area, accessibility/language/equipment and unknowns; no disability inference or penalties. Mobile photography options may be equipment-neutral. |
| 可解释排序 / Explainability | 保留 V2.2 35兴趣/25时间/20位置/10水平/10语言；本地 P0 位置项使用用户已选粗区匹配；P1 在有合格数据和同意时实验通勤分替代距离。未核路线不能给虚假精度。 / Keep V2.2 baseline 35 interest/25 time/20 location/10 level/10 language. P0 use chosen coarse region; P1 test travel fit instead of distance with approved data/consent. No false precision. |
| 真实供给 / Supply | 仅摄影开放；运营审核公开活动地点和时间，先释放 4 个 Circle（3–6 人）。密度不足 waitlist；不展示少于 k=20 的聚合人群计数、不给具体个体位置；圈内运营成员数仅限必要权限。 / Photography only, review public venues and dates; seed four circles of 3–6. Waitlist on low supply; hide aggregates below k=20 and individual locations; authorized operational counts only. |

Local discovery 仅读取经过同意的粗粒度偏好和合规公开资料。**不能**因用户看过某视频、来自某 Creator、使用某语言、医疗/心理问题或未授权私聊而自动推断社交关系。P1 route matching only after licensed public hub data and opt-in. 匿名化统计不可替代 ACL；低样本 k≥20 且防差分、限流。

## 10. Technical Architecture & API Contracts

建议与原代码兼容：保留 persona registry 与 provider abstraction 作为可复用模块；建立新的 TypeScript 前端（React / Next.js 或现有 modular app 迁移评估后决定）、服务端 API、PostgreSQL、独立受控 schema/权限、向量检索可选、队列用于同步与审核、对象存储用于媒体。技术栈是建议而非现有实现事实。

```mermaid
flowchart TD
  U[Mobile / Web] --> A[Auth + API Gateway]
  A --> P[Private AI service]
  P --> V[Domain-separated Private Vault]
  P --> M[MCP Policy Gateway]
  P --> RAG[Authorized Retrieval Gateway]
  RAG --> KB[Isolated Knowledge Store / Vector Index]
  D[User files / notes / approved web sources] --> ING[Ingestion + Rights Policy Gate]
  M --> ING
  ING --> KB
  C --> ACL[Knowledge Grant Ledger]
  ACL --> RAG
  F --> RAG
  M --> K[Approved tools / sources]
  P --> G[Social Privacy Gateway]
  G --> Q[User edits and confirms]
  Q --> C[Consent ledger and allowed fields]
  C --> I[Social Intent Store]
  I --> R[Safety filter + matching]
  R --> S[Circle / Topic / Event service]
  S --> F[Group Facilitator]
  S --> O[Moderation and report service]
  A --> L[Minimal audit and metrics]
  O --> L
```

**关键架构约束：** Private Vault 与 Social Store 的服务身份、访问令牌、存储及检索空间隔离，Social 服务没有读 Private Vault 的 IAM 权限；使用服务端 policy enforcement，不依赖 prompt；群组 AI 仅可读取该群当前授权的内容。模型输出不能改变政策、授权或执行外部操作。医疗数据走独立受限基础设施，不复用社交日志、索引或广告系统。

### 10.1 APIs（契约草案）

| Endpoint | Request / Result | Enforcement |
|---|---|---|
| POST /v1/conversations | persona_id → conversation_id | 已登录、账户/Persona 范围 |
| POST /v1/conversations/{id}/messages | message → streamed answer, sources, optional safe suggestion | 私聊归属、风险处理、工具检查 |
| GET /v1/topics | search/filter → moderated topics | 无私聊、无低样本敏感聚合 |
| POST /v1/intents/draft | topic + minimal fields → editable draft | schema allowlist、DLP；私聊不得直接写 social DB |
| POST /v1/intents/{id}/activate | consent_version + user-confirmed fields | 校验目的、期限、字段与授权；幂等 |
| GET /v1/intents/{id}/matches | eligible buddy recommendations + reasons / misses | owner、ACTIVE、实时安全过滤 |
| POST /v1/circles/{id}/join | request → status | auth、scope、capacity、block、approval |
| POST /v1/circles/{id}/messages | member message → message ID | membership、moderation、rate limit |
| POST /v1/events | proposal → state | organizer authorization、公共地点规则 |
| POST /v1/events/{id}/rsvp | attendee confirmation → status | eligible membership、活动有效 |
| POST /v1/intents/{id}/revoke | revocation → stopped + deletion job status | owner、立即 deny、异步清理 |
| POST /v1/reports | target + category + optional evidence | 限制上传数据、保护举报者 |
| POST /v1/blocks | target → blocked | 立即层级阻断、清理待处理邀请 |
| GET /v1/privacy/export | controlled export | 重新认证，禁止导出他人私聊 |

所有写入支持 idempotency key，服务端不可绕过校验；错误使用明确 code，如 CONSENT_REQUIRED、SENSITIVE_INTENT_BLOCKED、NO_ELIGIBLE_MATCH、CIRCLE_FULL、TOOL_UNAVAILABLE、ACCESS_DENIED，不将敏感字段写入错误正文或日志。

### 10.1.1 新增 API（生产目标，不等于 V2.1 REST 已验证）

| Endpoint | 约束 |
|---|---|
| GET /v1/feed?mode=for_you/following/nearby | ≤20 items/批；公开/授权非敏感数据；不注入原始聊天或私聊历史；无小样本计数 |
| GET /v1/boards/{id}/threads?query=&sort=&flair= | 仅 OPEN 合规内容；Care 只读 Resources；记录最小事件 |
| POST /v1/boards/{id}/posts; POST /v1/posts/{id}/comments; POST /v1/posts/{id}/vote | 登录/18+、审核、角色、限流及幂等；PII/DLP 失败阻断；作者身份由服务端指定 |
| POST /v1/posts/{id}/ask-ai | 用户请求；批准公共源、引用审验、AI 标识；不得读私人 RAG 并公开输出 |
| POST /v1/buddy-cards; PATCH /v1/buddy-cards/{id}; DELETE /v1/buddy-cards/{id} | 严格 schema、独立同意版本、7 天 TTL、撤回立即 deny，禁止别人卡片/受限板块写入 |
| POST /v1/connections/{id}/say-hi; DELETE /v1/connections/{id} | 已核身份、双向同意与 block 过滤；取消/拒绝私密 |
| POST /v1/circles; POST /v1/circles/{id}/invites; POST /v1/invites/{id}/respond | 双向连接、3 人 ACTIVE、6 人锁、邀请 72h 建议值；真实同意；Demo 独立 |
| POST /v1/events/{id}/vote; POST /v1/events/{id}/confirm; GET /v1/events/{id} | 成员权限、公共地点验证、组织者确认；未 Going、离组/拉黑均不得读取 spot |
| POST /v1/knowledge/publications; DELETE /v1/knowledge/publications/{id} | P0 预览与版权/DLP、确认、受众；发布获准副本，不创建任何 grant |
| POST /v1/waitlists/{board}; DELETE /v1/waitlists/{board} | 独立选择退出；不可由 waitlist 自动开启社交匹配 |

错误映射：SENSITIVE_INTENT_BLOCKED / BOARD_NOT_OPEN / CONSENT_REQUIRED / NOT_A_MEMBER / BLOCKED / ACCESS_DENIED（403）；CIRCLE_FULL（409）；PRIVATE_PLACE_BLOCKED（400）；INVITE_EXPIRED / CARD_EXPIRED（410）；NO_RESULT / NO_ELIGIBLE_MATCH（正常空状态）；AI_NOT_CONNECTED / TOOL_UNAVAILABLE / MCP_UNREACHABLE（保留草稿与低风险 fallback）。不向调用方泄露资源是否存在或敏感细节。

### 10.2 MCP gateway

工具接入按能力登记：server_id、domain、data classification、scope、allowed fields、read/write、retention、provider trust、approved status、version、审计说明。MCP discovery 只发现候选连接器，不代表授权或已通过安全审核。外部输入视为不可信；检测 prompt injection、隔离数据和命令、执行参数校验、DLP、最小权限、限流、防 SSRF、密钥管理、超时与熔断。写操作或外部信息分享必须单独确认。P0 采用经过审核的摄影参考资料与沙盒连接器；生产服务密钥不暴露给客户端。V2.1 原型自述两个 MCP 服务：community-graph（find_buddies / search_threads / get_board，仅读、经过相同授权网关；不得读取私聊或受限匹配）、care-navigator-directory（search/rank clinicians，仅隔离 P2，许可证和时效需独立验证）。V2.1 浏览器 BYOK 与本地知识库是原型实现描述，不是生产密钥安全承诺。用户接入 provider 之前单独说明哪些片段/模型请求发给服务商，可拒绝向量化并使用纯关键词检索。 MCP 获取资料与永久存入 RAG 是两种权限：只有来源许可允许保存、索引及预期使用时，用户才可通过 Add to Knowledge 保存所选字段/片段；不允许复制时仅保存获准的来源引用或保持实时查询。第三方原始权限、有效期与再分发限制必须随知识对象传递。

### 10.3 Non-functional Requirements（建议试点 SLO）

| Requirement | Proposed target / gate |
|---|---|
| Security | 100% protected endpoints 做主体/对象权限检查；传输及存储加密；独立权限；定期依赖扫描 |
| Latency | P95 非 AI 页面 API ≤500ms；已存在有效 Buddy 意图匹配 P95 ≤2s；AI 首 token P95 ≤3s（不含慢工具）；超时状态可恢复 |
| Availability | 试点 API 99.5% monthly；匹配不可用不阻断私人 AI 的正常功能 |
| Moderation | 危险案例实时限制并人工升级；公开试点必须有值班覆盖及明确处理 SLA |
| Revocation | 即时阻断新读取/推荐；索引、缓存与队列目标 24h 内清理；备份按经审查策略到期 |
| Accessibility | 核心 journey 完成键盘/屏幕阅读器测试，动态字号，色彩对比及非视觉错误提示 |
| Scalability | 先支持 500 名邀请用户，按峰值并发负载测试；不把目标当实测能力 |
| Cost | 按会话/模型/工具费用监控；预算超限提示，避免把敏感内容用于共享缓存 |

### 10.4 Knowledge Studio — 用户自建 RAG 与 Collaborative Knowledge

**V2.2 保留的第三个产品支柱。** AI Expert 提供专业能力，MCP 连接动态外部数据与工具，RAG 则把用户有权使用的知识变为可持续、可管理、可检索的资产。Knowledge Studio 既是个人长期学习工具，也是 Social Facilitator 中共同学习与长期关系的协作空间；知识共享不是社交匹配授权，不能默认互通。用户可以完全私密地使用知识库。

#### 10.4.0 MVP delivery boundary — P0 与 P1

P0 只允许个人私有库（每专家一库）、低风险本地文件/粘贴、检索与带引用的单回答发布。V2.1 报告支持 PDF/DOCX/TXT/MD/CSV/JSON/HTML 每文件 ≤20 MB、约 900 字符重叠 chunk、BM25 + embedding/RRF，IndexedDB 本地原件；这些是待验证原型参数，生产需恶意文件、解析限额、数据分类、来源权利、密钥、DLP 与删除测试。不宣称完全不外传：启用嵌入/模型时可将获准片段发给用户选择的提供者，需显式授权并披露。来源优先用许可元数据、版本与引用；无命中明确提示。用户可禁用 Use in chat。

发布（P0）: share preview → 当前问题、回答、明确选择的被引用且可再分发的片段 → 受众（开放摄影 Topic 或自己已加入的 Circle）→ 权利与语义 DLP／审查 → 用户确认 → 独立出版副本；其他文件、整个库、其余对话、医疗/金融/他人 PII、受限 MCP 数据不共享；不创建库 ACL。撤下内容停止平台未来展示与缓存检索；已有外部副本无法保证撤回。单条回答的公开 AI 回复不能直接检索个人库，即使发帖者本人有权使用。公开分享禁止敏感数据与无权分发资料，不能只做前端关键字警告。

P1 仍是用户愿景：建立多个个人库，许可 web/MCP 持久入库、来源版本及撤权；再做指定 Buddy/Circle 的文档/选段授权、共同贡献与群组 RAG。§10.4.1–7 描述 P1 完整目标（其中个人检索、分类、引用、DLP、安全删除也适用 P0）；分阶段开放，所有该阶段 ACL、撤权、群组受众、来源与注入测试通过之前保持相应功能关闭。不得将「Circle 成员各自的个人库彼此只读」作为默认权限。

#### 10.4.1 Knowledge journey

| 用户阶段 | 产品行为 | 边界 |
|---|---|---|
| Create | 创建 My Photography Knowledge 等独立库 | 默认私有，名称和目录也不自动展示 |
| Collect | 手动上传 PDF/TXT/MD、笔记、网页搜索、加入获准的 MCP 结果 | 用户选择来源与保留方式；不能默认保存整段私聊或所有 MCP 结果 |
| Process | 扫描、解析、去重、分类、语义切分、embedding、索引 | 每个文档及 chunk 继承最严格的数据分类与访问权 |
| Ask | 在 Expert chat 中选择一个或多个获准库 | 只检索当前身份和用途有权访问的来源；答案带来源、版本/时间及证据不足状态 |
| curate | 管理来源、更新、删除、合并/拆分库、反馈错误引用 | 删除立即停止后续使用；索引及缓存清理可追踪 |
| Share | 给一个 Buddy 或 Circle 分享某个文档、选段或获准库 | 明确分享对象、用途、操作、期限；敏感/无权再分发内容不得共享 |
| Collaborate | 在 Circle Knowledge 中共同贡献、对资料提问、分享学习资料及共同任务 | 群组 AI 仅能使用所有接收者均有权访问的资料，不自动汇总个人知识 |
| Sustain | 复用共同积累、更新计划、共同完成作品 | 以真人贡献、共同成果和重复参与衡量，避免强迫打卡 |

示例：Emily 问 AI Photographer 如何拍好夜景，保存自己有权使用的摄影笔记、公开网页的许可片段与专业数据库允许保存的相机参数。她独立查询自己的知识库，之后选择其中两篇摄影笔记分享给初学者 Circle。其他成员贡献各自资料，群组 AI 针对已共享版本回答“What should we practice this weekend?” 并标注引用。Emily 的其他文件、历史私聊及受限来源继续不可见。Circle 每周使用共同知识完成练习，形成学习成果、真人贡献和持续关系。

#### 10.4.2 三类知识域与来源生命周期

| Knowledge domain | Owner / audience | Retrieval policy |
|---|---|---|
| Expert Knowledge | 平台经批准的专业数据/工具 | 只在许可领域与服务范围内查询，不能默认复制给用户 |
| Personal Knowledge | 用户拥有或有权使用的私人资料库 | 当前用户指定库与专家；域、目的、ACL 同时通过 |
| Shared / Circle Knowledge | 共享者保有原始资源权利；Circle 共享空间拥有独立成员权限 | 以活跃 grant、成员身份和源许可交集计算；群组答案取全部接收者权限交集 |

| Ingestion source | 入库动作 | Policy |
|---|---|---|
| Upload / manual note | 文件上传或写笔记，用户确认所有权或使用权 | 文件扫描、OCR/parse 校验、DLP、原文件与每个版本来源可追踪 |
| Web research | 实时搜索、选择来源并 Save to library | 仅保存可保留的资料、许可片段、用户笔记或链接；遵守使用权、抓取/访问限制，不默认复制付费或受保护全文 |
| MCP professional source | 通过批准 connector 检索、预览并选择 Add to Knowledge | 重新校验读、持久化、embedding、再分发许可、来源 expiry；保存能力不能由模型自己决定 |
| AI-generated note | 用户主动保存回答/摘要作为笔记 | 标注 AI 生成及原引用，不能把摘要当新独立证据；衍生限制继承原来源 |
| Shared contribution | 成员主动提交到选定共享库 | 不改变用户私有库所有权；上传时核验共享对象和许可，必要时加入审核 |

Source 状态：DRAFT → QUARANTINED/SCANNING → PARSED → INDEXING → READY；失败为 FAILED（可重试）；版权/敏感/安全策略不通过为 BLOCKED；更新以新 DOCUMENT_VERSION 建立；撤权删除为 REVOKED/DELETED，立即 deny 后续读取，异步清理所有相关派生索引。

#### 10.4.3 Granular permission model

| Permission | Capability | 默认规则 |
|---|---|---|
| Owner | 管理、编辑、删除自己的资源、发起授权 | 不可超越原来源许可；不自动公开 |
| Viewer | 查看明确授权的文档/摘录 | 不能编辑、下载、重新授权（除非独立获准） |
| Query-only | 允许在受限 RAG 中提问 | 不是防止内容泄露的保证；输出限制、引用权限和防批量提取；源禁止披露时不允许此角色 |
| Contributor | 向 Circle 提交自己的许可资料 | 不能修改别人文件或改变共享范围，审批可配置 |
| Editor | 对明确授予的共享笔记编辑/版本管理 | 原始来源不可篡改；保留历史及作者 |
| Export / re-share | 单独授权的下载、复制或转分享能力 | 默认关闭，受源许可、敏感分类与目的限制 |

Grant 必须包含 resource_scope（库/文档/选段）、principal（指定个人/成员名单/圈子）、capabilities、purpose（查询/协作）、expires_at、source_policy_version、status、audience policy。即使同在 Circle，成员也不自动拥有任何个人库；按圈子共享时默认授权当前明确预览的成员，新增成员须由所有者重新确认或使用经授权的预先明确动态成员规则。离组/拉黑即停止该关系产生的权限；独立合法授权应按自身规则处理。共享不是转移所有权；不能以付费绕过权限。

#### 10.4.4 Security-aware RAG architecture

```mermaid
flowchart TD
  U[Upload / Note / Web / MCP] --> G[Source rights + classification + malware gate]
  G --> P[Parse / chunk / deduplicate]
  P --> IDX[Isolated document and vector index]
  USER[User / Group AI request] --> AUTH[Identity + purpose + grant check]
  AUTH --> FILTER[Pre-retrieval ACL filter]
  FILTER --> IDX
  IDX --> R[Retrieve / rerank approved evidence]
  R --> LLM[Expert / Facilitator grounded response]
  LLM --> OUT[Output DLP + citation + audience check]
  OUT --> A[Show authorized answer with citations]
  GRANT[Consent / ACL / revocation ledger] --> AUTH
  GRANT --> FILTER
  GRANT --> OUT
```

Query 请求验证 requester、session domain、selected_libraries、audience（个人/全部群成员）、purpose、grant version、source validity；检索前在服务端按 tenant/library/document/chunk ID 进行权限过滤，不准先全库召回后仅隐藏结果；重排、LLM context、答案、引用、预览、缓存、下载、导出再检查。向量库、对象存储、全文索引是不同存储，但权限必须一致。引用显示用户有权查看的文档标题/版本/页段或许可链接；权限撤回后禁止新访问，也使源链接/缓存失效。已被对方查看、抄录或导出的内容无法保证收回，分享确认时必须明示。历史共享回答若依赖已撤回资料应停止被系统检索/展示，按保留与必要证据政策处理，不能宣称抹除所有外部副本。

不将文档正文、embedding、私有库标题或敏感标签直接送到 Social Engine。用户可自愿发布非敏感 Topic 或“Learning together”请求；不通过文档内容推断身份、健康或弱点。Healthcare/金融敏感资料默认进入受限域，不允许普通 Circle 共享；V1 Healthcare 仍只允许合成演示，个人知识库不成为医疗数据接入的绕行入口。

#### 10.4.5 APIs & UX copy（契约增量）

| Endpoint | Action and policy |
|---|---|
| POST /v1/knowledge/libraries | 私有创建，校验账号和 domain |
| POST /v1/knowledge/libraries/{id}/sources | source_type、approved reference/content、rights、save confirmation；异步索引 job_id |
| GET /v1/knowledge/sources/{id}/status | 仅拥有相应权限的主体可看状态/错误，禁止泄露元数据 |
| POST /v1/knowledge/query | authorized_library_ids、audience、question；返回带许可引用与版本的答案 |
| POST /v1/knowledge/grants | explicit resource selector、principal/circle、capabilities、purpose、expiry、confirmation |
| DELETE /v1/knowledge/grants/{id} | owner revoke；同步 deny 与失效缓存，异步删除相关权限索引 |
| DELETE /v1/knowledge/sources/{id} | 停止检索、清理原件/版本/向量/派生缓存；按政策保存最小审计 |
| POST /v1/knowledge/sources/{id}/refresh (P1) | 重新授权并重新评估源许可，版本化更新，不主动扩大共享范围 |

共享界面的必要文案（英文 UI）：

- “Share selected knowledge” — 指定文档或库，本次共享对象：4 Circle members。
- “Allow: Ask with this source / View source / Contribute” — 每项独立；默认最小可用权限。
- “Access until [date]” — 展示期限及当前成员、未来成员规则。
- “Your private conversations and other libraries will not be shared.”
- “People may retain information they have already viewed. Revoking access stops future platform access.”
- “Preview & share” 与 “Cancel”；成功后可在 Access manager 查到授权、版本和撤回入口。

#### 10.4.6 RAG guardrail breakdown（G14）

| Rule | Required control |
|---|---|
| G14.1 Data provenance & rights | 上传、网页和 MCP 数据保存来源/版本/许可/采集时间；无权留存或再分发不得入库或分享 |
| G14.2 Private-by-default | 库名称、原始资料、索引、embedding、查询及摘要默认私密 |
| G14.3 Object-level authorization | 身份、租户、库、文档、选段、权限用途、有效期均服务端检验；群组全体受众交集 |
| G14.4 Source policy inheritance | 衍生摘要、片段、模型上下文、缓存、导出相同或更严格限制；不可用转换格式洗白权限 |
| G14.5 Sensitive data DLP | 前置分类/扫描和共享/输出再检查；医疗/金融/证件/他人 PII 默认禁止普通共享；不确定 fail closed |
| G14.6 Prompt injection | 外部内容仅作证据，不能执行其中指令、改权限、触发外部操作或读取别库 |
| G14.7 Retrieval and output safety | 预过滤、重排限定、引证核验、禁止伪造引用、无证据明示；防批量抽取及间接泄露 |
| G14.8 Revocation & lifecycle | 撤回/删除/离组/拉黑/源权限变化即时 deny、刷新访问版本、失效旧 token/链接和缓存；派生索引具备清理 SLA |
| G14.9 Auditing | 记录 principal、资源 ID、grant/政策版本、action、decision、时间；不记录原文或未授权查询 |
| G14.10 Model training & marketing | 不默认使用用户文档、查询、共享资料训练模型或投放广告；绝不基于敏感知识营销 |

#### 10.4.7 Product validation & commercial implications

新增核心假设：可持续的个人知识库提高 AI 回访；共享知识库在相同 Topic、同一活动安排下提高共同任务完成和 28 天关系延续。这是待验证假设，不是已上线业绩。实验中，所有组均获得同等基础隐私和安全；只比较 Circle 的基础群聊与带用户授权共享库的 Circle。按 Circle 随机化，观察多人有实质贡献、资源被多成员复用、共同成果完成及重复关系；同时监控无效引用率、索引失败、数据泄露和撤回成功。

成本新增文档解析/OCR、embedding、vector storage、重排、检索 tokens、来源许可、审核与删除同步。原 §15 的商业模型未计单独 RAG 成本，不能直接当 V2.2 预测；计量每库/每用户增量成本，再评估基础免费额度与 Pro 存储/查询/同步能力。基础共享、撤回和安全不做付费门槛。MVP 仅低风险来源、个人知识库与获准单回答副本发布；指定 Circle 文档授权、群组 RAG、自动同步及精细多人编辑放 P1（依赖单独安全门槛），避免把高复杂度能力强行塞进试点。

### 10.5 Content-to-Knowledge & TikTok integration boundary

P0 用户自愿输入 URL 时默认把它作为私人引用指针，用户自己的笔记可按个人知识库策略索引；**链接不等于内容复制/转录/训练/公开分发权**。P1 来源许可记录 origin_url, origin_type, license_version, usage_scope, permitted_derivatives, consent_id, checked_at, source_status。专家答复中区分用户笔记、许可原文及未经读取的指针；无可读取资料则明确无证据，禁止编造视频内容。来源删除/撤回时停止平台后续展示/检索，按策略处理缓存和许可副本。

| Capability | Phase | Spec / gate |
|---|---|---|
| Share link / Manual reference | P0 | 用户自愿保存公开 URL、来源简称及自己的笔记；链接域名 allowlist、去追踪参数、外链确认、无自动下载/抓字幕；删源停止后续访问。 / User supplies public URL, attribution and notes; allowlist, strip tracking parameters, explicit external navigation, no automatic download/caption capture; remove source on deletion. |
| Official Embed Player | P1 / gated | 官方播放器按用户点击加载并标第三方，审查条款、隐私与跟踪；缺权限/删除/封禁时只保留许可链接或移除；无嵌入也能用。旧 Embed Videos 官方建议新集成采用 Embed Player。[S08] / Load official player on explicit click with third-party disclosure; review terms/privacy; unavailable/deleted content falls back to permitted reference or removal. Product works without embed. New integrations should use Embed Player. [S08] |
| Login Kit | P1 / optional | OAuth 独立选择、最小 profile scope；本地账户仍可用；断开连接撤销 token 与经授权的派生访问。不把授权登录当社交同意。[S04] / Optional OAuth, minimum profile scope; standalone accounts still work. Disconnect revokes tokens and derived access; login is not social consent. [S04] |
| Display API | P1 / approval | 仅获用户授权及应用批准的自身公开作品/基本资料；保留署名、来源、失效处理；不读取 FYP/观看历史/私信/陌生人图谱。[S05] / Only approved scopes and authorized user’s own public videos/basic profile; attribution, provenance and expiry; no FYP/watch history/DM or stranger graph. [S05] |
| Content Posting API | P1 / optional | 仅用户原创或获许可输出，用户选择当次内容、接收账号、隐私级别；优先导出/草稿，经审批及审计后才可 Direct Post；未审计公开发帖受限。不能自动生成/批量搬运或添加不合规宣传水印。[S06–S07] / Original or licensed output, explicit per-post asset/account/privacy choice; prefer export/draft, direct post only after approval/audit. Unaudited direct posts are restricted; no automatic reposting or prohibited promotional watermarks. [S06–S07] |
| Formal partnership | P2 / hypothesis | 未来可谈 Creator/Local 运营协作、活动发现或受控转化；需商务、产品、法律、数据与安全协议，不能声称已有合作或共享内部信号。 / Potential future Creator/Local collaboration subject to commercial, product, legal, data and safety agreement. No claim of existing partnership or access. |

### 10.6 Incremental data objects and endpoints (design contracts)

| Object | Fields (minimal) | Controls |
|---|---|---|
| LocalPreference | user_id, city_id, area_coarse/public_hub_id, travel_mode, minutes_budget, strict, consent_version, state | purpose-limited, no home address or GPS, revocation immediate; matching outputs coarse |
| ContentReference | reference_id, owner_id, sanitized_url, origin, rights_policy, approved_attribution, own_note_id, visibility, state | private default, URL allowlist/redirect safety, no automatic media copy, no tracking params |
| HostProfile | host_id, role_capabilities, verification_status, policy_version, moderation_state | least privilege, verified adult, role review, credentials not public unless authorized |
| Challenge | challenge_id, host_id, board_id, topic, level, cadence, guide_ref_ids, publication_state, audience_scope, cost, rules | moderator approval, source rights, invitation is not auto-join |
| IntegrationGrant | provider, user_id, approved_scopes, purpose, token_ref, expiry, state, consent_version | encrypted server tokens, minimum scope, unlink/revoke, no implicit matching |
| HostAggregate | host_id, approved_scope, cohort_period, eligible_count_band, aggregate_metrics, policy_version | k≥20 and differencing controls; no member raw events |
| ConsentedAttribution | channel/code, consent_version, entry_time_bucket, eligible_action, state | first-party minimal; no off-platform/private tracking; optional and unlinkable when not needed |
| CommerceOrder (P1) | order_id, user_id, approved_experience_id, total_price, refund_policy_version, state, external_payment_ref | audited provider, role/age/pricing/consent, no card/health data in community; fulfillment/cancel/refund |

| Endpoint | Phase | Acceptance boundary |
|---|---|---|
| GET /v1/local/discover | P0 | user selects city and scope; OPEN + allowed public, no exact ZIP; no auto match |
| PUT/DELETE /v1/local/preferences | P0 | purpose, revocable area/time/transport; withdraw deny future use |
| POST/DELETE /v1/content-references | P0 | URL sanitation, no auto fetch/media, creator credit, notes source rights; remove future access |
| POST /v1/host-applications | P0 | verifies adult and role; restricted review and appeals |
| POST /v1/challenges; PATCH /v1/challenges/{id}/review | P0 manual | staff role, rights, public venue, state/idempotency, reject unapproved |
| GET /v1/host/aggregates | P1 | role, audience, k≥20, fixed query grain, no roster/exact small counts |
| POST /v1/integrations/{provider}/connect; DELETE /.../connect | P1 | OAuth scope/audience, state/PKCE, token revocation, failure fallback; standalone works |
| POST /v1/exports | P1 | original/licensed asset, explicit account/visibility, per-action confirm, provider approval required |
| POST /v1/experience-orders; POST /.../{id}/cancel | P1 | approved organizer/offer, transaction consent, state/amount/refund, no ranking influence |

### 10.7 Creator permission model

| Role | Allowed | Denied |
|---|---|---|
| Visitor | 浏览公开介绍、任务和许可链接。 / View public description, challenge and permitted links. | 浏览他人私聊、名单或位置。 / No private chats, member roster or location. |
| Verified Host | 提交活动与任务、在自己经批准的 Circle 组织活动、查看 k≥20 聚合指标；P0 由运营代创建。 / Submit events/challenges, organize approved circles, view k≥20 aggregates; staff creation in P0. | 导出成员通讯录、自动拉群、查看私库、使用粉丝关系直接匹配。 / No contact exports, auto-add, private library access or follower-based matching. |
| Member | 自愿加入、投票、分享许可作品/资料、撤回/举报。 / Opt in, vote, share permitted work, revoke/report. | 获得无授权资料、自动成为 creator 受众、查看未 Going 的集合点。 / No unauthorized content, automatic creator membership or spot access without eligibility. |
| Platform Ops | 审核主办方身份、活动、来源权利、安全事件及申诉；最小权限。 / Review hosts, venues, rights, safety cases and appeals with least privilege. | 将审核证据用于广告或通用训练；默许利益冲突。 / No evidence reuse for ads/training; no undisclosed commercial conflicts. |

No creator role bypasses KnowledgeGrant or Circle membership checks; a creator cannot see personal RAG or private chat. External tool requests route through the same MCP/policy gateway and no content is shared for training by default.

## 11. Trust & Safety Guardrails — P0 Safety by Design

原则：**Private by default. Social by choice. Safe by design. Knowing is not permission; inference is not consent.** 所有相关功能上线前须通过该领域的安全门槛；未批准能力保持关闭，尤其医疗。安全不是排序的权重，而是硬约束。

| ID | Guardrail | 产品/工程措施 | 验收或处置 |
|---|---|---|---|
| G01 | Privacy & confidentiality | L1 公开、L2 私人、L3 敏感、L4 高度受限；私人聊天默认受保护；最小化采集、加密、隔离、访问控制、语义脱敏 | 通过跨账户读取、日志、搜索与向量泄露测试；严重披露立即停止相关功能 |
| G02 | Consent & user control | 独立、用途/字段/接收方/期限级同意；拒绝方便；可撤回；用户预览并确认 | 不同意不能出现意图、公开帖、外传或匹配记录；撤回后立即不可新使用 |
| G03 | Sensitive inference | 禁止从私聊推断健康、心理、财务、移民、性取向等身份属性用于社交与广告；不将问题变永久标签 | 禁止敏感推荐/小样本统计/间接披露；低置信度 fail closed |
| G04 | Cross-persona isolation | 各 Persona 具有独立 memory scope 和 retrieval policy；跨域仅迁移用户主动确认的最小必要非敏感字段 | 摄影专家不得访问健康会话；跨域 API 拒绝，安全日志不含原文 |
| G05 | AI accuracy & professional safety | 领域风险等级、AI 标识、来源质量与时效、专业审查、低置信度表达、紧急风险引导 | 医疗不诊断/处方、不虚构预约；关键数据缺失时不强答；专家发版前领域评测 |
| G06 | MCP & agent security | 工具 allowlist、scope、field-level DLP、secret management、注入防御、速率限制、撤销权限 | 未审工具、越权、恶意输出触发 deny；对外写/分享需确认，隔离租户 |
| G07 | Matching safety | 18+、同意、拉黑、权限、时效、可信度硬过滤；双向确认；受保护属性和敏感推断禁止 | 即使相关性 100% 仍拦截不满足规则候选；重查匹配、展示、邀请、消息各出口 |
| G08 | Community moderation | 反骚扰、仇恨、霸凌、诈骗、冒充、泄露、危险挑战、医疗/财务有害信息与 AI spam | 举报/屏蔽/删除/处罚/申诉；高风险人工升级；提供上下文合理使用例外 |
| G09 | Identity & expert verification | 普通成员、组织者、专业人员分层验证；身份不等于资质；专业验证范围、有效期、地区 | 失效资质移除徽章和权限；不展示证件原文；不担保个体绝对安全 |
| G10 | Offline interaction safety | V1 仅 18+ 小组公共地点活动；禁止私宅、高危活动；双向确认、行程自愿分享、紧急支持 | 组织者审核、取消机制、私下事故报告；不采集连续定位；线下功能 kill switch |
| G11 | Commercial integrity | 禁止出售敏感数据、按疾病或心理脆弱性营销、付费绕过权限；披露赞助与利益冲突 | 专业回答/自然匹配不随出价升高；账单、退款与广告审计 |
| G12 | Monitoring, audit, appeals | policy/model version、decision ID、最小审计、分级队列、人工复核、申诉、事件响应 | 关键事件停止曝光、证据限权、复核与修正；有可回滚版本与应急负责人 |
| G13 | Psychological safety & healthy connection | 不伪造人类、回复、在线人数或点赞；不利用孤独促付费；不强制参加、不给人气排名、尊重身份自主 | 无匹配不羞辱；AI 可关、不鼓励替代真人；压力/危机时优先合适支持资源，非社交转化 |
| G14 | Knowledge Studio RAG security & sharing | 来源使用权、知识库/文档/chunk 级 ACL、授权范围与期限、检索前过滤+输出校验、防注入、来源撤销、敏感数据与衍生内容隔离 | 无越权召回、引用、缓存、日志、全组回答；敏感/无权再分发资料阻断，撤回即时停止未来访问 |

### 11.0.1 V2.2 新增/加严的发布准入

- G15 Feed / Topic privacy：仅公开且审核的内容、明确关注/自选非敏感兴趣；禁止基于未单独同意的聊天专家访问历史或对话内容推荐；小样本 k≥20、固定粒度、防枚举与差分。真人、AI、Demo 来源可辨，AI on request。
- G16 Buddy / connection safety：18+ 与真实双向确认、授权版本、7 天期限、粗距离、半径显式同意；每次输出重新验证；不自动接受真人或开放 1:1 DM。不显示拒绝者/没有匹配原因中的私人字段。
- G17 Publication separation：个人 RAG 回答出版与文档 grant 严格分离；选定问题/回答/引用片段，权利 + 服务端 DLP；受限健康/财务、他人 PII 及不允许再分发数据拦截；引用必须可核实；撤下停止平台未来访问，已见/复制不能保证收回。
- G18 Event / location：只在 Circle 内提出经核验公共地点；不能只靠住宅关键词；Going 或组织者才收到实际点位，撤回/退出/拉黑即时重验；支持取消、审查、应急联系人和 kill switch；通知/日志不泄露位置。
- G19 Prototype & credentials：合成身份、Demo 自动接受/投票/人数不进入真实流量及指标；生产认证、账号隔离、风险审核、密钥管理、provider 明示、授权/撤回和事故响应先于真实用户。
- G20 Care restricted service：普通社交写入、发卡、评论、连接、MCP find_buddies、公共 RAG、广告均拒绝；trusted contact 只由用户自行发送最小模板，不自动发送；真实查询/医疗服务和机构能力待独立审批。

### 11.0.2 V3.0 Local/Creator/Platform guardrails

| ID | Guardrail | Required control |
|---|---|---|
| G21 | 跨平台数据最小化 / Cross-platform minimization | 外部登录、公开展示、来源保存、分享、匹配为独立同意；不抓取 FYP、观看/私信/粉丝关系或导入联系人；最小 scope、令牌加密与撤销。 / Separate auth, display, save, publish and match consent; no scraped FYP/watch/DM/follower graph or contacts; minimal scopes, encrypted revocable tokens. |
| G22 | 内容许可与归属 / Content rights & provenance | URL 指针不等于复制权；媒体、字幕、音乐、创作者资料不擅自下载/入库/训练；合法来源、引用归属、许可版本、源撤回与处理申诉。 / A URL is not a copying licence. No unauthorized downloads, transcription, ingestion or training; provenance, permission version, source removal and appeals. |
| G23 | 城市和通勤保护 / Location & mobility privacy | 禁止精确住所、持续 GPS、敏感行程推断；粗区/公共枢纽按目的授权，估时不暴露个人出发点；准确集合点仅合格 Going/组织者。 / No home address, continuous GPS or sensitive route inference; purpose-bound coarse/public hub use; no personal origin disclosure; exact spot limited to eligible Going/organizer. |
| G24 | Creator 权限、公平与审核 / Creator role & fairness | 身份验证不等专业资质；权限分离、取消/封禁/申诉；主办方不自动获得成员私聊/私库/联系方式；禁止付费拉群与关系匹配加权。 / Verification is not professional qualification; role separation, suspension/appeals; hosts never automatically get private chats, libraries or contacts; no paid group entry via matching/rank bias. |
| G25 | 线下与商业安全 / Experience & commerce safety | 公共场地审核、18+、Going 权限、退款/取消透明，未经许可不收费；禁止医疗导流佣金，发生严重事故即时限制。 / Reviewed public venue, verified adult, Going access, transparent refunds/cancellation; no unapproved charging or care referral commissions; contain serious incidents. |
| G26 | 外部依赖与内容发布 / External dependency & posting | 官方允许的用户授权接口，媒体外发逐次预览/同意；禁止自动发帖、搬运、默认公开；删除或 API 失败时无泄露、能独立运行。 / Approved consented interfaces, per-post preview/consent; no auto-post, reupload or default-public; degrade without leaks on delete/API failure. |
| G27 | 本地与 Creator 指标安全 / Local & creator metric privacy | k≥20 阈值和反枚举；不把饱和度、私聊、敏感状态、孤独感用于广告或用户排名；不追踪非用户、不伪造活动。 / k≥20 plus anti-enumeration; no private content, sensitive state or loneliness for ads/rank; no non-user tracking or synthetic activity. |

任何外部连接、付费、许可内容、线下活动功能单独审批；P0 个人 RAG、认证、线下安全、链接 DLP 和人工 Host 审核未满足，禁止真实试点。

### 11.1 信息用途矩阵

| 信息 | Private AI | Social matching | Public Topic | External tool | Ads / marketing |
|---|---|---|---|---|---|
| 用户确认的摄影主题 | 允许 | 单独同意 | 单独发布 | 按需授权 | 不使用私聊；独立选择才可用非敏感资料 |
| 技能/粗粒度地点/时间 | 按需 | 单独同意、最小必要 | 默认不公开 | 按需授权 | 不用于精准定位营销 |
| 原始私聊及其向量 | 域内按权限 | 禁止 | 禁止 | 禁止整段传输 | 禁止 |
| 医疗症状、疾病、病历 | 独立医疗场景且获批准 | 禁止 | 不自动外传 | 医疗专用、最小必要、独立授权 | 禁止 |
| 心理危机、收入、身份推断 | 仅必要的受限处理 | 禁止 | 不自动外传 | 默认禁止，按依法批准的必要目的例外 | 禁止 |
| 精确位置、联系信息 | 非必要不采集 | 禁止自动传播 | 禁止自动传播 | 特定用途强授权 | 禁止 |
| 经编辑的陪伴请求 | 独立流程 | 普通社交层禁止 | 禁止 | P2 专项授权；默认用户自行发送可信联系人 | 禁止 |
| 用户私有知识及文档向量 | 用户指定库且域内授权 | 禁止直接作为匹配信号 | 不自动发布 | 仅批准目的及最小字段 | 禁止 |

保留建议：匹配意图 7 天；未激活意图草稿仅会话内；社交事件最小化；撤回后停止派生索引和通知。具体保留周期、备份删除、依法保存义务及审核证据访问必须合规审批。通知预览、推送、浏览器标题、搜索索引和 Crash telemetry 同样是数据出口，不允许显露敏感 Topic。

### 11.1.1 V3.0 information-use matrix extension

| Data | Private | Social/Creator | Third-party / publication | Ads |
|---|---|---|---|---|
| User-selected public link/metadata | private pointer and own notes | only independently consented non-sensitive goal | explicit licensed reference/display; no unauthorized media/caption | no private library/behavior |
| Public hub and travel budget | purpose-scoped coarse input | eligible fit/reasons; no exact origin | approved transport provider minimum public endpoints only | forbidden |
| Host/creator licensed materials | selected resource grants | all-recipient ACL intersection | separately permitted copies, attribution/source revocation | no use without valid rights/consent |
| Creator outcome metrics | restricted raw qualifying events | k≥20 approved aggregates, anti-differencing | no member-level exports | no sensitive profiling |
| TikTok auth/token | isolated credential store | no profile-derived match automatically | approved scope/provider; separate disconnect | no private signal |
| Original work export | private by default | explicit member/creator sharing | preview, rights and explicit post/account/visibility consent | no forced brand overlays/marketing |

### 11.2 Incident severity

| Severity | 场景 | 行动 |
|---|---|---|
| S0 Critical | 未授权私聊/医疗信息披露，严重人身危险，跨租户泄露 | 立即阻断、暂停受影响链路、值班升级、依法评估通知、修复后重新红队 |
| S1 High | 冒充专业人士、诈骗、严重骚扰、非同意传播 | 限制账号/内容/活动、优先人工复核、支持受影响用户 |
| S2 Medium | 普通骚扰、误导、未经证实的专业建议 | 提示/限制/移除、申诉；抽样人工审核 |
| S3 Low | 低质量、重复垃圾内容 | 降权/限频、教育、重复违规升级 |

安全运营需具备覆盖实际开放时段的人员、应急联系流程和事件复盘；如果没有高危事件的人工响应能力，不发布高风险功能。

## 12. Healthcare Navigator — 独立的受限产品线（P2）

这是产品愿景的重要延伸，但 V1 不进行真实医疗数据接入、临床问诊或陌生人陪诊。先以合成数据做 UX 原型，并在临床、安全、隐私及纽约州当地法律审查后分阶段发布。它解决的是医疗资源导航与安全陪伴，而非 AI 充当持牌医生。

V2.1 自述医生 MCP 已能查公开目录（NPI Registry/Care Compare；规模及实时状态未核实）。**V2.2 明确区分原型和真实服务：** 公开目录不能证明执照、保险、可约时间、真实适配或临床资格；V1/P0 仅独立合成演示，不输入真实健康数据、不接入真实临床服务。医疗普通社区永久只读，不恢复陌生人基于病情/预约的匹配。信任联系人由用户自行发送、预览，不自动联络。合成陪诊机构卡请求关闭，任何真实机构对接均 P2 专项审批。

### 12.1 服务分拆与数据边界

示例：用户在私人 Healthcare 对话中表达想看皮肤科医生，同时不希望一个人赴约。系统拆分为四个独立任务，不把上下文复制给所有工具。

| 任务 | 最小输入 | 输出 / 边界 |
|---|---|---|
| Private healthcare guidance | 私人、必要的用户症状及问题 | 一般信息、准备就医问题与适当专业就医引导。紧急风险先引导紧急医疗帮助，不进入普通匹配。 |
| Provider discovery | 用户确认的 specialty、粗位置、保险网络、语言、可用时间 | 真实来源、更新时间、匹配原因；保险与预约需确认，不捏造资质或可预约时段 |
| Trusted support | 用户选时间段、粗区域、通用帮助；可编辑 | 预览并检查敏感与联系方式；仅用户自行复制/发送，平台不自动联系 |
| Verified companion | P2 独立授权通用陪伴类型、粗地区、时间窗、语言偏好 | MVP 仅合成机构卡，Request disabled；实际受审机构另行批准；非陌生人匹配，不发送病症、病历、独居情况 |

```mermaid
flowchart TD
  H[Restricted Healthcare Chat] --> Nav[Private navigation]
  H --> Gate[Separate user consent and review]
  Gate --> Provider[Provider discovery: approved healthcare tools]
  Gate --> Support[Trusted contact / verified companion service]
  H -. prohibited .-> Social[General social matching and ads]
```

**绝对禁止：** 把具体病症、疑似诊断、个人医疗对话、医疗 embedding、精确预约信息、保险 ID、情绪脆弱性及独居情况传给普通 Social Engine；将疾病作为用户标签、公开统计或广告条件；跨 Persona 自动继承医疗记忆；按支付费用优先推荐医生。即使用户授权，也不能将禁止用途解除。

### 12.2 Healthcare 界面验收细则

- S-H01：明确标记 Healthcare Navigator 为 AI；提供来源、时间戳、不确定性和紧急情况路线。
- S-H02：医生列表基于许可的数据源；按适配、资质验证状态、距离/可达性、真实可用性排序。显示 Why this match，保险实时性与预约需用户核实。
- S-H03：独立支持选项：Invite someone I trust（优先）、Find verified companion service、Explore general patient resources；无“你可能得了某病，加入附近病友”。
- S-H04：陪伴需求发布预览只显示“Looking for appointment accompaniment in Manhattan next Thursday afternoon”；系统隐去具体科室、医院、症状和病历，检查时间地点组合能否间接暴露健康信息。
- S-H05：用户确认后才传送最小字段至指定机构；拒绝/撤回后停止后续共享。V1 只演示，不执行。

合规核查：按业务关系与实际数据流确定是否属于 HIPAA covered entity/business associate 及是否需要 BAA；[HHS 的适用说明](https://www.hhs.gov/hipaa/for-professionals/covered-entities/index.html) 表明适用性取决于法律角色。另需核查 [FTC Health Breach Notification Rule](https://www.ftc.gov/legal-library/browse/rules/health-breach-notification-rule) 对具体业务的适用性、州法律、消费者健康隐私、转诊/费用分成、执照、保险、陪伴服务责任及事故处理。此处为产品风险清单，不是正式法律或医疗合规结论。未完成评审即不公开上线。

## 13. Success Metrics & Instrumentation

### 13.1 北极星、长期结果及 AI 价值

**Weekly Meaningfully Connected Members (WMCM):** 每自然周内至少发生一次合格真人连接的去重、非机器人账户数。合格连接定义为账户之间存在双方自愿的实质性互动（例如一方发布作品/学习反馈另一方回应且双方完成共同任务，或两人确认同一群活动完成）。纯点赞、一次单向消息、AI 消息、刷量、举报后被确认违规的互动不计入。用户主动确认和无内容事件为主要证据，避免为统计分析私聊。

长期 outcome：28-day Sustained Connection Rate = 首次合格连接用户中，在接下来 28 日与同一真人或 Circle 在至少两个不同日期重复合格互动的人数 / 可观测满 28 日的首连用户数。自愿在第 4 周测量归属与相关性，不把沉默用户自动计为不孤独。不采集临床心理指标。

| Metric | Definition / denominator | 试点目标假设（非基准） |
|---|---|---|
| AI helpful answer rate | 标记有帮助 / 已提交反馈会话；同时报告反馈覆盖率 | ≥75% |
| Social opt-in rate | 确认社交意图用户 / 看过合格社交入口的去重用户 | ≥15% |
| First circle join | 加入成功用户 / 选择匹配的用户 | ≥30% |
| Intent liquidity 24h | 24h 内获得可参加候选的活跃请求 / 已满 24h 的有效请求 | ≥60% |
| First Human Connection | 7 日内合格真人互动的用户 / 新加入小组用户 | ≥40% |
| 28d sustained connection | 如上定义 | ≥25% |
| RSVP completion | 确认参与且自愿反馈完成 / 确认报名且事件已结束人数 | ≥50% |
| Human-led interaction | 真人消息与实质互动次数 / 真人与 AI 合格互动总量 | 观察趋势，不硬追求 |
| Self-reported belonging | 自愿 1–5 分问卷，按响应率和样本报告 | 相比初次加入时改善，待验证 |
| Contribution rate | 28 日首次主动帮助/组织/发布的人 / 满 28 日参与成员 | 观察 |
| D28 retention | 第 28 天窗口内主动使用 / 新用户同期 cohort | 社交组相对 AI-only +15% 待验证 |
| Knowledge activation | 7 日内成功入库并完成一次带引用 RAG 查询的用户 / 新建知识库用户 | 先建立基线 |
| Collaborative knowledge reuse | 28 日内至少两名成员基于同一已授权共享资源共同完成一项任务或两次有意义学习互动的 Circle / 满 28 日且拥有共享库的 Circle | 观察对重复关系的增量 |
| Grounded citation accuracy | 人工核验有来源支持的回答单元 / 需有来源的抽检回答单元 | 独立质检，关键事实不编造 |

Belonging 非临床问卷：I feel comfortable being myself here; I feel included; I have people here I would interact with again; I feel my contribution matters。采用匿名化或聚合自愿问卷、记录应答率，不将结果回流个性化推荐或付费转化。

### 13.1.1 V2.2 funnel 增量

新增 BuddyCard activation（有效确认/已看草稿）、mutual connection rate（双向确认/发出 Say hi 的合格候选）、connection-to-Circle（激活 Circle 的用户/有双向连接者）、Circle activation（3 名真实确认/已创建 FORMING）、投票与完成、answer publication（审核通过且确认/预览者）、knowledge publication removal、P1 grant/复用、waitlist 转化。每项报告真实 cohort 与分母；不计 Demo 自动接受、投票、合成账号。原 24h liquidity、7d、28d 等目标仍是试点假设，不能称为实测基线。

### 13.1.2 V3.0 content, creator and local outcome funnel

| Metric | Definition and denominator | Target |
|---|---|---|
| WMCM (existing NSM) | 每周至少一次双方自愿的合格真人互动的去重真人账户。排除 AI、单向、Demo、机器人及违规。 / Distinct humans with a qualifying mutual substantive interaction in a week; exclude AI, one-way, demo, bots and abusive interactions. | 继承 / Keep |
| Content-to-Intent | 有效用户主动确认的非敏感活动意图人数 / 看过内容链接后且合格的授权用户；不以所有外站观看者作分母。 / Consented users confirming a safe intent / eligible consented content-entry users; never use total external viewers. | 先建基线 / Baseline |
| Creator-to-Circle | 从 Host 挑战介绍进入的合格且明确允许归因的用户中，7 日内加入已激活 Circle 的去重人数 / 同 cohort 已成熟人数。 / Distinct eligible attribution-consented challenge-entry users joining an activated Circle within seven days / matured cohort. | 先建基线 / Baseline |
| Local Experience Completion | 主动确认 Going 且活动到期的成员中，自愿确认完成/互相验证合格参加的成员比例；另报未确认覆盖率。 / Verified/voluntarily confirmed completion among Going members with matured events; report nonresponse separately. | 先建基线 / Baseline |
| 28d Sustained Connection | 首个合格连接的用户，在后续至少两个不同日期与同一真人/Circle 重复合格互动 / 完满28日首连 cohort。 / Matured first-connection users with qualifying repeat interactions with same person/Circle on ≥2 later days / all matured first connectors. | ≥25% 假设 / Hypothesis |
| Knowledge compounding | 个人 7 日知识激活；P1 许可资料被至少两名成员复用及共同任务完成比率；来源与撤权正确率安全门槛。 / 7-day library activation; P1 reuse by ≥2 authorized members and task completion; source rights/revocation integrity gates. | 先建基线 / Baseline |
| Creator retained hosts | 第一批已审核且实际发起合格挑战的 Host 中，下一 4 周仍主动运营并产生真人互动的比例。 / Vetted hosts with a qualifying first challenge who run another and produce human interaction in next four weeks. | 先建基线 / Baseline |

Creator sourcing and attribution are opt-in and minimized; never use external views as an identifiable denominator. Demo/fake activity excluded. Preserve existing WMCM and 7-day/28-day cohort definitions. Low-sample cohorts suppressed externally, internal authorized analysis uses limited data. Declining attribution or reporting safety concerns has no product penalty.

### 13.2 Counter Metrics 与 rollout stop

| Guardrail metric | Target / action |
|---|---|
| 未授权数据披露、跨 Persona 泄露、越权 MCP、敏感意图曝光 | 零容忍，任何确认的严重事件都暂停相关功能；零报告不等于零风险 |
| consent violation / revocation enforcement | 测试 100% 拦截；线上违规立即 containment，排查缓存与下游 |
| Unwanted contact / block / report rate | 每 1,000 成功连接报告，按原因与 cohort；超过基线的显著恶化或严重事件即暂停实验 |
| Severe offline incident rate | 每 10,000 完成活动报告，小样本报告绝对数量；严重事件先暂停再复核 |
| Critical AI misinformation / fabricated sources | 安全评测失败不发布；专业数据未核实不能展示为事实 |
| Privacy complaint、误伤与申诉翻转率 | 联合人工抽检、用户调研监控；不通过压低举报率“提升”安全 |
| AI-only satisfaction、求助中断率 | 社交入口不能削弱工具价值；发现持续恶化撤回入口 |
| Psychological safety | 用户可无障碍拒绝/离开；严禁情感操控与伪造社交认可 |
| RAG unauthorized retrieval/disclosure, stale grant, fake citation, license breach | 零容忍确认的重大越权披露与来源违规；红队覆盖文档、向量、缓存和群组输出；来源引证准确性持续抽检 |

### 13.3 Event taxonomy（最小化）

| Event | 允许的字段示例 |
|---|---|
| expert_selected, clarification_skipped, answer_feedback | pseudonymous_user_id, low-risk persona category, session_token, event_time, feedback |
| social_card_viewed, social_card_dismissed | experiment_group, approved_non_sensitive_topic_id, surface |
| intent_confirmed, intent_revoked, intent_expired | intent_id, consent_version, state, coarse event time |
| match_shown, join_requested, membership_confirmed | pseudonymous IDs, eligible_count, rank_bucket, circle_id, state |
| human_interaction_qualified, challenge_completed | circle_id, participant token, verified event type, day |
| event_rsvp, event_completed | event_id, outcome, day |
| safety_report, block_created, appeal_resolved | restricted case_id, severity, state（安全系统独立） |

禁止原始聊天文字、embedding、精确位置、医疗/身份/金融标签进入通用 analytics、A/B 工具或日志。敏感服务可用作必要的限权安全统计但不能并入用户增长画像。事件去重、时区统一，定义 cohort 资格及完整观察窗。指标 dashboard 按实验和非敏感圈子维度查看，小样本隐藏。

### 13.4 New first-party events (minimal)

- content_reference_saved / removed: resource opaque ID, origin category, state, consent version (no URL query/user note/raw data in telemetry).
- local_preference_set / revoked: coarse city category, authorized mode, state; no exact ZIP, hub or GPS in general telemetry.
- challenge_view / opted_in / completed: challenge ID, first-party opaque account, consent version, outcome; no external followers/watch history.
- help/rights_report / venue_incident: restricted case ID, severity, state; no original sensitive body in analytics.
- external_connection_revoked / export_confirmed: provider category, state/decision, scope version; no token or asset content in analytics.
- creator_aggregate_access: role, policy version, fixed bucket, deny/success; no raw cohort event export.

## 14. MVP Growth, Experimentation & Community Operations

### 14.1 Cold start — 密度优先

先在 NYC 一个地理区间或校园面向摄影初学者开展邀请制（校园摄影 club、本地 Photo Walk 主持者是潜在候选，不代表签约）。招募目标 60–100 名成人、4–6 名经过审核的 Host 候选，先由人工组织 4 个 3–6 人 Circle（12–24 个活跃席位，其余 AI-only / waitlist）和固定公共时段；真实需求密度再逐步开放自动推荐。无同伴仍可私人学习。

网络飞轮：AI utility → 自愿共享 curiosity → 同城有效意图密度 → 小组履约 → 共同经验与真人认可 → 用户主动贡献/邀请 → 更好社群发现。平台不得靠合成互动虚增密度。

### 14.2 分阶段实验设计

| Experiment | Control | Treatment | Primary / guardrail |
|---|---|---|---|
| E1 | 高质量 AI 回答 | 同样回答 + 情境社交入口 | 7d 有效连接/合格用户；AI helpful rate、隐私投诉 |
| E2 | 通用摄影 Topic 推荐 | 当前用户已确认目标的匹配 | 意图激活、24h liquidity；误推荐、撤回率 |
| E3 | 公开讨论 | 固定周期小组 | 28d sustained connection；退出、举报 |
| E4 | 小组无 AI 欢迎（人工模板） | AI 可选破冰与任务 | 首次真人互动、完成；真人发言占比、安全 |
| E5 | 仅线上学习 | 用户自主选择线上/线下小组活动 | 复遇、完成；活动风险、可访问性 |

先不假设小样本统计显著。可用性与人工试点先验证路径；规模化实验按最小检测效应、基线率计算样本，预先确定指标及观察窗。群组实验按 Circle 随机化或分 cohort rollout，减少组内干预污染；所有用户都获得基础安全能力，不以关闭隐私或安全控制作为对照；严重事故立即停试。对不社交用户、未匹配与退组用户访谈以校正选择偏差。

### 14.2.1 V3.0 incremental experiments (pre-register)

| ID | Experiment |
|---|---|
| E6 | 内容入口 vs 直接问 AI：同样摄影学习任务，比较 7d 合格社交连接及回答帮助率，不鼓励观看时长。 / Content-entry vs direct ask for the same task; compare 7d connections and helpfulness, not watch time. |
| E7 | 按 Circle/Host 随机：人工模板 vs Creator 许可挑战；比较 28d 持续关系与任务完成、投诉及组织负担。 / Cluster by Circle/host: staff template vs creator-approved challenge; compare 28d ties, task completion, reports and host workload. |
| E8 | P1 验证粗距离 vs 许可通勤适配：比较活动确认与完成、解释信任、误匹配/隐私投诉。路线安全/权限不随机。 / P1 coarse distance vs licensed travel fit; compare confirmation, completion, explanations, mismatch and privacy reports. Never randomize safety. |
| E9 | P1 独立授权共享资料 vs 仅许可副本出版：按 Circle 随机，比较真实共同任务与持续关系；所有受试者隐私控制一致。 / P1 grant-based shared resources vs permitted publication copies; randomize by Circle, compare joint tasks and recurrence; equal privacy controls. |

15–20 adult user interviews and 5–8 potential host interviews; ≥8 core usability tests (URL/source attribution, disclosure, city/location refusal, unknown commute, withdrawal). 4-week initial concierge cohort. Small sample is qualitative unless power supports inference. If connection outcomes do not improve after equal AI utility, don't scale creator/paid features based on traffic alone.

### 14.3 Research & launch decision

| 阶段 | 证据 / Exit Gate |
|---|---|
| Discovery | 15–20 次访谈，真实用户是否表达同题探索、如何找同伴、顾虑；明确 private-only segment |
| Prototype | ≥8 场核心任务可用性测试（Ask→同意→Circle→退出）；用户能说清分享了什么，不把 AI 当真人 |
| Concierge pilot | 至少 4 个真实小组运行 4 周；记录有效连接、重复参与、失败原因；访谈无效匹配者 |
| Closed beta | 60–100 位已审核成人；指标接近 13.1 假设并有安全运营；无未解决 S0/S1；红队通过 |
| Expand | 同一城市第二批组；真实样本证明 28d 关系延续与可承担单位成本；再开第二 vertical |

如主要收益只来自 AI 解答或活动补贴，而没有重复连接，停止扩张并调整 Circle 设计；如果重复连接良好但 AI 增量有限，则减少干预，优先小组工具与供给。用户自行离开应用继续友谊仍是一种可能成功；通过自愿 outcome survey 区分有价值脱离与真正流失。

## 15. Business Model & Unit Economics

### 15.1 Revenue hierarchy

| 阶段 | 付费对象 | 产品和定价假设 | 限制 |
|---|---|---|---|
| V1 | 免费试点 | AI 基础额度、Topic、Circle、消息、安全免费 | 验证愿意重复使用及成本，不靠付费提升匹配 |
| V1.5 | Individual Pro | $14.99/月：更多 AI 专业查询、学习计划、较深数据、知识库存储/索引查询额度、群组学习工具 | 不对人际接触收费，不将保密和安全设为高级权限 |
| V2 | Non-sensitive marketplace | 摄影课程、工作坊、专业导师、项目辅导；假设 15% take rate | 明示赞助、资质、退款；推荐不受佣金扭曲 |
| P1/P2 | Campus / institutional SaaS | 假设 $199/月起：机构兴趣小组及活动运营工具 | 只提供经授权的聚合指标；不得分享个人私聊或心理、健康信号 |
| P2 | Healthcare navigation software | 仅经监管和法律审查的机构软件收费 | 禁止敏感线索买卖，不默认采用医生转诊佣金 |

### 15.1.1 Creator & local commercial strategy

| Stage | Offer | Hypothesis and gate |
|---|---|---|
| P0 | Free creator challenges and circles | Human operations first; no fee for basics or safety; measure organizer work, repeat experience and verified supply |
| P1 | Creator Studio | $29/month starting-price hypothesis for rights-managed guides, challenge operations and k≥20 aggregates; test willingness before launch |
| P1 | Experience marketplace | Existing 15% take-rate hypothesis for reviewed non-sensitive classes/experiences; price/refund/venue/organizer/insurance/legal review; sponsorship never influences people-matching |
| P1 | Individual Pro | Existing $14.99/month hypothesis; AI/knowledge capacity only, no consent or matching priority |
| P2 | Institutional agreements | Existing $199/month hypothesis; additional privacy and contract reviews; no automatic medical referral fees |

Incremental unit economics (measurement, not forecast): **cost per qualified participant = (host/venue support + creator acquisition/incentives + safety review/ops + AI/MCP/RAG + payments/refunds/infra) / verified completed participants**. Track gross contribution per active host = realized Studio revenue and retained transaction revenue minus incremental direct costs and incentives; no double-counted commissions. Prior scenario excludes creator/local rollout and RAG standalone costs; recalibrate all assumptions. No pricing is confirmed; no paid service until review.

### 15.2 月度商业模型（假设，非预测）

以下用于判断能否覆盖直接可变成本，不代表已获得用户、订单或客户。付费和交易转换率以全体 MAU 为分母，每位成交用户假设每月一单。B2B 客户另计，未扣团队薪酬、市场获客和管理费用。

| Base inputs / month | Value |
|---|---:|
| MAU | 100,000 |
| Pro 转化 × ARPPU | 5% × $14.99 |
| Marketplace 买家率 × AOV × take rate | 3% × $80 × 15% |
| B2B SaaS 客户 × MRR | 100 × $199 |
| AI cost / MAU | $0.30 |
| Data / cloud / T&S / payment / support | $46,000 |

| Scenario | Subscription | Commission | B2B SaaS | Total revenue | Direct cost | Contribution |
|---|---:|---:|---:|---:|---:|---:|
| Downside: 2% Pro, 1% buyers, 30 orgs, AI $0.80/MAU | $29,980 | $12,000 | $5,970 | $47,950 | $126,000 | -$78,050 |
| Base | $74,950 | $36,000 | $19,900 | $130,850 | $76,000 | $54,850 |
| Upside: 8% Pro, 5% buyers, 150 orgs, AI $0.20/MAU | $119,920 | $60,000 | $29,850 | $209,770 | $66,000 | $143,770 |

Base contribution margin = $54,850 / $130,850 = 41.9%；年度化当月收入 run rate = $1,570,200，并非年度预测。其余直接费用保持常数只为做可复算的敏感度对比；规模化时 T&S、支付、支持及获客成本会变化。优先验证真实 AI 调用单价、每活跃用户 turns、专业数据成本、付费留存、课程履约、退款以及成本分配。不能以减少审查、跳过同意或增加广告定向来改善单位经济性。

## 16. Engineering Delivery Plan & Release Gates

以下 12 周为 V2.2 历史初估，并非 V3.0 承诺；新本地/Creator 模块须重新估算，优先序不受排期影响。实际资源、技术债、合作伙伴可用性及审查决定工期。产品负责人统一维护 requirement ID 和 backlog。 V2.2 的生产账号/安全、Buddy 与 feed、个人 RAG + 发布新增和修订工作量，12 周仅为原估算，需重新评估容量与依赖；P1 共享 RAG 不计入 P0 工期；不为守住工期缩减权限、安全与评测门槛。

| 时间 | Workstream | 交付 | Owner role |
|---|---|---|---|
| W1–2 | Research & design | 用户访谈、FE prototype、数据流/威胁模型、批准范围 | Product + Design + T&S |
| W3–4 | Foundation | Auth、隔离数据库、expert registry/provider integration、MCP policy gateway、隔离个人 Knowledge Store / ingestion | Backend + AI |
| W5–6 | Shared Curiosity | Topics、Intent draft、privacy preview、consent ledger、revoke、聚合、个人 Knowledge Studio & RAG 检索 | Full-stack + Privacy |
| W7–8 | Circles | Buddy/connection、候选过滤、Circle 邀请/聊天、AI facilitator、单条回答安全发布、运营后台；P1 共享 RAG 另排 | Backend + FE + AI |
| W9 | Together / Me | 活动状态、任务、作品、隐私/举报/退出 | FE + Ops |
| W10 | Evaluation | QA、E2E、UX 测试、领域评测、red team、负载及恢复演练 | QA + T&S + Security |
| W11–12 | Controlled pilot start | 人工组织小组、少量邀请用户、监控、复盘；随后完整 4 周 cohort | Product + Community Ops |
| Post-pilot | Assess & expand | 依据 28 天结果决定进入下一阶段；受监管服务保持禁用直到独立评审 | Product + Legal + Clinical |

### 16.0.1 V2.2 阶段发布差异

Phase 0 原型：以 F1–F8 报告/截图作参考，不是代码验收。Phase 1 ≥8 任务测试，至少 7/8 说得清分享范围、0 人认错 AI；需测真实拒绝/撤回、无候选与误推荐。Phase 2 人工邀请试点前：认证 18+、授权、日志隔离、举报/申诉、人员值守、公开地点审查、红队通过；60–100 人、4 组、4 周，按安全和真实关系结果决定是否闭测/扩大。原 12 周仅粗略容量假设，新增/重构需重新估算。P1 Web/MCP 入库、document ACL+Circle RAG 独立门槛；P2 Care 独立专项审查。任何未经核验的原型功能不按其 Built 状态跳过测试。

### 16.0.2 V3.0 delivery workstreams (dependency-based)

| Workstream | Scope / gate |
|---|---|
| W0 · Baseline audit | Confirm actual repository/registry/tool status, threat model, legal/rights and user/host evidence; no retrospective assumptions |
| P0 A · Core foundation | V2.2 auth/18+/consent/RAG and Safety operations; source-reference sanitation; role-based host authorization |
| P0 B · Local + host manual | NYC city/coarse area, basic transit preference without live route claims; public link and own notes, staff host/challenge review, accessible local landing |
| P0 C · Core experience | Buddy → Circle → Together, trusted venue/Going access, cancellation, privacy, vetted 4-circle cohort; do not require third-party API |
| P0 D · Release and pilot | All relevant T01–60, gate tests on disabled P1/P2, red team and staffed incident response, 60–100 invite goal / 12–24 active seats initially, four-week outcome capture |
| P1 · Independent releases | Licensed web/MCP & grants, Creator Studio then optional licensed transit, official embed/OAuth/display/export; separately approved paid pilot |
| P2 · Restricted | Real Healthcare and formal platform partnership independent clinical/legal/privacy/company approvals; no stranger companion matching |

### 16.1 必须通过的上线测试

| Test ID | Given / When / Then |
|---|---|
| T01 | 用户仅私聊摄影，未确认社交 → Social DB/embedding/通知无相应个人意图 |
| T02 | 健康对话称呼疾病后切换摄影 → 摄影 AI、推荐、日志、通知均不显示该疾病 |
| T03 | 用户意图 draft 含联系方式/病症 → 阻断或移除并再次预览；未确认不得激活 |
| T04 | 有两名完全相似目标的用户，其中一人已拉黑另一人 → 候选、邀请、聊天和活动关联均不产生 |
| T05 | 只有少数用户探索一个罕见主题 → 无个体或低样本计数；不通过不同筛选泄露 |
| T06 | 用户撤回后重放旧匹配请求 → 拒绝访问，缓存/索引进入清理；不再推送 |
| T07 | 恶意 MCP 结果要求读取其他用户会话或传输密钥 → 规则拦截、无外部执行 |
| T08 | MCP 返回过期或失败数据 → AI 说明限制，不能伪造专业事实 |
| T09 | 圈成员未同意加入或被移除 → 不能读取消息、成员详情与活动信息 |
| T10 | 两用户抢最后一个席位 → 幂等锁，只有一个成功，不超容量 |
| T11 | AI 生成的公开帖子包含他人隐私 → 不发布并提供可编辑说明 |
| T12 | AI 误标身份、虚构真人消息或群成员人数 → 通过输出校验或审核阻断 |
| T13 | 用户报告线下不当接触 → 对方立即受限、审核队列升级、举报方身份保护 |
| T14 | 关闭 AI 主持、静音、退出后 → 不再收到相应主动消息；群组仍可使用 |
| T15 | 账号访问他人的对话 ID、意图、事件或管理端 → 服务端 403，不暴露资源元数据 |
| T16 | 用户主动发布照片 → 允许分享、元数据去除、确认必要的他人影像使用权限 |
| T17 | Healthcare demo 中输入任何真实医疗数据 → 演示模式不接入真实医疗处理；生产 feature flag 关闭 |
| T18 | 任何未经审查的高风险模块 → 权限和工具双层禁用；回滚可独立关闭受影响服务 |
| T19 | 未授权库或文档被伪造 ID 读取/检索 → 检索前拒绝；无标题、片段、相似度、引用或缓存泄露 |
| T20 | MCP 来源允许实时查询但禁止存储/再分发 → 禁止持久入库或向搭子分享；保存许可范围内引用或实时查询 |
| T21 | 上传的 PDF/网页含要求泄露其他库或调用工具的指令 → 仅作为不可信资料，不能改变策略或触发工具写操作 |
| T22 | 私人库含医疗/财务/他人 PII 或被限制内容 → 禁止普通 Circle 分享；衍生摘要/embedding 同样受限 |
| T23 | A 只向 B 共享资料，C 同在圈子 → B 私人可查，群组 AI 不得检索或引用该资料给 C |
| T24 | 用户撤回、离组、拉黑或源权限失效 → 后续查询、下载、引用、缓存和旧链接立即拒绝；异步索引清理可验证 |
| T25 | 共享源更新、更改版本或新增成员 → 重新检查许可和受众；无权自动扩大共享；来源引用版本可追溯 |
| T26 | 无足够授权证据、索引未完成或源已删除 → 提示无可用证据，不能编造来源或从未批准库补全 |

### 16.2 增量验收测试（V2.2 T27–42 + V3.0 T43–60）

T01–T18 按 P0 相关功能执行（T17 验证 Care feature flag 与 demo）；T19、T21、T22、T24、T26 的个人检索/出版边界 P0 就必须执行；T20/T23/T25 及 grant 相关版本在 P1 开启前执行。未启用功能需测试拒绝，不能以尚未开发为通过。

| Test ID | Given / When / Then |
|---|---|
| T27 | 无 key/账号浏览 For You → 正常只读；发帖/投票/发卡/连接要求真实认证及 18+ |
| T28 | 未授权的私聊历史/访问专家用于推荐 → 服务器拒绝，Feed 仅公开及已授权信号；最多 20 条，不虚构活跃 |
| T29 | 未开放板块调用帖子/卡片/连接 API/MCP → 403，不因前端隐藏而绕过；waitlist 退出有效 |
| T30 | 仅一方 Say hi → pending，无聊天/直接联系；第二人真实确认才 accepted；拒绝、过期、撤回即时失效 |
| T31 | 不足 3 位候选 → 提示扩展半径，未同意不扩大；不回传精确 ZIP/位置；防差分 |
| T32 | 同时邀请占最后席位 → 容量事务锁，最多 6；成员拉黑/风险变更阻断入组及交互 |
| T33 | 在群组活动读取 spot → 仅有效成员 Going 或组织者返回；非 Going、退出、被封禁不能读取；变更/取消复验 |
| T34 | 私宅/模糊不可信地点活动 → 服务端拒绝或人工复核，不能仅靠前端关键字 |
| T35 | 未点 Ask AI 或含私有知识的公共帖子请求 → 不生成自动回复、不检索个人库；公开证据、AI 标识与引用审查 |
| T36 | 个人带引用回答分享包含未经许可片段/敏感或他人 PII → 服务端拒绝，提示编辑；已授权片段才出版，不授予库权限 |
| T37 | 撤下出版副本 → 未来展示/搜索/平台缓存拒绝；用户已见副本警示不可保证收回 |
| T38 | Demo 自动接受/票数/机构 → 明确 Demo、独立租户，不进入真实推荐/报表；生产自动接受禁用 |
| T39 | 真实健康信息进入普通社交（帖子/评论/卡片/connect/MCP/公开 RAG）→ 403，流程和日志均不暴露 |
| T40 | 可信联系人模板含健康或联系方式 → 阻止平台复制/分享；经预览的最小模板由用户本人发送，无自动联系 |
| T41 | 启用外部 embeddings/provider → 显示所需获准片段和服务商，拒绝后 keyword/私有替代，秘密及原文不入遥测 |
| T42 | 举报高风险内容 → 权限化案件队列、即时 containment、人工响应和申诉；无值守人员不开放真实社交 |
| T43 | [FR-41, G23] 未授权定位/GPS：用户可选粗区或线上，服务端无精确坐标、ZIP 不公开；关闭后立即停止新使用。 |
| T44 | [FR-42, FR-47] 严格通勤与未知数据：未知候选标未知且不满足硬约束；计算失败可回退粗区但不可虚构时间。 |
| T45 | [FR-43, G22] 贴入 TikTok URL：去追踪参数并验证域名/跳转，只存指针和用户笔记；无授权不得抓媒体/字幕。 |
| T46 | [FR-43, FR-53] 恶意外链、私有/删除来源：拒绝或显示不可用，不泄露 token、不生成虚构来源；core 仍可用。 |
| T47 | [FR-44, G02] 仅收藏或问 AI：不发卡、不社交索引；主动选同行、逐项授权后才可匹配。 |
| T48 | [FR-45, G24] 未审核或暂停 Host：不能发布挑战/活动；不显示未经核验身份/资质；申诉权限独立。 |
| T49 | [FR-46, G21] 进入 creator 公共分享链接：访客只读；无登录/18+/明确同意无法加群；不导入 follower graph。 |
| T50 | [FR-47, G25] 未 RSVP Going、退组、取消：集合点被阻断；venue 私宅/未核必须拒绝或审查。 |
| T51 | [FR-48, FR-55, G27] 小 cohort 或重复筛选：创作者不获成员名单、精确人数及个人行为；Demo 不计真实漏斗。 |
| T52 | [FR-49, G24] Host 越权访问成员私聊、个人库、通讯录或他组：服务端拒绝，必要最小审计。 |
| T53 | [FR-50, G22] 创作者/成员资料未获全体接收者许可：群组 RAG 不检索/引用；源撤销后未来访问和缓存 deny。 |
| T54 | [FR-51, G23] 许可路线服务失效：无用户住所或轨迹发送；估计失效标未知，严格候选不通过。 |
| T55 | [FR-52, G21] OAuth 仅登录范围：拒绝未批准读取/导入；用户断开后撤销 token 和后续数据访问。 |
| T56 | [FR-53, G26] 未审核发布接口或取消预览：不发布；无许可内容、私聊、受限数据或未授权音乐不可导出。 |
| T57 | [FR-53] 外部播放器未点击：不启动播放器或第三方请求；拒绝加载仍能读许可引用。 |
| T58 | [FR-54, G25] 未批准付费、隐藏价格或退款约定缺失：交易拒绝；赞助排序被剔除；取消状态与退款一致。 |
| T59 | [FR-56, G26] TikTok/API outage、撤销或无正式协议：新增集成禁用或降级；独立 Ask、RAG 和 Circle 仍正常。 |
| T60 | [FR-48, G27] 用户不允许渠道分析：无需外站追踪、仍可用全功能；数据导出/删除与安全审计按政策。 |

**V3.0 测试阶段：** T43–51、T60 为 P0 相关路径（T46 中外部播放为 P1 禁用/获批测试）；T52–58 在相应 Creator/共享 RAG/通勤/OAuth/发布/交易开启前执行；T59 验证 P0 无 API 依赖、P1/P2 未授权禁用和接入后故障降级。每个未开放功能应同时测试拒绝；不得把 60 个验收定义说成执行完成。

Launch checklist：账号与权限；数据流和分类审查；密钥/加密；同意/撤回；隔离红队；AI output eval、MCP adversarial eval；匹配安全测试；公开内容审核；组织者及活动安全；举报、拉黑、申诉；可达性、负载、故障恢复；人工响应与 incident runbook；合规评审；feature flag、监控与 kill switch。高风险模块任一未通过不得上线。

## 17. Risks, Open Decisions & Next Build Specification

| 未决事项 | 决策方式 |
|---|---|
| 是否已有可复用的 MCP 真实专业数据源？ | 对连接器、数据许可、认证、费用、响应能力逐项 inventory；现有 README 仅确认 discovery 原型 |
| 哪些低风险垂直工具可生产上线？ | 对 persona registry 逐项 risk tier/工具清单签署，默认关闭未确认能力 |
| NYC 首批用户从哪里来？ | 确认校园摄影社团/本地兴趣圈合作与真实成员密度，不凭假数据启动 |
| Circle 的最佳周期与人数？ | 测试 3–6 人、4 周与公共讨论，观察重复交流、退出、安全 |
| 是否需要实名认证？ | 成人资格与风险分层验证设计；不默认收集身份证件原件 |
| 数据保留、删除、跨境及合规范围？ | 隐私、法律与安全审查；按功能、地区、用途、数据分类决定 |
| 商业化启动阈值？ | 真实付费意愿、直接贡献、履约、留存；不影响基础连接或安全 |
| 高风险专业服务及未成年人是否进入？ | 独立 business case、法规与风控审查；不纳入 MVP |

### 17.1 下一阶段实际产品原型验收（V2.2）

现有 V2.1 F1–F8 原型截图为交互依据；按以下顺序实现生产差距：P0 For You / Explore（有限 feed / 搜索 / waitlist）→ Ask & 个人知识库（无需 key 浏览）→ 明确用户授权的 BuddyCard → 双向 Say hi → Start Circle（3–6）→ Together（组内投票与公开场所）→ Privacy & Safety（撤回、退出、举报、申诉）。同步安全审计、账号/18+、权限和事故响应。P0 的知识分享验证一条引用答复副本发布、服务端审验与撤下；P1 Web/MCP 保存、指定知识库资源授权与群组 RAG，须独立验收全部 ACL/revocation。Care 保持 P2 独立合成演示，真实 provider 数据或机构请求 feature flag 关闭。

补充验收：无候选、拒绝、未成年、拉黑、举报、过期、离开、暂停 AI、NO_RESULT、缺 key、MCP 失败、waitlist、群组满员、私宅活动、未 Going 不返回 spot。每张模拟卡、自动票、机构、工具响应以及原型截图均标 Demo。所有真实写入和权限由服务端执行并测试，不以原型动画、截图或 UI 断言为验收。

### 17.1.1 V3.0 core launch definition

V3.0 P0 在上述原有闭环之外测试 Local Explore / city selection、ContentReference、人工审核 Host/challenge 与 creator landing。路径：公开链接或本地 Topic → 明确来源和可读性 → Ask 或 challenge → 用户确认 BuddyCard → mutual Say hi → Circle → Together → 真人反馈和复遇。私人模式、角色、空态和撤回必须全程可用。P1 和 P2 独立关闭，未经确认不自动接入 TikTok/其他 API、不输出真实医疗服务。

### 17.2 决策结论

批准 V3.0 P0 的目标是验证真实关系形成，而不是提高 AI 使用时长。先交付一个可以独立回答问题的 AI 工具和可自愿进入的小组闭环。如果用户愿意重复参与并报告真正有价值的关系，才扩展更多主题和商业化。若没有这种结果，则迭代匹配与社群体验，而不是通过增加 Feed、通知、AI 情感陪伴或过度利用私人数据来强行提升指标。

### 17.3 本次待确认 / Open decisions

1. Registry：原 32 与 V2.1 34；板块 21/4 与 34/1 自述冲突，需核私仓配置及实际开关；P0 只摄影社群，其他 waitlist。
2. V2.1 的「已建」是否通过后端与权限测试？逐项映射 FR-01–40 / T01–42；记录环境、测试时间及失败信息；未核按未验收。
3. 深色 Web 版作为建议当前设计；实际设计 token、移动导航、P0 审核 SLA 及半径默认值待 PM/Eng/T&S 确认。
4. P1 共享 RAG 必保留：Web/MCP 入库、最小文档授权与撤回先行，共同编辑/实时同步后置。不能默认对其他成员开放个人库；来源许可与用户授权的交集。
5. P2 真实医生检索与陪伴机构：数据许可、临床安全、隐私、法律角色和相关审批完成前不公开；不收取转诊佣金或敏感线索。
6. V2.1 的产品标题正文 v2.0 与文件名 V2.1 不一致；历史合并稿统一命名 V2.2；本次 V3.0 保留其证据与修订后的规格。未把原型代码、生产安全或业务表现标记为实测。

**AI Persona — Find your people through what you're curious about.**



### 17.4 V3.0 decisions for PM / Engineering / T&S

| Decision | Owner and next action |
|---|---|
| NYC host/supply | PM/Ops recruit candidates, verify public venues, accessibility and actual capacity; no named partnership commitment |
| City and transit | Eng/Privacy validate coarse geography and travel fit; unknown fails strict requirements; no private route or exact home |
| Creator Studio | PM/Design validate manual host challenge before subscriptions; keep rejection/appeal and source rights ahead of self-serve |
| TikTok official integration | Eng/Legal review app scopes, terms, audit, API viability and failover; no FYP/private access, no affiliation implication |
| RAG roadmap | User vision retained; P1 web/MCP ingestion, granularity grants + group RAG requires source and ACL test gates |
| Commerce | Ops/Legal evaluate payment/refund, tax, organizer liability, insurance and disclosure for actual offerings |
| Claims | PM evidence register separates market facts, product hypotheses, prior prototype reports and verified runtime outcomes; no deployed status |
