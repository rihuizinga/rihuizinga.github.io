---
title: Tula's Codetuin
shortTitle: Tula's Codetuin
summary: A mobile game that teaches me to code. Inspired by Flexbox Froggy, but with Tula, the tulip from Dutchlingo, and six courses from CSS to Git.
cardSummary: I wanted to learn development, so I had a game made for it. Move a tulip with CSS, C#, Python and more, in levels of about a minute.
cover: /images/prototypes/codetuin-cover.jpg
hoverImage: /images/prototypes/codetuin-csharp.jpg
groups: [Solo]
order: 2.3
featured: false
role: Designer, Player & Director
duration: 2 days, Christmas holidays 2026
tools: Claude Code, React, TypeScript, Vite
team: Solo
tags: [Learning Game, Coding, 2 Days]
ribbons: [Learn to Code, Built in 2 Days]
ribbonColor: green
---

## Project Overview

**I work with developers every day and wanted to understand their side better. So I asked Claude Code for a game like Flexbox Froggy, made for my phone and built on the look of my own app, Dutchlingo.**

Codetuin is Dutch for code garden. You fill in or type a piece of code, and Tula the tulip does what it says. She has to end up in her Delft blue pot. The game is in Dutch.

<div class="proto">
<div class="proto-text" data-reveal="up">
<span class="proto-kicker">Try it yourself</span>
<h3>Bring Tula to her pot</h3>
<p>Pick a course and start at level 1. Get it right in one go for three stars. Stuck? There is a hint in every level. The game is in Dutch, but the code is the same everywhere.</p>
<ul class="proto-facts"><li><strong>6</strong>courses</li><li><strong>98</strong>levels</li><li><strong>2</strong>ways to play: tap or type</li></ul>
</div>
<div class="proto-demo" data-reveal="up" style="--d:150ms">
<div class="device portrait" data-device data-live="/demos/codetuin/" data-w="390" data-h="844">
<div class="screen slides"><img src="/images/prototypes/codetuin-home.jpg" alt="The home screen with Tula, her friends and the courses" loading="lazy"><img src="/images/prototypes/codetuin-css.jpg" alt="A CSS level: tulips move to their pots with flexbox" loading="lazy"><img src="/images/prototypes/codetuin-csharp.jpg" alt="A C# level: Tula walks, jumps over water and collects coins" loading="lazy"></div>
<button class="device-play" type="button">Play it here</button>
</div>
<div class="proto-links"><a class="btn" href="/demos/codetuin/" target="_blank" rel="noopener">Play Tula's Codetuin <span>↗</span></a><figure class="qr"><img src="/images/prototypes/qr-codetuin.svg" alt="QR code to Tula's Codetuin"><figcaption>Scan to play on your phone</figcaption></figure></div>
</div>
</div>

## What you can learn

- **CSS (40 levels):** flexbox, the web version of auto layout in Figma. Tulips slide to their pots as you change the code.
- **C# for Unity (16 levels):** from a first command to a small game with coins and a win screen.
- **Git and GitHub (15 levels):** commits, pull requests and conflicts, in a small imitation of Git. Every commit is a planted tulip.
- **Architecture (12 levels):** where code belongs, good names and technical debt.
- **HTML (8 levels) and Python (7 levels):** the basics.

After a level, a short note explains what it means in Figma, Unity or daily work with developers.

## How I built it

I decided what the game should be, played it on my own iPhone and gave feedback. Claude Code wrote the code and the levels. Tula, the font and the tile look come from Dutchlingo.

I asked for a clean structure with little technical debt. Every course has its own folder, so a new one can be added without touching the rest. Automatic tests check the levels, for example that a puzzle has one right answer.

## What I learned

1. **One question grew into six courses** It started as a flexbox game with 20 levels. I finished them, asked for more, and then wanted C#, Git and architecture in the same place.
2. **Clear instructions matter more than extra levels** In a Git level I got stuck because the task didn't say what to do. Now it names the goal, and a wrong answer explains what happened.
3. **Tapping is recognising, typing is knowing** Choosing the right answer is easier than writing it. That is why there is a typing mode, with its own stars.
