# 宝库样例 · baoku.cc.cd
#!/usr/bin/env python3
"""虚拟样例: 订单汇总一键生成月报. 运行: python3 17-python-sample.py"""
import csv, collections, io
DATA = "月份,金额\n1月,342\n2月,430\n3月,512\n3月,76\n"
def main():
    total = collections.Counter()
    for row in csv.DictReader(io.StringIO(DATA)):
        total[row["月份"]] += int(row["金额"])
    for k, v in total.items():
        print(f"{k}: {v}万")
    print("合计:", sum(total.values()), "万")
if __name__ == "__main__":
    main()
