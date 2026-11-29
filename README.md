# The World in One Day

A newspaper front page collecting 27 world news stories from Sunday, 29 November 2026 — three main stories, 24 body stories, eight sections, twelve regions.

[![make.fun](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/Liuxinguyu/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/Liuxinguyu/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129)

The front page is built from a single data table that drives the body, the
world map and the UTC timeline, so all three carry the same 27 story numbers.
Its lead story is Spain's Sánchez calling Feijóo to concede (call about 22:40 Madrid time). The map marks all 12 regions (A–L) with the 27 numbered stories;
the timeline buckets them by UTC hour, with 17 stories listed as
date-confirmed where no exact time could be verified. Eleven hand-drawn
two-colour line illustrations appear in the body (the D01 ballot-box icon
is not shown in v3.2). Every story was checked
against at least two independent sources for 29 November 2026, local date
and UTC date — see [SOURCES.md](SOURCES.md).

Run with Node 22 to validate the bundled PNG and write it to the output directory.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The page is rendered by hand-written HTML in `../build/render-v3.html`
(`../build/shot-v3.mjs` screenshots it at 1024×1024 and checks the three
number sets match). See the reporting credits in [SOURCES.md](SOURCES.md).
