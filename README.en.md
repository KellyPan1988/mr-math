# Mr. Math

> A gamified math learning product for everyone from middle school to PhD — and genuinely fun to use.
> Current stage: **content first** (core library and bilingual reader are shipped; game layer and user research pending).

[中文版](README.md)

## What is here

```
Mr. Math/
├── 游戏设计文档_GDD.md        # Full design doc (15 sections, Chinese)
├── 讨论记录与决策日志.md      # Decision log and open questions (Chinese)
├── 情绪轴问卷.md              # Emotion-axis questionnaire (draft, not field-tested)
├── 用户访谈提纲.md            # Interview guide (draft, not field-tested)
├── 竞品情绪审计.md            # Competitor emotion audit (completed, awaiting validation)
├── index.html                 # Bilingual reader — open by double-click, works on mobile
├── add-concept.html           # No-code concept authoring tool → downloads user-concepts.js
├── content/
│   ├── concepts.js            # Core data: 184 concepts, 7 subjects, 24 courses, 7 lenses, 17 bilingual diagrams (34 SVG variants)
│   ├── courses-*.js           # 14 course extension files (168 concepts)
│   └── user-concepts.js       # User-created concepts (empty placeholder)
├── scripts/validate.js        # Data integrity check (run with `npm run validate`)
├── package.json               # Scripts only — zero runtime dependencies
├── LICENSE                    # MIT, code only
├── LICENSE-CONTENT.md         # CC BY-NC-SA 4.0, content only
└── slice_derivative.html      # Old Three.js 3D probe (reference only, not current product)
```

## Use it now

1. Double-click `index.html` (or drag it into a browser). No server, no build step.
2. Switch **中文 / English** at the top right. Filter by level, subject domain, course, or industry lens.
3. Pick a concept from the left rail → nine-step explanation on the right (core / formal / analogy / derivation / examples / boundaries / Feynman / real-world applications / spaced review) plus an interactive diagram.

## Add content without code

Open `add-concept.html`, fill in the nine-step form, click "Download user-concepts.js", drop the file into `content/`, and refresh. No code changes needed.

Manual route: append a concept object to the appropriate `content/*.js` file — the reader renders it automatically. Do not edit the reader engine (`index.html`).

## Tech notes

- **Runtime today**: plain HTML + JavaScript, data mounted on `window.MRMATH_*`. The 3D probe uses Three.js.
- **Planned**: Godot 4 + GDScript for the game layer, with concepts moved to plain JSON so both web and Godot read the same source (see the GDD tech route).
- **Validation**: `npm run validate` checks concept count, duplicate IDs, required fields, subject/course/lens/diagram references, and script links in both HTML pages. Zero dependencies.

## Status (2026-12-16)

- Shipped: bilingual reader with 5 filters, **184 concepts** (zero duplicate IDs), 7 subject domains, 24 courses, 7 industry lenses, 17 bilingual diagrams (34 SVG variants), 6 interactive widget types, no-code authoring tool, Git version control.
- Completed this round: number theory 6→16, discrete math 7→17, logic 2→12 (30 new concepts).
- Decided: bilingual, content-first, audience middle school → PhD, game/content layer separation, Godot + web slice tech route, revenue guardrails.
- In research: emotional tone — audit done, no real-user testing yet; GDD §15 remains open.
- Not started: fishing mini-game, 3D scenes, Godot migration.

## License

Code: MIT. Concept data, design docs and research materials: CC BY-NC-SA 4.0 (non-commercial only; commercial use requires separate written permission). Third-party resources keep their original licenses — see `LICENSE-CONTENT.md`.
