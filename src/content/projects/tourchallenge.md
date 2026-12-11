---
title: Tour Challenge for FHC
shortTitle: FHC Tour Challenge
summary: A new game mode for Football Head Coach. I designed the feature, made the comics, built the prototype and tested it with players, and it is now in development.
cardSummary: Tour the States and challenge all 32 franchises. A new FHC game mode I designed, illustrated, prototyped and user tested.
cover: /images/prototypes/tourchallenge-cover.jpg
hoverImage: /images/prototypes/fhc-campaign.jpg
groups: [FHC]
order: 1
featured: true
role: UX/UI Designer
duration: Ongoing
tools: Claude Code, Figma, ChatGPT, UserTesting
team: 1 UX/UI Designer, 1 Game Designer, developers
tags: [New Game Mode, In Development]
ribbons: [User Tested, Feature Design]
ribbonColor: blue
impact:
  - { value: "3", label: "User test rounds on iOS and Android" }
  - { value: "0", label: "Open issues after the last round" }
  - { value: "In dev", label: "Built from the prototype's code" }
---

## Project Overview

**In Tour Challenge you tour the States and play a three-game series against all 32 franchises. Every franchise plays its own way, so every stop is a new puzzle to solve.**

Based on the game design specs from my colleague, I designed the whole feature myself, made the images for the comics and built a playable prototype on top of the FHC base prototype.

<div class="proto">
<div class="proto-text" data-reveal="up">
<span class="proto-kicker">Try it yourself</span>
<h3>Play the prototype</h3>
<p>Sign your contract, meet your roster and start your tour. Before every game, a to-do list tells you what your team needs to unlock Play, and a short comic introduces the franchise you're about to face.</p>
<ul class="proto-facts"><li><strong>32</strong>franchises to beat</li><li><strong>3</strong>games per series</li><li><strong>288</strong>stars to earn</li></ul>
</div>
<div class="proto-demo" data-reveal="up" style="--d:150ms">
<div class="device landscape" data-device data-live="https://gamebasicsbv.github.io/FHCTourChallengePrototype/?tour" data-w="844" data-h="390">
<div class="screen slides"><img src="/images/prototypes/fhc-campaign.jpg" alt="The Tour Challenge campaign map" loading="lazy"><img src="/images/prototypes/fhc-comic.jpg" alt="A comic that introduces the next franchise" loading="lazy"><img src="/images/prototypes/fhc-howtoplay.jpg" alt="How to play Tour Challenge" loading="lazy"></div>
<button class="device-play" type="button">Play it here</button>
</div>
<div class="proto-links"><a class="btn" href="https://gamebasicsbv.github.io/FHCTourChallengePrototype/?tour" target="_blank" rel="noopener">Open prototype <span>↗</span></a><figure class="qr"><img src="/images/prototypes/qr-fhc.svg" alt="QR code to the Tour Challenge prototype"><figcaption>Scan to open on your phone</figcaption></figure></div>
</div>
</div>

## How it works

Meet each game's requirements, play three games against every franchise, earn up to three stars per game and unlock rewards with your stars. A loss earns one star, a draw two and a win three. The first play of every game is free; a rematch costs a Rematch Pass.

![The campaign map with the to-do list before kick-off](/images/prototypes/fhc-campaign.jpg)

![How to play, explained in four steps](/images/prototypes/fhc-howtoplay.jpg)

## Comics for every franchise

Every franchise gets a short comic that sets the scene and hints at how they play. I made the images for the comics. Because they show NFL players, every image had to be approved by the NFLPA.

To make those review rounds easy, I built a small review site that shows each comic before and after, next to the feedback and the player photos. Instead of searching through emails and folders, everyone could see in one place what had changed and why.

![A comic page introducing Steel City](/images/prototypes/fhc-comic.jpg)

## Testing with players

I tested the prototype with UserTesting in three rounds of two testers each, on iOS and Android. Claude summarised the transcripts; I watched the videos and decided what to change.

<div class="rounds">
<div data-reveal="up" style="--d:0ms"><span>Round 1 · Test your test</span><p><strong>Found:</strong> unclear tasks, a test that ran long, an install hint pointing to the wrong place.</p><p><strong>Changed:</strong> tasks with a clear end point, 20 minutes, install steps that name the button.</p></div>
<div data-reveal="up" style="--d:120ms"><span>Round 2 · Test the experience</span><p><strong>Found:</strong> a tester got stuck, because nothing pointed to the control the to-do asked for.</p><p><strong>Changed:</strong> clearer wording, an outline and a “!” on the exact control, a coach tip.</p></div>
<div data-reveal="up" style="--d:240ms"><span>Round 3 · Confirm the fixes</span><p><strong>Found:</strong> testers followed the “!” straight to the right control.</p><p><strong>Result:</strong> nothing new to fix. Testers called the requirements “very, very clear”.</p></div>
</div>

## Impact

<!-- impact -->

Tour Challenge is now being built by the developers. Because the prototype is real HTML, they can take over all the animations and assets directly, instead of rebuilding them from a design file.

## What I learned

1. **Test your test.** The first round fixed the test itself, so the next rounds taught us about the feature.
2. **Point at the exact control.** A to-do only helps if players can see where to act. The “!” on the control solved it.
3. **Make reviews easy for others.** The before-and-after review site saved a lot of back-and-forth with the NFLPA.
4. **A prototype can be the handover.** Developers reuse the animations and assets from the prototype's code.
5. **New skills along the way.** I learned to use tokens more efficiently, to build and publish pages with GitHub, and to create kits and plugins, and then onboard colleagues to do the same.
6. **Same kit, very different results.** Every colleague takes a different approach. Our game designer's first feature was far too complex, with lots of buttons and settings that would never be playable on a phone screen. Our producer built a play-with-friends league feature that was much easier to understand, but AI had filled in many gaps, so states, texts and consistency were messy. A designer is still needed to filter that out.
7. **A visual makes the discussion easier.** Having something to click through helps everyone talk about the same thing. It even helped the game designer see that his specs were too complex for a casual mobile game.
