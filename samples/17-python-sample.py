#!/usr/bin/env python3
"""批量汇总样例：读取 orders/*.xlsx，去重后按月汇总金额，输出汇总.xlsx。
用法：pip install pandas openpyxl 后 python3 17-python-sample.py
"""
from pathlib import Path
import pandas as pd

def main(folder="orders", out="汇总.xlsx"):
    files = sorted(Path(folder).glob("*.xlsx"))
    if not files:
        print("未找到 xlsx 文件，请把订单表放进 orders/"); return
    df = pd.concat([pd.read_excel(f) for f in files], ignore_index=True)
    before = len(df)
    df = df.drop_duplicates("单号")
    summary = df.groupby("月份")["金额"].sum().reset_index()
    summary.to_excel(out, index=False)
    print(f"读取 {len(files)} 个文件，{before} 行，去重后 {len(df)} 行，汇总 ¥{df['金额'].sum():,.2f} -> {out}")

if __name__ == "__main__":
    main()
