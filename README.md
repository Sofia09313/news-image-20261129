# The World in One Page — Sunday, 29 November 2026

Entry for make.fun's **news-image-20261129** contest: one image summing up the
world news of Sunday 29 November 2026.

## What is in the repository

- `main.ts` — the entry program. It checks the bundled `entry.png` is a PNG
  under the 1 MiB cap and copies it to `/output/entry.png`
  (`MAKEFUN_OUTPUT_DIR` overrides the destination for local runs).
- `entry.png` — the front page itself, 1024×1024, rendered locally.
- `page.html` — the page's source: a one-page newspaper front page (masthead,
  lead story with a drawn ballot-box illustration, six stories in a grid,
  three briefs and an "In brief" strip), set in system serif fonts with
  inline SVG art, so it renders with no network.
- `render.mjs` — the local render step: `node render.mjs` screenshots
  `page.html` with headless Chromium (Playwright) into `entry.png`.

## The stories, and where they were reported on the day

Lead:

- **Spain — PP and Vox win the snap election; Sánchez concedes.** With nearly
  all votes counted the People's Party took about 134 seats and Vox 52 (187
  for the right bloc with its Navarre allies, past the 176 majority), the
  Socialists 115; turnout the highest in four decades; housing costs dominated.
  Reported by Reuters (29 Nov), AP, EFE and Al Jazeera.

Grid:

- **Myanmar — air strikes kill at least 70, including children.** Two days of
  military bombing of rebel-held areas, per opposition groups and local media.
  AP and Al Jazeera, 29 Nov.
- **Saudi Arabia — Pakistan sends troops.** Islamabad announced troops to
  strengthen Saudi defences against Houthi attacks under the defence pact;
  no numbers given. AP, 29 Nov.
- **Israel — unity talks collapse.** Netanyahu–Eisenkot talks broke up after
  two hours with no agreement; Likud said they would not be renewed. AP, 29 Nov.
- **Ukraine — a night of a thousand drones.** Attacks killed at least six in
  Ukraine and Russia; Moscow claimed 1,000+ Ukrainian drones downed
  (unverified); Kyiv defended a strike on a Russian corvette in Benghazi. AP
  and wire round-ups, 29 Nov.
- **Greece — 1,000 rescued off Crete.** About 2,000 migrants have arrived by
  boat since Friday. BBC and Al Jazeera, 29 Nov.
- **Sport — Antonelli wins in Qatar and seals the title.** Mercedes one-two
  (Russell second, Piastri third) at Lusail, 29 Nov, Formula 1. Palmeiras beat
  Estudiantes 1–0 in Montevideo to win the Copa Libertadores (CONMEBOL).

Briefs:

- **Switzerland** — voters narrowly approve easing arms-export restrictions
  for 36 partner countries (Reuters, 29 Nov).
- **Taiwan** — parliament votes to end the 'nuclear-free homeland' policy (AP).
- **California** — Mike Love, Beach Boys co-founder, dies at 85 (AP).

In brief: Iran's rial at a record low near three million to the dollar (AP);
measles deaths at a historic low (WHO); New Zealand's deadlocked final
election count leaves a centrist newcomer holding the balance (AP).

All figures are as reported on the day; claims by a government or military
are labelled as claims on the page.
