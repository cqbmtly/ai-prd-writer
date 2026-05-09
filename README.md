# AI PRD + 竞品分析 Agent

输入一句话产品描述，3分钟输出结构化 PRD + 竞品速览。

## Live Demo

打开 [index.html](./index.html) 即可使用（纯前端，无需后端）。

## 功能

- 4步 Agent 流水线：产品拆解 → 竞品搜索 → 差异化分析 → PRD 生成
- 竞品数据外部化：独立 JSON 文件，9大领域 35 个竞品
- 模糊输入兜底：信息不足时追问，不瞎编 PRD

## 使用方式

### 网页 Demo

```bash
# 直接双击 index.html，或用任意 HTTP 服务打开
python -m http.server 8080
```

### 提示词版（Cursor / Claude）

1. 打开 `agent-prompt.txt`，复制全部内容
2. 粘贴到 Cursor Chat / Claude 输入框
3. 在 `[用户输入]` 处填入产品描述

## 项目结构

```
├── index.html                # 可交互网页 Demo
├── competitors.json          # 竞品知识库（35个竞品，9大领域）
├── agent-prompt.txt          # Agent 提示词模板（可独立使用）
├── test-runner.js            # 自动化测试脚本
├── diagrams.html             # 架构图/流程图（Mermaid 渲染）
├── README.md
├── 1-PRD-lite-需求文档.md
├── 2-RUN-复现步骤.md
├── 3-EVAL-评估记录.md
├── 4-RETRO-复盘总结.md
├── 05-DESIGN-产品设计文档.md
├── 06-DEMO-面试讲述稿.md
└── 07-QNA-面试问答.md
```

## 技术栈

- 原生 HTML / CSS / JavaScript（零依赖）
- 外部 JSON 数据源（可替换为联网搜索 API）
- 关键词匹配（可升级为语义搜索 / Embedding）

## 评估结果

| 版本 | 通过率 | 样本数 |
|------|--------|--------|
| v0.1（Claude AI 版） | 10/10 (100%) | 10 |
| v0.2（网页关键词版） | 8/10 (80%) | 10 |

详见 [3-EVAL-评估记录.md](./3-EVAL-评估记录.md)

## 版本路线图

| 版本 | 内容 |
|------|------|
| v0.2 | 竞品数据外部化 + 网页 Demo |
| v0.3 | 扩充关键词库 |
| v0.4 | 接 Claude API 替代正则 |
| v1.0 | 接联网搜索 API |

## 三个项目演进

```
项目1（提示词工程）  →  单步提取，会议纪要→行动项
项目2（RAG）        →  检索+生成，游戏心理学知识顾问
项目3（Agent）      →  多步链，一句话→完整PRD+竞品分析  ← 本项目
```

## License

MIT
