---
title: "给数据以秩序：我的 Python 工作流"
description: "从原始表格到可复现分析，一套不复杂但足够稳定的数据工作流。"
date: 2026-09-21
category: "技术"
tags: ["python", "pandas", "workflow", "data"]
cover: "/images/huaban-5660208809.webp"
coverAlt: "雪原上的角色插画"
accent: "blue"
---

我处理数据的原则只有一条：**让下个月的自己还能看懂。**

## 目录结构

```text
project/
├── data/
│   ├── raw/          # 只读，不修改
│   ├── interim/      # 清洗中间层
│   └── processed/    # 可分析数据
├── notebooks/        # 探索，不承担生产职责
├── src/
│   ├── clean.py
│   ├── features.py
│   └── analysis.py
└── reports/
```

## 三个习惯

1. **原始数据只读**。所有修改都写入新的层，保留回溯可能。
2. **函数化重复动作**。同一段清洗逻辑出现第三次时，就抽成函数。
3. **输出带日期和参数**。报告文件名里写清楚版本，避免「最终版_final_v2」。

```python
from pathlib import Path
import pandas as pd

RAW = Path("data/raw")
OUT = Path("data/processed")

def load(name: str) -> pd.DataFrame:
    return pd.read_csv(RAW / name, encoding="utf-8-sig")

def save(df: pd.DataFrame, name: str) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    df.to_parquet(OUT / f"{name}.parquet", index=False)
```

## 探索与生产的边界

Notebook 适合探索，但不适合长期运行。我的做法是：在 notebook 里确认逻辑，然后把它重写成 `src/` 下的函数，最后用一条命令跑完整流程。

> 可复现不是额外要求，而是分析本身的一部分。

## 一点工具推荐

- `polars`：数据量大时替换 pandas，速度明显；
- `duckdb`：直接查询 Parquet，少写很多胶水代码；
- `quartodoc` / `mkdocs`：把方法说明和结果放在一起；
- `pre-commit`：在提交前自动整理格式，减少低级错误。

工具会变，习惯不会。把流程写下来，比记住它更可靠。
