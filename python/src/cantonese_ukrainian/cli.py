from __future__ import annotations

import argparse
import json
import sys

from .text import transcribe_cantonese_text


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog="cantonese-ukrainian",
        description="Гонконгська кантонська → Jyutping → IPA → українська практична пропозиція.",
    )
    parser.add_argument("text", nargs="?", help="Текст гонконгською кантонською; якщо пропущено — читається stdin.")
    parser.add_argument("--json", action="store_true", help="Вивести повний структурований результат JSON.")
    parser.add_argument("--show-intermediates", action="store_true", help="Показати Jyutping, IPA та українську пропозицію.")
    args = parser.parse_args(argv)

    source = args.text if args.text is not None else sys.stdin.read()
    try:
        result = transcribe_cantonese_text(source)
    except (TypeError, ValueError) as error:
        print(f"Помилка кантонського перетворення: {error}", file=sys.stderr)
        return 2

    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
    elif args.show_intermediates:
        print(f"Jyutping: {result['jyutping']}")
        print(f"IPA: {result['ipa']}")
        print(f"Українська пропозиція: {result['ukrainian']}")
    else:
        print(result["ukrainian"])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
