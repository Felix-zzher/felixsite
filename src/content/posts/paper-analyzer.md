---
title: "Paper Analyzer：用 DeepSeek API 拆解论文"
description: "一个把 PDF 论文变成结构化阅读卡片的小工具：问题、方法、数据、结论与局限。"
date: 2026-08-15
category: "项目作品"
tags: ["project", "llm", "python", "research"]
cover: "/images/huaban-6060920495.webp"
coverAlt: "橙色调的行军插画"
accent: "orange"
---

读论文最耗时的部分，往往不是理解，而是**在几十页 PDF 里反复确认一句话到底在哪**。Paper Analyzer 想解决的就是这件事。

## 目标

输入一篇论文，输出一张结构化卡片：

- 研究问题；
- 数据与方法；
- 核心结论；
- 局限与可复用点；
- 原文证据位置。

## 技术路径

```text
PDF → 文本抽取 → 章节切分 → LLM 结构化抽取 → 校验 → 卡片
```

使用 `pymupdf` 做文本抽取，按标题层级切分章节；调用 DeepSeek API 时要求返回严格 JSON；最后用 Pydantic 校验字段，缺失时回退到人工补全。

```python
from pydantic import BaseModel, Field

class PaperCard(BaseModel):
    question: str = Field(description="论文试图回答的核心问题")
    method: str
    data: str
    findings: list[str]
    limitations: list[str]
    evidence: list[str]
```

## 设计取舍

- **不追求全自动**：工具只负责把信息摆到桌面上，判断仍然由人完成；
- **保留证据**：每个结论都要求附带原文片段，降低幻觉；
- **卡片优于摘要**：摘要会抹平结构，卡片保留了研究的骨架。

## 下一步

接入本地向量库，让多篇论文之间可以互相引用；再做一个「研究地图」，把同一问题下的不同方法放在一起比较。

> 工具的价值不是替你阅读，而是让你把注意力放在真正需要判断的地方。
