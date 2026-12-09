#!/usr/bin/env python3
"""Озвучка текстов и диалогов тем через Microsoft Edge TTS.

    python tools/make-audio.py --world karolina --level a1
    python tools/make-audio.py --world karolina --level a1 --dry-run
    python tools/make-audio.py --world travel --level a1 --dry-run   # только посчитать

index.html только читается. Берутся абзацы .storytext и реплики .dline
(ремарки .dline.stage пропускаются) тем указанного уровня: блоки своего мира
и общие (без data-world). Имена — публичные, из объекта WORLDS.
Голоса — tools/voices.json. Готовые файлы пропускаются по хешу
«голос + высота + текст», который лежит в audio/manifest.json.

Нужно: pip install edge-tts  (проверено на 7.4.2). Схема — design/audio-plan.md.
"""
import argparse
import asyncio
import hashlib
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AUDIO = ROOT / "audio"
MANIFEST = AUDIO / "manifest.json"
VOICES = Path(__file__).resolve().parent / "voices.json"

LEVELS = ("a1", "a2", "b1", "b2")
WORLDS = ("karolina", "travel")
BYTES_PER_SEC = 6000        # Edge TTS отдаёт mp3 48 кбит/с, моно
CHARS_PER_SEC = 14.5        # для оценки в --dry-run
TOKEN = re.compile(r"\{\{(\w+)(?:\.[^}]*)?\}\}")
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link",
        "meta", "source", "track", "wbr"}


class Topics(HTMLParser):
    """Собирает озвучиваемые куски тем: (тема, уровень, мир|shared, говорящий, текст)."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []     # (tag, attrs, классы)
        self.items = []
        self.cur = None     # кусок, который сейчас читаем
        self.in_speaker = False

    def handle_starttag(self, tag, attrs):
        if tag in VOID:
            if tag == "br" and self.cur:
                self.cur["text"] += " "
            return
        attrs = dict(attrs)
        classes = (attrs.get("class") or "").split()
        self.stack.append((tag, attrs, classes))
        if self.cur and "speaker" in classes:
            self.in_speaker = True
        is_text = tag == "p" and "storytext" in classes
        is_line = tag == "p" and "dline" in classes and "stage" not in classes
        if not (is_text or is_line):
            return
        screen = next(((a, c) for _, a, c in self.stack if "topic-screen" in c), None)
        if not screen or "test-screen" in screen[1] or not screen[0].get("data-tense"):
            return
        level = next((c for c in screen[1] if c in LEVELS), None)
        if not level:
            return
        world = next((a["data-world"] for _, a, _ in reversed(self.stack) if a.get("data-world")), "shared")
        self.cur = {"topic": screen[0]["data-tense"], "level": level, "world": world,
                    "kind": "line" if is_line else "text", "speaker": "", "text": "",
                    "depth": len(self.stack)}

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        # незакрытые <li>/<p> внутри — снимаем до своего открывающего тега
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                if "speaker" in self.stack[i][2]:
                    self.in_speaker = False
                del self.stack[i:]
                break
        if self.cur and len(self.stack) < self.cur["depth"]:
            self.cur.pop("depth")
            self.cur["text"] = " ".join(self.cur["text"].split())
            self.cur["speaker"] = " ".join(self.cur["speaker"].split()).rstrip(":")
            if self.cur["text"]:
                self.items.append(self.cur)
            self.cur = None

    def handle_data(self, data):
        if self.cur:
            self.cur["speaker" if self.in_speaker else "text"] += data


def public_names(html):
    """{мир: {токен: имя}} из объекта WORLDS. У travel имени героини нет — так задумано."""
    start = html.index("var WORLDS = {")
    block = html[start:html.index("var NAME_EN", start)]
    cut = block.index("travel: {")
    names = {}
    for world, part in (("karolina", block[:cut]), ("travel", block[cut:])):
        names[world] = dict(re.findall(r'\b(\w+):\s*\{en:"([^"]+)"', part))
        surname = re.search(r'\bsurname:"([^"]+)"', part)
        if surname:
            names[world]["surname"] = surname.group(1)
    if "hero" not in names["karolina"]:
        sys.exit("Не нашёл имена в WORLDS — изменилась разметка index.html?")
    return names


def plan(world, level):
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    names = public_names(html)[world]
    voices = json.loads(VOICES.read_text(encoding="utf-8"))
    parser = Topics()
    parser.feed(html)

    jobs, skipped, unknown, counter = [], [], set(), {}
    for it in parser.items:
        if it["level"] != level or it["world"] not in (world, "shared"):
            continue
        key = (it["world"], it["topic"])
        counter[key] = n = counter.get(key, 0) + 1
        rel = f'{it["world"]}/{level}/{it["topic"]}-{n}.mp3'

        tokens = TOKEN.findall(it["text"])
        missing = [t for t in tokens if t not in names]
        if missing:     # номер за куском сохраняется, файла просто нет
            skipped.append((rel, "нет публичного имени: " + ", ".join(sorted(set(missing)))))
            continue
        text = TOKEN.sub(lambda m: names[m.group(1)], it["text"])

        if it["kind"] == "text":
            role = voices["texts"]["shared" if it["world"] == "shared" else "own"]
        else:
            sp = it["speaker"]
            role = voices["topics"].get(it["topic"], {}).get(sp) or voices["speakers"].get(sp)
            if not role:
                unknown.add(f'{it["topic"]}: «{sp}»')
                role = voices["texts"]["shared"]
        voice = voices["roles"][role]
        pitch = voice.get("pitch", "+0Hz")
        digest = hashlib.sha1(f'{voice["voice"]}|{pitch}|{text}'.encode("utf-8")).hexdigest()[:12]
        jobs.append({"path": rel, "text": text, "voice": voice["voice"], "pitch": pitch,
                     "hash": digest, "names": sorted(set(tokens))})
    return jobs, skipped, sorted(unknown)


async def synth(job, sem):
    import edge_tts
    target = AUDIO / job["path"]
    target.parent.mkdir(parents=True, exist_ok=True)
    part = target.with_suffix(".part")
    async with sem:
        for attempt in range(5):
            try:
                await edge_tts.Communicate(job["text"], job["voice"], pitch=job["pitch"]).save(str(part))
                if part.stat().st_size == 0:
                    raise RuntimeError("пустой файл")
                part.replace(target)
                return True
            except Exception as e:      # сервис иногда рвёт соединение — повторяем
                if attempt == 4:
                    part.unlink(missing_ok=True)
                    print(f'  ОШИБКА {job["path"]}: {type(e).__name__}: {str(e)[:120]}')
                    return False
                await asyncio.sleep(3 * (attempt + 1))


def load_manifest():
    return json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.exists() else {}


def save_manifest(manifest):
    AUDIO.mkdir(exist_ok=True)
    body = ",\n".join(f"{json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}"
                      for k, v in sorted(manifest.items()))
    MANIFEST.write_text("{\n" + body + "\n}\n", encoding="utf-8", newline="\n")


async def main():
    ap = argparse.ArgumentParser(description="Озвучка тем через Edge TTS")
    ap.add_argument("--world", choices=WORLDS, required=True)
    ap.add_argument("--level", choices=LEVELS, required=True)
    ap.add_argument("--dry-run", action="store_true", help="только показать объём, ничего не писать")
    ap.add_argument("--force", action="store_true", help="переозвучить и готовые файлы")
    ap.add_argument("--jobs", type=int, default=3, help="одновременных запросов (по умолчанию 3)")
    args = ap.parse_args()

    jobs, skipped, unknown = plan(args.world, args.level)
    manifest = load_manifest()
    todo = [j for j in jobs
            if args.force or manifest.get(j["path"], {}).get("hash") != j["hash"]
            or not (AUDIO / j["path"]).exists()]

    chars = sum(len(j["text"]) for j in jobs)
    print(f"{args.world} {args.level}: кусков {len(jobs)}, знаков {chars}, "
          f"примерно {chars / CHARS_PER_SEC * BYTES_PER_SEC / 1e6:.1f} МБ; озвучить: {len(todo)}")
    if skipped:
        print(f"  пропущено {len(skipped)} (остаются браузерному голосу)")
    for u in unknown:
        print(f"  нет голоса для говорящего, взят дикторский — {u}")
    if args.dry_run:
        return 0

    sem = asyncio.Semaphore(args.jobs)

    async def run(job):
        if await synth(job, sem):
            manifest[job["path"]] = {k: job[k] for k in ("hash", "voice", "pitch", "names", "text")}
            return True
        return False

    results = await asyncio.gather(*(run(j) for j in todo))
    save_manifest(manifest)

    # файлы этого уровня, которым больше не соответствует ни один кусок
    wanted = {j["path"] for j in jobs}
    for bucket in (args.world, "shared"):
        for f in sorted((AUDIO / bucket / args.level).glob("*.mp3")):
            rel = f.relative_to(AUDIO).as_posix()
            if rel not in wanted:
                print(f"  лишний файл (текст удалён или сдвинулся): audio/{rel}")

    size = sum((AUDIO / j["path"]).stat().st_size for j in jobs if (AUDIO / j["path"]).exists())
    failed = results.count(False)
    print(f"готово: {len(todo) - failed} новых, {failed} с ошибкой; на диске {size / 1e6:.2f} МБ")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(asyncio.run(main()))
