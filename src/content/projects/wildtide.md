---
title: Wild Tide
shortTitle: Wild Tide
summary: A two-day experiment. I recreated my favorite game, Marvel Snap, as a water-themed card game with my own tilting 3D cards and art generated in ChatGPT.
cardSummary: My own water-themed take on Marvel Snap, built in about two days, with sea creatures, merfolk and monsters of the deep as cards.
cover: /images/prototypes/wildtide-cover.jpg
hoverImage: /images/prototypes/marea-board.jpg
groups: [Wild Tide]
order: 2.2
featured: true
role: Designer & Builder
duration: About 2 days
tools: Claude Code, ChatGPT, GitHub Pages
team: Solo
tags: [Card Game, Gyro Cards, 2 Days]
ribbons: [Built in 2 Days, Water Theme]
ribbonColor: blue
---

## Project Overview

**Marvel Snap is my favorite game. I reached Infinite rank, and I always thought the art was so cool.**

As an experiment, I wanted to see if I could make my own version: cards that tilt in 3D when you move your phone, with art I generated in ChatGPT. It took me about two days to build.

**The theme is water.** Every card is a creature of the sea: fish, shells, jellyfish, sea mammals, sea birds, merfolk and monsters from the abyss. The places you fight over are reefs, wrecks, coves and wishing wells, and even the card packs are called Tide, Deep and Legend.

<div class="proto">
<div class="proto-text" data-reveal="up">
<span class="proto-kicker">Try it yourself</span>
<h3>Play against the computer or a friend</h3>
<p>Build a deck of 12 cards, play them on three places and win two of the three. Every place has its own twist, and the cards tilt as you move your phone.</p>
<ul class="proto-facts"><li><strong>2 days</strong>to build</li><li><strong>100+</strong>cards with their own art</li><li><strong>3D</strong>tilting cards</li></ul>
</div>
<div class="proto-demo" data-reveal="up" style="--d:150ms">
<div class="device portrait" data-device>
<div class="screen slides"><img src="/images/prototypes/marea-board.jpg" alt="A match: three places, cards on both sides" loading="lazy"><img src="/images/prototypes/marea-home.jpg" alt="The home screen with a fan of cards" loading="lazy"><img src="/images/prototypes/marea-coll.jpg" alt="My cards: the deck and the collection" loading="lazy"><img src="/images/prototypes/marea-shop.jpg" alt="The shop with card packs" loading="lazy"></div>
</div>
<div class="proto-links"><a class="btn" href="https://rihuizinga.github.io/marea-salvaje/" target="_blank" rel="noopener">Play Wild Tide <span>↗</span></a><figure class="qr"><img src="/images/prototypes/qr-marea.svg" alt="QR code to Wild Tide"><figcaption>Scan to open on your phone</figcaption></figure></div>
</div>
</div>

## The gyro cards

**This is the reason I started Wild Tide: I wanted my own cards that feel like you hold them in your hand.**

On a computer, move your mouse over a card or drag it. On a phone, spin around or tilt it up and down, or drag a card with your finger. The little globe shows how you are holding your phone. On an iPhone, tap the button first to allow the motion sensors.

<iframe src="/demos/gyro-cards/" title="Gyro cards demo" loading="lazy" allow="accelerometer; gyroscope" style="width:1px;min-width:100%;height:640px;border:0;border-radius:16px;background:#0b1d36;display:block;margin:24px 0"></iframe>

<div class="proto-links full-link"><a class="btn" href="/demos/gyro-cards/" target="_blank" rel="noopener">Open the cards full screen <span>↗</span></a></div>

- **Three layers per card.** The background sits at the back and is a bit bigger than the card, so it can slide the other way when you tilt. The character sits in front of it, and the name and numbers float on top.
- **Every movement on its own axis.** Spinning around, like a pirouette, turns the cards left and right. Tilting the phone up or down tilts them up and down. Rolling it sideways does nothing. Both are measured against the phone itself, from how you held it when you tapped Allow, not against gravity. So it works the same sitting, standing or lying on your side in bed.
- **Finger and mouse too.** You can always grab a card and turn it by hand. It springs back when you let go.
- **Moving light.** A soft shine slides across the card with the tilt, which makes it feel like a shiny, printed card.
- **Gently moving when you do nothing,** so it is clear right away that the cards are 3D.

## All the cards and the UI kit

Every one of the 105 cards, and the 128 custom UI assets the game uses: card packs, buttons, icons, family badges, effects and frames. The cards and packs move with your phone too. Tap a card to see it big and read what it does.

<iframe src="/demos/all-cards/" title="All Wild Tide cards and the UI kit" loading="lazy" allow="accelerometer; gyroscope" style="width:1px;min-width:100%;height:720px;border:0;border-radius:16px;background:#050a16;display:block;margin:24px 0"></iframe>

<div class="proto-links full-link"><a class="btn" href="/demos/all-cards/" target="_blank" rel="noopener">Open the overview full screen <span>↗</span></a></div>

## Upgrading a card

Every card can be upgraded five times with boosts and coins, and each upgrade adds one visible effect: frame break, 3D depth, animation, shine and finally gold. Tap Upgrade to step one card through all six levels, with the same upgrade animation as in the game. All cards in the overview above show the final level.

<iframe src="/demos/all-cards/?tab=up" title="Upgrading a Wild Tide card" loading="lazy" allow="accelerometer; gyroscope" style="width:1px;min-width:100%;height:760px;border:0;border-radius:16px;background:#050a16;display:block;margin:24px 0"></iframe>

## How I built it

I wrote the game with Claude Code and generated all the card art in ChatGPT: a character, a background and a name logo for every card, put together in layers so the cards feel 3D when they tilt. I host it on GitHub Pages.
## What I learned

1. **ChatGPT draws, Claude directs.** I used ChatGPT as my art department and Claude as my builder and art director. Claude knew from the code which pictures were still missing, so it wrote the prompts for me: exact file names, sizes and backgrounds, in batches of 16 (the most I could upload at once). I pasted them into ChatGPT, dropped the zip back to Claude, and the new art was in the game minutes later. No renaming, no cropping, no guessing.
2. **Depth is decided in the prompt, not in the code.** The 3D tilt only works because every card was generated as three separate pictures: a background, a character on a see-through background, and a name logo, each in its own contrasting color. The code just moves them at different speeds. A single flat picture, or layers in the same color, can't be fixed later with code.
3. **When building is fast, my job becomes playtester and director.** Claude could build a feature in minutes and its own tests passed. But only playing on my own iPhone showed what really felt wrong: a result screen with too many choices, friend games that broke on mobile data, and getting lost after a match. The hard part was no longer building things, but noticing what feels off and saying it clearly.
