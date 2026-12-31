#!/usr/bin/env python3
"""Sync adrules + AdGuardSDNSFilter from loon-rule into Quantumult X lists."""
import os
import urllib.request

UA = (
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) "
    "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
)

SOURCES = [
    (
        "https://r.xuanj.workers.dev/loon-rule/main/rule/adrules.lsr",
        "rule/split/partA/adrules.list",
        "adrules",
        50000,
    ),
    (
        "https://r.xuanj.workers.dev/loon-rule/main/rule/AdGuardSDNSFilter.lsr",
        "rule/split/partA/AdGuardSDNSFilter.list",
        "AdGuardSDNSFilter",
        50000,
    ),
]

TYPE_MAP = {
    "DOMAIN-SUFFIX": "host-suffix",
    "DOMAIN": "host",
    "DOMAIN-KEYWORD": "host-keyword",
    "IP-CIDR": "ip-cidr",
    "IP-CIDR6": "ip6-cidr",
}


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=120) as resp:
        return resp.read().decode("utf-8", "ignore")


def convert(text):
    rules = []
    for line in text.splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        parts = [p.strip() for p in line.split(",")]
        if len(parts) < 2:
            continue
        qtype = TYPE_MAP.get(parts[0].upper())
        if not qtype:
            continue
        rules.append(f"{qtype}, {parts[1]}, proxy")
    return list(dict.fromkeys(rules))


def main():
    for url, path, name, min_count in SOURCES:
        rules = convert(fetch(url))
        assert len(rules) > min_count, (path, len(rules))
        head = (
            f"# {name} - Quantumult X 分流规则"
            "（转换自 loon-rule，策略引用时 force-policy 自选）\n"
        )
        content = head + "\n".join(rules) + "\n"
        os.makedirs(os.path.dirname(path), exist_ok=True)
        old = None
        if os.path.exists(path):
            with open(path, encoding="utf-8") as f:
                old = f.read()
        if old == content:
            print(f"{path}: unchanged ({len(rules)} rules)")
            continue
        with open(path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"{path}: wrote {len(rules)} rules")


if __name__ == "__main__":
    main()
