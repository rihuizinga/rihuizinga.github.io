---
title: Gyro Cards
shortTitle: Gyro Cards
summary: Layered card art that tilts in 3D in the browser, with your mouse or the gyroscope in your phone. The cards from Wild Tide, on their own.
cardSummary: Card art in layers that moves in 3D when you tilt your phone or move your mouse. Try it right here in the browser.
cover: /images/prototypes/gyrocards-cover.jpg
groups: [Wild Tide]
order: 2.3
featured: false
role: Designer & Builder
duration: Part of the 2 days
tools: Claude Code, ChatGPT
team: Solo
tags: [3D in the Browser, Gyroscope]
ribbons: [Tilt Your Phone, Live Demo]
ribbonColor: blue
---

## Project Overview

**The reason I started Wild Tide: I wanted my own cards that feel like you hold them in your hand.**

Each card is made of separate pictures that I generated in ChatGPT: a background, a character and a name logo. In the browser they sit at different depths, so when the card tilts, the character floats in front of the background and the name pops out the most. A light shine moves across the card as it turns.

## Try it

On a computer, move your mouse over a card. On a phone, tilt your phone and swipe to see the next card. On an iPhone, tap the button first to allow the motion sensor.

<iframe src="/demos/gyro-cards/" title="Gyro cards demo" loading="lazy" allow="accelerometer; gyroscope" style="width:100%;height:560px;border:0;border-radius:16px;background:#0b1d36;display:block;margin:24px 0"></iframe>

You can also [open the demo full screen](/demos/gyro-cards/), which works best on a phone.

## How it works

- **Three layers per card.** The background sits at the back and is a bit bigger than the card, so it can slide the other way when you tilt. The character sits in front of it, and the name and numbers float on top.
- **Mouse or gyroscope.** On a computer the tilt follows your mouse. On a phone it reads the gyroscope, so the cards move like a real card in your hand.
- **Moving light.** A soft shine slides across the card with the tilt, which makes it feel like a shiny, printed card.
- **Gently moving when you do nothing,** so it is clear right away that the cards are 3D.

## What I learned

1. **Depth comes from the art, not the code.** The effect only works because every card was generated as separate layers. One flat picture can't do this.
2. **Give every layer its own color.** When the character, background and name all had the same color, they blended together and the depth was lost.
3. **Phones ask for permission.** iPhones only share the motion sensor after you tap a button, so the demo needs a clear button for that.
