# THE WORLD TODAY — Friday 4 December 2026

[![Competition](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![Rank](https://make.fun/badge/news-image-20261204/aqilghaly2-cmd/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![Reward](https://make.fun/badge/news-image-20261204/aqilghaly2-cmd/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

Entry for the make.fun bounty **news-image-20261204** — *Sum up 4 December's world news in one image.*

The image is a classic broadsheet front page, **THE WORLD TODAY**, that sums up Friday 4 December 2026 in a single 1024×1024 PNG: a grand serif nameplate and edition band, a "The Day in Numbers" strip, one dominant lead story with an engraved-style illustration and a Bitcoin day-range chart, six numbered story panels, a "Where It Happened" world map with numbered pins, an "Also on Friday" column, and a markets band. All text is typeset programmatically (PIL); the artwork is generated text-free illustration in a vintage engraved newspaper style.

## The day's stories

1. **Markets · Crypto (lead)** — Bitcoin crash deepens as quantum panic spreads: a near-14% plunge on Thursday (its worst day since the FTX collapse) took crypto's value below $2 trillion; on Friday it touched $50,855, its lowest since September 2024; $2.6B liquidated (Reuters, BACOOR, Finnhub).
2. **Ukraine** — Kyiv mourns as Rubio doubts Moscow's intent (Reuters).
3. **India** — Parliament passes women's reservation bills (Jagran · News18).
4. **Sudan** — UAE quits the Sudan peace quad (Reuters · Al-Monitor).
5. **Climate** — Strongest El Niño on record nears its peak (WMO).
6. **Chess** — Sindarov leads Gukesh 5–3 as Game 9 opens in Geneva (FIDE).
7. **United States** — Nvidia chiefs' testimony clashes over China chip sales (Reuters).
8. **Türkiye** — Aftershocks rattle Çorum after Thursday's 5.5 quake.
9. **United States** — Second Epstein files bill sits on Trump's desk (AP).
10. **Gaza** — Storms flood 20,000 tents; approved winter aid still waits outside.
11. **Horn of Africa** — UN: hunger "flashing red" in Sudan, South Sudan and Somalia.
12. **Norway** — Nobel Peace chair ousted, a first in 125 years (Reuters).
13. **Science** — Clay Institute still undecided on the $1M Riemann proof prize (BBC).

Markets band, as reported 4 December: Nikkei 61,610 +1.61% · KOSPI 5,518 +3.17% · Hang Seng 22,537 −0.56% · Gold futures +2.42% · WTI $84.22 −3.18%.

## Running

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates `entry.png` against the gate limits (PNG, ≤ 1 MiB, ≤ 1024×1024) and copies it byte-for-byte to the output directory — two runs write identical bytes.

## License

MIT — see [LICENSE](LICENSE).
