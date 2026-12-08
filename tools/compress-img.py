#!/usr/bin/env python3
"""Исходники из design/illustrations/out/ -> assets/img/<id>.webp и <id>-640.webp.

Из корня репозитория:  python tools/compress-img.py [id ...]
Без аргументов — все картинки из таблицы SOURCES. Нужен Pillow.
Сцены — до 960 px по ширине, листы героев и карта — до 1600.
Перегенерировал картинку под тем же id — подними IMG_CACHE в sw.js.
"""
import glob
import os
import sys

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'design', 'illustrations', 'out')
DST = os.path.join(ROOT, 'assets', 'img')
# Рисунки мира travel лежат вне git: images/<папка>/out/. Имя папки здесь не пишем.
MOM = (glob.glob(os.path.join(ROOT, 'images', '*', 'out')) or [SRC])[0]

# id в приложении: (файл в out/, ширина полной версии)
SOURCES = {
    'scene-pharmacy': ('pharmacy.jfif', 960),
    'scene-football': ('football.jfif', 960),
    'scene-pool': ('swimming.jfif', 960),
    'scene-lake': ('mountains.jfif', 960),
    'scene-stables': ('horses.jfif', 960),
    'scene-office': ('office.jfif', 960),
    'scene-morning': ('morning home.jfif', 960),
    'scene-blackout': ('blackout.jfif', 960),
    'scene-fitness': ('fitness.jfif', 960),
    'scene-astana': ('astana.jfif', 960),
    'scene-newyear': ('new year.jfif', 960),
    'scene-client': ('client.jfif', 960),
    'scene-call': ('call.jfif', 960),
    'scene-alina-books': ('alina books.jfif', 960),
    'scene-august': ('august trip.jfif', 960),
    'scene-supermarket': ('supermarket.jfif', 960),
    'cast-karolina': ('cast-karolina.jpg', 1600),
    'cast-son': ('cast-son.jpg', 1600),
    'cast-daughter': ('cast-daughter.jpg', 1600),
    'world-map': ('map.jfif', 1600),
    'cast-mom-family': (os.path.join(MOM, 'whole family.jpeg'), 1600),
    'cast-mom-hero': (os.path.join(MOM, 'mom.jpeg'), 1600),
    'cast-mom-son1': (os.path.join(MOM, 'elder son.jpeg'), 1600),
    'cast-mom-son2': (os.path.join(MOM, 'younger son.jpeg'), 1600),
    'cast-mom-dau': (os.path.join(MOM, 'daughter.jpeg'), 1600),
    'cast-mom-gdau': (os.path.join(MOM, 'granddaughter.jpeg'), 1600),
    'cast-mom-gson': (os.path.join(MOM, 'grandson.jpeg'), 1600),
    'cast-mom-nb': (os.path.join(MOM, 'cast-mom-vera.png'), 1600),
}


def save(im, width, path):
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(path, 'WEBP', quality=74, method=6)
    print('%-28s %4dx%-4d %4d KB' % (os.path.basename(path), im.width, im.height,
                                   os.path.getsize(path) // 1024))


def main(ids):
    os.makedirs(DST, exist_ok=True)
    for i in ids or SOURCES:
        name, width = SOURCES[i]
        im = Image.open(os.path.join(SRC, name)).convert('RGB')
        save(im, width, os.path.join(DST, i + '.webp'))
        save(im, 640, os.path.join(DST, i + '-640.webp'))


if __name__ == '__main__':
    main(sys.argv[1:])
