#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
精选配色生成器 —— 按「类别 × 数量」产出默认选取的配色方案（6/9/12/24/36/48 色）。

方法（可复现、无随机）：
  1. 在 OKLCh 感知均匀色彩空间中，把候选色按色相划分为 8 个「色族」：
     底（浅中性）/ 主·蓝 / 辅·青 / 辅·绿 / 辅·黄 / 辅·紫 / 点·红 / 墨（深中性）。
  2. 每个色族有一个锚点色（经典色名）。族内按「明度阶梯」扩充：在锚点色相 ±Δh 内，
     依次寻找目标明度/彩度上的最佳色，且与已选色保持 ΔE 间距，避免近似重复；
     因而同族颜色是同一调性下的浅—中—深层次，而非杂色拼盘。
  3. 每套数量 N 规定各族名额（底/主/辅/点/墨 的角色层次）；N 越大名额越多且严格包含小套，
     即 6 ⊂ 9 ⊂ 12 ⊂ 24 ⊂ 36 ⊂ 48，同一套配色逐级扩写。
  4. 中国色取「核心色谱 526」；日本色取 250 全量；「全部」为两者并集。

用法： python curate_palettes.py   → 写出 palettes.json，并重建 palette.html 等产物
"""
import json
import math
import pathlib

LIB = pathlib.Path(__file__).resolve().parent


# ---------------------------------------------------------------- 色彩空间
def _lin(v):
    v /= 255.0
    return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4


def oklch(rgb):
    r, g, b = (_lin(x) for x in rgb)
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l_, m_, s_ = (x ** (1 / 3) if x > 0 else -((-x) ** (1 / 3)) for x in (l, m, s))
    L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_
    a = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_
    bb = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_
    return L, a, bb, math.hypot(a, bb), math.degrees(math.atan2(bb, a)) % 360


def dist(p, q):
    return math.sqrt((p[0] - q[0]) ** 2 * 1.15 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2)


# ---------------------------------------------------------------- 色族与规则
FAMILIES = ["base", "blue", "teal", "green", "yellow", "purple", "red", "ink"]
ROLE_OF = {"base": "底", "blue": "主", "teal": "辅", "green": "辅",
           "yellow": "辅", "purple": "辅", "red": "点", "ink": "墨"}
ROLE_NAME = {"底": "底色", "主": "主色", "辅": "辅色", "点": "点缀", "墨": "墨色"}

# 色相弧（仅决定候选归属，OKLCh hue°；红色弧尾 420 表示环回 60°）
HUE_ARC = {
    "blue": (222, 284),
    "teal": (183, 222),
    "green": (120, 183),
    "yellow": (60, 120),
    "purple": (284, 351),
    "red": (351, 420),
}

# 各族可用的明度 / 彩度 / 色相容差与明度阶梯（相对锚点 L0 的偏移，按优先级排列）
FAM_RULE = {
    "base":   {"L": (0.78, 0.995), "C": (0.0, 0.030), "dh": 999,
               "offsets": [-0.06, -0.12, -0.02, -0.09, -0.15, 0.0, -0.04, -0.18]},
    "ink":    {"L": (0.10, 0.34), "C": (0.0, 0.050), "dh": 999,
               "offsets": [0.19, 0.12, 0.26, 0.06, 0.30, 0.02, 0.15, 0.22]},
    "blue":   {"L": (0.28, 0.90), "C": (0.055, 0.24), "dh": 22,
               "offsets": [0.22, -0.17, 0.10, -0.10, 0.30, 0.04, -0.24, 0.16, -0.05, 0.26]},
    "teal":   {"L": (0.28, 0.90), "C": (0.050, 0.24), "dh": 20,
               "offsets": [-0.14, 0.11, -0.26, -0.05, 0.20, 0.05, -0.34, 0.14, -0.19, 0.27]},
    "green":  {"L": (0.28, 0.90), "C": (0.060, 0.24), "dh": 22,
               "offsets": [-0.12, 0.14, -0.24, -0.04, 0.22, 0.06, -0.32, 0.10, -0.17, 0.28]},
    "yellow": {"L": (0.30, 0.93), "C": (0.080, 0.24), "dh": 20,
               "offsets": [-0.10, -0.20, 0.06, 0.12, -0.32, -0.15, 0.03, -0.40, 0.18, -0.06]},
    "purple": {"L": (0.25, 0.88), "C": (0.050, 0.24), "dh": 22,
               "offsets": [0.14, -0.12, 0.26, -0.20, 0.06, 0.32, -0.05, 0.19, -0.28, 0.10]},
    "red":    {"L": (0.28, 0.92), "C": (0.070, 0.26), "dh": 22,
               "offsets": [-0.12, -0.24, 0.10, 0.20, -0.34, -0.06, 0.15, 0.02, -0.20, 0.28]},
}

SPEC = {
    "cn": {
        "label": "中国色",
        "note": "月白为纸、靛青立骨、石绿与竹绿铺陈青翠、藤黄提暖、朱红点睛、钢蓝收墨；冷色同族渐变，暖色互补破局。",
        "anchors": {"base": "月白", "blue": "靛青", "teal": "石绿", "green": "竹绿",
                    "yellow": "藤黄", "purple": "青莲", "red": "朱红", "ink": "钢蓝"},
        "counts": {
            6:  [1, 1, 1, 0, 1, 0, 1, 1],
            9:  [1, 2, 2, 1, 1, 0, 1, 1],
            12: [1, 2, 2, 2, 2, 0, 2, 1],
            24: [2, 3, 3, 3, 5, 1, 4, 3],
            36: [3, 5, 4, 5, 7, 2, 7, 3],
            48: [4, 6, 6, 8, 9, 4, 8, 3],
        },
    },
    "jp": {
        "label": "日本传统色",
        "note": "胡粉作底、瑠璃立骨、若竹与浅葱铺青绿、山吹提暖、紅作一点、墨色收束；蓝绿同调，绯红破色。",
        "anchors": {"base": "胡粉", "blue": "瑠璃", "teal": "浅葱", "green": "若竹",
                    "yellow": "山吹", "purple": "菖蒲", "red": "紅", "ink": "墨"},
        "counts": {
            6:  [1, 1, 0, 1, 1, 0, 1, 1],
            9:  [1, 2, 0, 2, 1, 0, 2, 1],
            12: [1, 2, 1, 2, 2, 0, 3, 1],
            24: [3, 4, 2, 3, 4, 1, 5, 2],
            36: [3, 5, 3, 4, 7, 2, 9, 3],
            48: [3, 7, 5, 7, 8, 4, 11, 3],
        },
    },
    "all": {
        "label": "中日合璧",
        "note": "取两国经典色合为一炉：月白（中）为底、瑠璃（日）立骨、石绿（中）与若竹（日）接青绿、山吹（日）提暖、朱红（中）点睛、墨（日）收束。",
        "anchors": {"base": "月白", "blue": "瑠璃", "teal": "石绿", "green": "若竹",
                    "yellow": "山吹", "purple": "青莲", "red": "朱红", "ink": "墨"},
        "counts": {
            6:  [1, 1, 1, 0, 1, 0, 1, 1],
            9:  [1, 2, 2, 1, 1, 0, 1, 1],
            12: [1, 2, 2, 2, 2, 0, 2, 1],
            24: [2, 3, 3, 3, 5, 1, 4, 3],
            36: [3, 5, 5, 5, 6, 2, 7, 3],
            48: [4, 7, 7, 7, 8, 4, 8, 3],
        },
    },
}

SIZES = [6, 9, 12, 24, 36, 48]
MIN_SEP = 0.050   # 全局相邻色的最小 ΔEok（严格）
RELAX_SEP = 0.036  # 名额不足时的放宽间距（仍排除近似重复）


def in_arc(h, lo, hi):
    if hi <= 360:
        return lo <= h < hi
    return h >= lo or h < hi - 360


def pool_for(key, cn, jp):
    if key == "cn":
        rows = [(c, "cn") for c in cn if c["tier"] == "core"]
    elif key == "jp":
        rows = [(c, "jp") for c in jp]
    else:
        rows = [(c, "cn") for c in cn if c["tier"] == "core"] + [(c, "jp") for c in jp]
    out = []
    for c, origin in rows:
        L, a, b, C, h = oklch(c["rgb"])
        out.append({"name": c["name"], "hex": c["hex"], "origin": origin,
                    "core": c.get("tier") == "core", "L": L, "a": a, "b": b, "C": C, "h": h})
    return out


def classify(c):
    """把候选色归入色族；不合适的（中灰、过浅/过暗的彩色等）返回 None。"""
    L, C, h = c["L"], c["C"], c["h"]
    if C < 0.032:
        if L >= 0.78:
            return "base"
        if L <= 0.33:
            return "ink"
        return None
    if L <= 0.33 and C < 0.050:
        return "ink"
    if C < 0.050 or L < 0.24 or L > 0.94:
        return None
    for fam in ("blue", "teal", "green", "yellow", "purple", "red"):
        if in_arc(h, *HUE_ARC[fam]):
            return fam
    return None


def build_family_list(bucket, anchor, cap, used, rule):
    """按明度阶梯为色族补足成员：先以 MIN_SEP 全局间距挑选，不足时放宽到 RELAX_SEP。"""
    chosen = [anchor]
    L0, C0, h0 = anchor["L"], anchor["C"], anchor["h"]
    Llo, Lhi = rule["L"]
    Clo, Chi = rule["C"]
    dhmax = rule["dh"]
    neutral = dhmax > 180

    for minsep in (MIN_SEP, RELAX_SEP):
        while len(chosen) < cap:
            step = len(chosen)
            dL = rule["offsets"][(step - 1) % len(rule["offsets"])]
            Lt = min(max(L0 + dL, Llo), Lhi)
            if neutral:
                Ct = min(max(C0, Clo), Chi)
            else:
                Ct = C0 * (0.82 if dL > 0.08 else 1.08 if dL < -0.08 else 1.0)
                Ct = min(max(Ct, Clo), Chi)
            best, best_cost = None, 1e9
            for c in bucket:
                if c["name"] + c["hex"] in used:
                    continue
                if not (Llo <= c["L"] <= Lhi and Clo - 1e-9 <= c["C"] <= Chi + 1e-9):
                    continue
                dh = abs(((c["h"] - h0 + 180) % 360) - 180)
                if not neutral and dh > dhmax:
                    continue
                if any(dist((c["L"], c["a"], c["b"]), (x["L"], x["a"], x["b"])) < minsep for x in used_objs):
                    continue
                cost = 1.0 * abs(c["L"] - Lt) + 2.2 * abs(c["C"] - Ct) + (0.0 if neutral else 0.009 * dh)
                if c["core"] and c["origin"] == "cn":
                    cost -= 0.006
                if cost < best_cost:
                    best, best_cost = c, cost
            if best is None:
                break
            chosen.append(best)
            used.add(best["name"] + best["hex"])
            used_objs.append(best)
        if len(chosen) >= cap:
            break
    return chosen


used_objs = []


def build_category(key, cn, jp, verbose=False):
    spec = SPEC[key]
    pool = pool_for(key, cn, jp)
    buckets = {f: [] for f in FAMILIES}
    for c in pool:
        f = classify(c)
        if f:
            buckets[f].append(c)

    global used_objs
    used_objs = []
    used = set()
    families, anchors = {}, {}
    caps = {}
    for f in FAMILIES:
        caps[f] = max(spec["counts"][n][FAMILIES.index(f)] for n in SIZES)
        if caps[f] == 0:
            continue
        a = next(c for c in buckets[f] if c["name"] == spec["anchors"][f])
        anchors[f] = a
        families[f] = []
        used.add(a["name"] + a["hex"])
        used_objs.append(a)

    for f in FAMILIES:
        if f not in families:
            continue
        families[f] = build_family_list(buckets[f], anchors[f], caps[f], used, FAM_RULE[f])
        if verbose:
            print(" ", key, f, "cap", caps[f], "got", len(families[f]),
                  [c["name"] for c in families[f]])

    palettes = {}
    for n in SIZES:
        cs = spec["counts"][n]
        assert sum(cs) == n, (key, n, sum(cs))
        out = []
        for f, cnt in zip(FAMILIES, cs):
            if cnt > len(families[f]):
                raise SystemExit(f"[{key} {n}] 色族 {f} 需要 {cnt} 个，仅有 {len(families[f])} 个可用：{[c['name'] for c in families[f]]}")
            for c in families[f][:cnt]:
                out.append({"name": c["name"], "hex": c["hex"], "role": ROLE_OF[f],
                            "family": f, "origin": c["origin"]})
        assert len(out) == n, (key, n, len(out))
        palettes[str(n)] = out
    return {"label": spec["label"], "note": spec["note"], "palettes": palettes}


def main():
    cn = json.loads((LIB / "zhongguo-colors.json").read_text(encoding="utf-8"))["colors"]
    jp = json.loads((LIB / "nippon-colors.json").read_text(encoding="utf-8"))["colors"]
    result = {
        "meta": {
            "generated": "",
            "sizes": SIZES,
            "method": "OKLCh 色相分族 + 族内明度阶梯取样 + 底/主/辅/点/墨角色名额；同类别下小套严格包含于大套",
            "roles": ROLE_NAME,
        },
        "categories": {k: build_category(k, cn, jp) for k in ("cn", "jp", "all")},
    }
    (LIB / "palettes.json").write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")

    for key in ("cn", "jp", "all"):
        print("=" * 12, key, result["categories"][key]["label"])
        for n in SIZES:
            pal = result["categories"][key]["palettes"][str(n)]
            print(f"-- {n}: " + " ".join(f"{c['name']}[{c['role']}]{c['hex']}" for c in pal[:16]) +
                  (" …(+%d)" % (len(pal) - 16) if len(pal) > 16 else ""))



if __name__ == "__main__":
    main()
