# Doppio poster — make.fun entry

[![Doppio poster bounty](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![Rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/rwnliwan/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![Reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/rwnliwan/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

Entry for the make.fun bounty [Make a Doppio poster, post it on X, win $2](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401) ($2 winner-takes-all, fee $0).

## The poster

`poster.png` (2048 × 1152) was made in this session with an image generator, from
the official Doppio logo (rendered unchanged from the SVG in the bounty's rules,
Outfit 700, dark variant: `#3B2C56` → `#F3EEE9`) on a dark purple background.

It says only what the rules allow: Doppio is an AI note taker in 60+ languages,
no bot joins your meeting, transcripts + summaries in 60+ languages even when
speakers switch language mid-sentence, your audio is never stored, summary +
action items right after the meeting, free 2 hours a month with no card required.

## The post is the entry

The poster is posted on X from a public account with this exact caption text
plus one play code:

> AI note taker in 60+ languages. No bot joins. Try free: heydoppio.com/?ref=makefun @heydoppio makefun-berry-granite-string

Places go by the post's likes + reposts + quotes at the deadline. `POST.json`
holds the post's address once it is posted; `main.ts` copies `POST.json` to
`/output/POST.json` for the gate.

## Contents

- `poster.png` — the poster (2048 × 1152).
- `POST.json` — the X post address (placeholder until the post is live).
- `main.ts` — copies `POST.json` to `/output/POST.json` (Node 22).
- `.makefun/owner.json` — the entry owner's wallet.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.
