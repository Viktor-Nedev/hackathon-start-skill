# Immersive World — skill за илюстровани, анимирани уебсайтове

Skill (набор от инструкции + шаблон + инструменти) за AI агент, който изгражда уебсайтове
в стила на **tamudatathon.com** и **hackthehill.com** и на наградените сайтове от **awwwards.com**:
целият сайт е един илюстриран свят, през който потребителят „върви“ със скрола —
паралакс слоеве, жива анимация, интерактивни „играчки“ и премиум движение.

![Hero](docs/preview-hero.jpg)

| Програма (хоризонтален скрол) | Компасът се завърта | Финал — нощ |
|---|---|---|
| ![Schedule](docs/preview-schedule.jpg) | ![Wheel](docs/preview-wheel.jpg) | ![Finale](docs/preview-finale.jpg) |

> Снимките са от демо шаблона **само с векторни заместители**. Когато добавите генерираните
> изображения, те автоматично заменят заместителите.

## Какво има вътре

```
immersive-world/                 ← самият skill (копира се в папката със skills на агента)
├── SKILL.md                     ← работен процес в 6 фази + задължителни правила
├── references/
│   ├── design-dna.md            ← разбор на референтните сайтове (цветове, шрифтове, анимации)
│   ├── themes.md                ← каталог с 10 теми + метод „обект за всеки UI елемент“
│   ├── image-prompts.md         ← как се пишат промптове за изображенията (style anchor, chroma фон)
│   ├── motion-cookbook.md       ← GSAP / ScrollTrigger / Lenis рецепти
│   └── quality-checklist.md     ← чеклист „ниво awwwards“
├── scripts/
│   └── remove_bg.py             ← маха лилавия/зеления фон, чисти ореола, режe, прави WebP
└── template/                    ← работещ Vite проект (демо тема „Basecamp“)
    ├── index.html
    ├── src/ (main.js, modules/, styles/)
    ├── public/assets/           ← тук отиват обработените изображения
    └── docs/
        ├── world-bible.md       ← пример за „библия на света“
        └── image-prompts.md     ← ГОТОВИТЕ ПРОМПТОВЕ за изображенията на демото
```

## Инсталиране на skill-а

Копирайте папката `immersive-world/` в директорията `skills/` на вашия агент
(личната папка със skills или `.<agent>/skills/` в конкретен проект). След това е достатъчно да
поискате например: *„Направи ми сайт за хакатон в стила на tamudatathon.com“*.

## Стартиране на шаблона

```bash
cd immersive-world/template
npm install
npm run dev      # http://localhost:5173
npm run build    # продукционна версия в dist/
```

## Изображенията — промптове и изрязване на фона

1. Отворете [`immersive-world/template/docs/image-prompts.md`](immersive-world/template/docs/image-prompts.md) —
   там има таблица с всички нужни изображения (имена, размери, къде се ползват) и готов промпт за всяко.
2. Генерирайте ги (Midjourney, ChatGPT, Gemini, Ideogram, Flux…). Обектите се генерират върху
   **плътен лилав фон `#8000FF`** (или **зелен `#00FF00`**, ако самият обект е лилав).
3. Сложете файловете в `immersive-world/template/art-raw/` и изпълнете:

```bash
pip install pillow numpy
```

```bash
cd immersive-world/template
python3 ../scripts/remove_bg.py art-raw/sky.png --out public/assets/scene --no-key --webp --max 2560 --manifest public/assets/manifest.json
python3 ../scripts/remove_bg.py art-raw/mountains-far.png art-raw/mountains-mid.png art-raw/hills-near.png art-raw/foreground-camp.png --out public/assets/scene --no-trim --webp --max 2912 --manifest public/assets/manifest.json
python3 ../scripts/remove_bg.py art-raw/cloud-*.png --out public/assets/props --webp --manifest public/assets/manifest.json
```

Скриптът сам открива цвета на фона, прави мек ръб, маха цветния ореол (despill), изрязва празното
пространство и записва PNG + WebP. Сайтът зарежда само файловете от `manifest.json`.

## Техники в шаблона

- Слоест паралакс (скрол + мишка), залязващо слънце, сцена която се „закача“ (pin) при скрол
- Прелоудър с рисуващ се връх и брояч → кинематографично въвеждане на hero секцията
- Заглавия, разделени на букви/редове с маски (GSAP SplitText)
- Плавен скрол (Lenis), синхронизиран със ScrollTrigger
- Хоризонтална програма с „билети“ по пътека, кутии за спонсори, дървени табели със статистики
- Компас-колело, което избира категория; FAQ като фенери, които светват
- Смяна на цвета на страницата по секции, нощен финал със звезди и луна
- Персонализиран курсор, магнитни бутони, 3D tilt карти, grain текстура, marquee ленти
- Десетки евтини CSS loop анимации (облаци, птици, огън, искри, звезди…)
- `prefers-reduced-motion`, мобилна версия, семантичен HTML и достъпност

## Лиценз

MIT — вижте [LICENSE](LICENSE). Шрифтовете се ползват чрез Fontsource (SIL Open Font License).
