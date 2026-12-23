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

On a computer, move your mouse over a card. On a phone, tilt your phone and swipe to see the next card. On an iPhone, tap the button first to allow the motion sensor.

<iframe src="/demos/gyro-cards/" title="Gyro cards demo" loading="lazy" allow="accelerometer; gyroscope" style="width:100%;height:560px;border:0;border-radius:16px;background:#0b1d36;display:block;margin:24px 0"></iframe>

You can also [open the cards full screen](/demos/gyro-cards/), which works best on a phone.

- **Three layers per card.** The background sits at the back and is a bit bigger than the card, so it can slide the other way when you tilt. The character sits in front of it, and the name and numbers float on top.
- **Mouse or gyroscope.** On a computer the tilt follows your mouse. On a phone it reads the gyroscope, so the cards move like a real card in your hand.
- **Moving light.** A soft shine slides across the card with the tilt, which makes it feel like a shiny, printed card.
- **Gently moving when you do nothing,** so it is clear right away that the cards are 3D.

## How I built it

I wrote the game with Claude Code and generated all the card art in ChatGPT: a character, a background and a name logo for every card, put together in layers so the cards feel 3D when they tilt. I host it on GitHub Pages.
## What I learned

1. **Two days is enough for a playable game.** With Claude Code I went from an idea to a game I could play with friends on my phone.
2. **Layered art brings cards to life.** Splitting each card into a background, a character and a name is what makes the tilt feel 3D. One flat picture can't do this.
3. **Give every layer its own color.** When the character, background and name of a card all had the same color, they blended together. Contrasting colors make each part stand out.
4. **Custom UI assets give a game its personality.** Buttons, packs and icons made as real artwork make the game feel so much more alive than UI drawn in code by Claude.
5. **Plan your art in batches.** I wrote the image prompts in batches of 16, the most I can upload at once, with fixed file names. That way every batch dropped straight into the game.
6. **Clear numbers matter.** On a small phone, the energy and power on the cards have to be big and high-contrast, or the game is hard to read.
7. **Test every language.** Spanish words are longer, so buttons that fit in English were cut off in Spanish.
8. **Real phones behave differently.** Playing with a friend worked on my laptop, but failed on mobile data. I only found that out by testing on real phones, and added a backup connection.
9. **Phones ask for permission.** iPhones only share the motion sensor after you tap a button, so the cards need a clear button for that.
10. **Small frustrations add up.** After a match, players got lost when they went to upgrade their cards. A button back to the game made playing several rounds with a friend much nicer.
11. **Balance the economy.** At first, coins came in so fast that packs felt worthless. Higher prices and lower rewards make every new card feel earned.
