# 应用分类核验 · 2026-12-03

## 范围与口径

核验原有 16 个应用的 App Type、Cognitive Skills、Difficulty、Age Group，并新增《山河万象》。原有 13 个条目的标签有调整；TalkDrill、Type Orbit、Metronome 四项均保留。所有现有 App Type 经核对后保留。`updatedAt` 表示目录条目最近修改日期，不表示上游软件发布日。

- **App Type**：Game 用于游戏/模拟玩法；Learning 用于有意的学习练习；Tool 用于完成实际任务。允许多标签；普通游戏的认知挑战不自动使其成为 Learning。
- **Cognitive Skills**：标记核心操作实际涉及或工具直接支持的能力，不代表临床验证或保证能力提升。优先列直接相关能力，避免把任何点击选择都算 Decision Making。
- **Difficulty**：目录推荐的挑战层级，不要求应用内有同名按钮。有明确模式时以模式为据；自定义内容的练习工具可跨层级。Beginner/Intermediate/Advanced 是应用内的相对挑战，不是统一考试等级。
- **Age Group**：目录推荐，不是官方年龄评级。标签可重叠，按现有筛选器的精确成员匹配显式列出：适合成人的 8+ 应用仍需 Adult 才会出现在成人筛选中。4+ 补足低龄课程发现入口；低龄使用可由成人协助。特定小学课程不因年龄下限较低就自动推荐给成人。
- **Senior Friendly**：基于自定节奏、易理解操作及低持续操控要求的推荐，不是限制年长用户使用其他应用，也不是完整无障碍认证。三维实时操控不默认获得此标签。

## 最终标签

| 应用 | App Type | Cognitive Skills | Difficulty | Age Group |
| --- | --- | --- | --- | --- |
| FlashLearn | Learning, Tool | Memory, Language | Beginner, Intermediate, Advanced | 8+, 12+, Adult, Senior Friendly |
| Maths Quest | Game, Learning | Mathematics, Processing Speed | Beginner, Intermediate, Advanced | 4+, 8+, 12+ |
| XHerbert | Game, Learning | Logic, Reasoning, Spatial, Executive Function, Creativity | Beginner, Intermediate, Advanced | 12+, Adult |
| Word Search | Game | Focus, Attention, Language | Beginner, Intermediate, Advanced | 8+, 12+, Adult, Senior Friendly |
| Sudoku | Game | Logic, Reasoning | Beginner, Intermediate, Advanced | 8+, 12+, Adult, Senior Friendly |
| Chess | Game | Logic, Reasoning, Spatial, Executive Function, Decision Making | Beginner, Intermediate, Advanced | 8+, 12+, Adult, Senior Friendly |
| Gomoku | Game | Logic, Reasoning, Spatial, Decision Making | Beginner, Intermediate, Advanced | 8+, 12+, Adult, Senior Friendly |
| Jigsaw | Game | Spatial, Attention, Reasoning | Beginner, Intermediate | 8+, 12+, Adult, Senior Friendly |
| Uno | Game | Attention, Executive Function, Decision Making | Beginner, Intermediate, Advanced | 8+, 12+, Adult, Senior Friendly |
| Match-3 | Game | Spatial, Attention, Reasoning, Decision Making | Beginner, Intermediate, Advanced | 8+, 12+, Adult, Senior Friendly |
| BlockCraft | Game | Spatial, Creativity, Executive Function, Decision Making | Beginner, Intermediate, Advanced | 8+, 12+, Adult |
| Sky Scape | Game | Spatial, Focus, Attention, Decision Making | Beginner, Intermediate, Advanced | 8+, 12+, Adult |
| TalkDrill | Tool, Learning | Language, Memory, Focus | Beginner, Intermediate, Advanced | 12+, Adult |
| Type Orbit | Learning, Tool | Processing Speed, Focus, Attention, Language | Beginner, Intermediate, Advanced | 8+, 12+, Adult, Senior Friendly |
| Party Nest | Tool | Executive Function | Beginner | Adult |
| Metronome | Tool, Learning | Focus, Attention | Beginner, Intermediate, Advanced | 8+, 12+, Adult, Senior Friendly |
| 山河万象 · Land of Endless Stories | Game | Spatial, Reasoning, Creativity, Executive Function, Decision Making | Intermediate, Advanced | 12+, Adult |

## 逐项依据

八个 GitHub Pages 应用的线上 HTML 与本地 `index.html` 逐字节一致。其余应用使用本地源码/产品文档，并检查公开页面。下列源码链接固定到本次核验的本地 HEAD；不把本地版本等同于未经比对的线上构建。

| 应用 | 核验依据与调整理由 |
| --- | --- |
| FlashLearn | [源码/文档](https://github.com/victorunique/flashlearn/blob/4384e1926a3be4b2e67ce87e07d8873d979674b6/index.html)：自定义 JSON 词卡、语音与 Repeat/Hard/Good/Easy 间隔复习；难度取决于学习内容，补充 Advanced。记忆、语言和原类型/年龄保留。 |
| Maths Quest | [源码/文档](https://github.com/victorunique/maths_quest/blob/da76e1869f5b6e7fa06f8d1500c0b52168d60b16/README.md)：明确面向爱尔兰 4–12 岁小学课程；四个阶段、Focus 与 Blitz 支持现有数学/处理速度及多档难度。新增 4+；12+ 保留以覆盖课程上端的 12 岁学生，不表示中学课程。 |
| XHerbert | [源码/文档](https://github.com/victorunique/herbert/blob/8f2614bd6e4ae6181c2f8941892094674a728ff9/src/content/tutorialLessons.ts)：基础移动教程到过程/递归压缩及关卡创作支持三档难度；路径、朝向和网格规划补充 Spatial。保留 Game/Learning、12+/Adult。 |
| Word Search | [源码/文档](https://github.com/victorunique/word_search/blob/771b0106bd2e1773fc1a8b49a7788b9049d7f15c/index.html)：8×8 Easy 到 15×15 Expert，补充 Advanced；找词直接涉及视觉注意与语言。补齐 12+/Adult，保留低压力自定节奏的 Senior Friendly。 |
| Sudoku | [源码/文档](https://github.com/victorunique/sudoku/blob/5a2f9c0a590f0332e94c2909987709415bc3af20/index.html)：10 级棋盘，首关仅挖去 28 格且每局有 10 次提示；补充 Beginner 和 8+。数字是逻辑符号，不添加 Mathematics。 |
| Chess | [源码/文档](https://github.com/victorunique/chess/blob/5e1bc4e8222bba5598cd75ae79d2f430e4d2a762/index.html)：实际有 Easy/Normal/Hard AI 与合法走法提示；补充 Beginner/Intermediate、Reasoning/Spatial 和 8+/Senior Friendly；无棋钟限制，战略规划标签保留。 |
| Gomoku | [源码/文档](https://github.com/victorunique/gomoku/blob/c5fa6c8055d41bc2c618ae2affc3736a8a5bf883/index.html)：Easy/Normal/Hard 三档 AI；补充 Advanced、12+/Adult。技能改为连线推理、空间识别和攻防决策，替代过于泛化的 Focus/Attention。 |
| Jigsaw | [源码/文档](https://github.com/victorunique/jigsaw/blob/927fd42a57e015411253b4f330a899fa7cb449f6/index.html)：9–25 片、拖动吸附，计时器只记录用时；保留 Beginner/Intermediate，不把小拼图夸大为 Advanced。重组既定图片主要是 Spatial/Attention/Reasoning，去除 Creativity；补齐 12+/Adult。 |
| Uno | [源码/文档](https://github.com/victorunique/uno/blob/8850b269a6c3b3054aef0f840cd93fca1db15d88/index.html)：Easy/Normal/Difficult AI，策略从随机出牌到颜色/行动牌选择；补齐 Intermediate/Advanced、12+/Adult。玩家回合无倒计时，AI 思考延迟不等于速度训练；简介也同步去除速度训练表述；改为 Attention/Executive Function/Decision Making，保留自定节奏的 Senior Friendly。 |
| Match-3 | [源码/文档](https://github.com/victorunique/match-3/blob/fa3cc393d5c00b10ff3e22e8c9160b819a5a89ed/index.html)：关卡限制 moves，而非倒计时；第三关明确标为 Advanced。用 Reasoning/Decision Making 替代 Processing Speed，补齐 Advanced 和 12+/Adult。 |
| BlockCraft | [源码/文档](https://github.com/victorunique/block_craft/blob/82c727c4d601a7517b3771c6982f62d41163c875/src/config/constants.ts)：easy/medium/hard 明确调节怪物、资源与饥饿；建造、合成和生存规划更直接对应 Executive Function，替换泛化 Logic。保留三档难度和 8+/12+/Adult。 |
| Sky Scape | [源码/文档](https://github.com/availlogic/sky_scape/blob/d6685774e91c0a42a449c03e65558bba3581a907/src/physics/FPVPhysicsEngine.ts)：键鼠/触屏采用辅助飞行，相比之下实体控制器采用 ACRO 物理，故保留三档难度、空间/注意/决策及 Game。持续三维运动和多轴控制不足以支持无条件 Senior Friendly，移除此推荐标签。 |
| TalkDrill | [源码/文档](https://github.com/availlogic/talkdrill/blob/d9511a7dcf7cd4cd15d948bbef1b3837f15e114e/README.md)：外语影子跟读、A–B 循环、0.5–1.5× 速度与自选语料；Language/Memory/Focus、Learning/Tool、三档难度、12+/Adult 均保留。 |
| Type Orbit | [源码/文档](https://github.com/victorunique/type-orbit/blob/0a0bf19779fe3fe267f18d735ba90293b8471ee5/README.md)：英/中输入练习，Passage/Time/Focus/Custom，准确率和速度反馈；四类技能、Learning/Tool、三档难度与原年龄标签均保留。Senior Friendly 指可选无倒计时练习，不表示所有速度挑战都合适。 |
| Party Nest | [源码/文档](https://github.com/victorunique/party-nest/blob/acdfc68f1b6a0721e2606271799a49613db5f2a4/README.md)：操作者是家长/组织者，不是被邀请的孩子：保留 Tool、Beginner、Adult。保留组织计划所支持的 Executive Function，移除普通表单选项不足以支持的 Decision Making。 |
| Metronome | [源码/文档](https://github.com/victorunique/metronome/blob/292876acf1d8f2de37c09711c504b3606abbd2ff/README.md)：基础节拍、速度设置到双轨复节奏；保留 Tool/Learning、Focus/Attention、三档难度及全部现有年龄标签。BPM 是节奏速度，不等同 Processing Speed。 |
| 山河万象 · Land of Endless Stories | [源码/文档](https://github.com/victorunique/land-of-endless-stories/blob/78cb8f2f600a7d6df39baa04d4c878f26a4eecee/docs/USER-MANUAL.md)：营造、劳动分工、资源与空间规划，游历和共享历史；列为 Game，核心技能为 Spatial/Reasoning/Creativity/Executive Function/Decision Making。多系统管理且有生存、伤病与死亡，目录建议 Intermediate/Advanced、12+/Adult；唐风背景本身不足以标为 Learning。 |

## 公网页面检查范围

- FlashLearn、Word Search、Sudoku、Chess、Gomoku、Jigsaw、Uno、Match-3：HTTP 200，已与本地 HTML 比对一致。
- Maths Quest、XHerbert、TalkDrill、Type Orbit、Party Nest、Metronome：浏览器 HTTP 200，确认公开入口和可见模式；Party Nest 未进入需密码的管理页面，管理能力以本地源码/README 核验。
- BlockCraft：浏览器 HTTP 200，可见 New Game、Import Save 和 Settings；难度和玩法依据本地源码，未完成 3D 游戏全流程。
- Sky Scape：浏览器 HTTP 200，但此自动化环境停留在 Preparing your flight；分类依据本地物理/控制实现，未声称线上飞行已验证。
- 山河万象：浏览器 HTTP 200，实际执行生成世界、选址、进入营地、分工矩阵、交接自治和进入游历。

## 新条目与截图

- 目录详情：`/apps/land-of-endless-stories`；名称同时包含中文和英文，支持两种名称搜索。
- [启动游戏](https://loes.maxithome.com/) · [GitHub 仓库](https://github.com/victorunique/land-of-endless-stories)。
- 三张 PNG 均于 2026-12-03 从公网游戏截取，1600×900，种子 `shanhe-wanxiang`，小世界 128×128，简体中文界面：
  1. `land-of-endless-stories-1.png`：世界生成与选址勘察。
  2. `land-of-endless-stories-2.png`：营地劳动力分工与居民地图。
  3. `land-of-endless-stories-3.png`：同一世界的游历操作。
- `public/icons/land-of-endless-stories.svg` 是新增的目录山川图标；目录卡片采用 Lucide Mountain，不将它冒充游戏官方标识。

## 验证

- 现有 Vitest：39/39 通过。
- TypeScript、Vite 与 SEO 预渲染构建通过，包含新详情路由。
- 浏览器验证通过：中英文名称搜索、跨维度筛选、4+ 筛选及全部年龄分组成员、启动/仓库链接、收藏持久化、三张截图加载与键盘切换、1440px/390px 明暗主题无横向溢出。
- 现有 Metronome E2E 回归通过。
