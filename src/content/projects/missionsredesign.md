---
title: Helping Players Catch Up on Missions
shortTitle: Missions Redesign
summary: Players who missed a day of Missions in OSM got stuck and gave up. I redesigned the screen so they can catch up, and improved it step by step with feedback from the team.
cardSummary: Players who missed a day got stuck. I redesigned Missions so they can catch up, in several rounds of feedback.
cover: /images/projects/missionsredesign-cover-2.jpg
hoverImage: /images/projects/missionsredesign-v1.jpg
groups: [OSM]
order: 0.2
featured: true
role: Product Designer
duration: June to August 2026
tools: Figma
team: OSM product team, original Missions design by a colleague
tags: [Redesign, Iteration, iOS · Android · Web]
ribbons: [Redesign, Not Live Yet]
ribbonColor: purple
---

## The problem

**In the [first version of Missions](/projects/missions/), missing one day made it hard to finish the week.**

You got three missions a day, and an unfinished day blocked the next one. In surveys, players told us this took away their motivation. If you missed the first days, the rest of the week didn't feel worth it anymore.

The new idea: **every mission you complete counts.** You still get three new missions a day, but the older ones stay open until the end of the week, and any three missions give you the next reward. For the design this meant going from three missions on the screen to a maximum of 21.

A colleague designed the original Missions screen. I designed everything in this redesign. It isn't live in the game yet.

## First design

**I made smaller tiles in two rows, so you can scroll through all your missions.** Locked tiles show when new missions arrive.

![First design: small mission tiles in two rows with a round progress bar, and the seven rewards at the bottom](/images/projects/missionsredesign-v1.jpg)

The team liked the direction, but the feedback was clear:

- "Replace mission" looked like a title, not like a button.
- The round progress bar took up a lot of space.
- It wasn't clear that you need three missions for one reward.

## Connecting missions to rewards

**Every mission now gives you one mission point, and you see the same icon on the reward you're working on.** I also gave each mission its own icon, so you know what it's about before you read it, and made replacing a mission look like a button.

![Second design: tiles with an icon, a straight progress bar and one mission point, and a Reroll button on the corner](/images/projects/missionsredesign-v2.jpg)

Next I added the states that were missing: a mission you can claim, a completed mission and a clearer locked one. I also made a prototype you can scroll through, with a video of how claiming works.

![Third design: wider tiles with a Replace button inside, a yellow tile to claim, and a clearer locked tile](/images/projects/missionsredesign-v3.jpg)

## Too much in one tile

**The tiles now felt packed, and the replace button got more attention than the mission itself.** Instead of guessing, I made ten versions of the same tile next to the old one, so we could compare them and talk about what each tile really needs.

![The old tile next to ten numbered versions of the new tile, with different icons, progress bars and replace buttons](/images/projects/missionsredesign-tiles.jpg)

In the end, the best place for the button was not in the tile at all. Inspired by Brawl Stars, there is now **one Replace button at the top.** You tap it, and then choose the mission you want to replace.

I also tried violet tiles, to make the blue button stand out more. It made the screen busier and less like the rest of OSM, so I didn't use it.

![Test with violet mission tiles and one blue Replace Mission button at the top](/images/projects/missionsredesign-violet.jpg)

## The new design

**The final version is calmer, and shows you what to do next.**

![Final design: blue mission tiles, a yellow tile to claim, one Replace button at the top and an arrow-shaped reward track](/images/projects/missionsredesign-final.jpg)

- **The rewards are shaped like arrows,** so you see the direction without numbers.
- **Yellow always means claim,** for missions and for rewards.
- **New missions share one tile:** "3 new missions in 10h" instead of three locked tiles.

After this, we made it even simpler: you only see the tile for the next day.

<div class="posters" style="grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr))">
<img src="/images/projects/missionsredesign-day1.jpg" alt="Day one: three missions and one tile that says three new missions in 10 hours" loading="lazy">
<img src="/images/projects/missionsredesign-claim.jpg" alt="Two completed missions in yellow, ready to claim" loading="lazy">
<img src="/images/projects/missionsredesign-catchup.jpg" alt="Catching up: six open missions from different days, with the first reward completed" loading="lazy">
</div>

*The first day, missions to claim, and catching up with missions from more than one day.*

## Try the prototype

**I made a prototype in Figma, so the team could feel how it works.** Claim the yellow reward and the yellow mission, and then tap Replace to choose a mission you want to swap.

<div class="embed" data-embed="https://embed.figma.com/proto/hzAjN8VmAkBeJTgPlmIxse/OSM?node-id=7855-30202&scaling=contain&content-scaling=fixed&starting-point-node-id=7855%3A30202&page-id=7728%3A4333&embed-host=share" data-title="Missions redesign prototype in Figma">
<a class="embed-poster" href="https://www.figma.com/proto/hzAjN8VmAkBeJTgPlmIxse/OSM?node-id=7855-30202&starting-point-node-id=7855%3A30202&page-id=7728%3A4333&scaling=contain&content-scaling=fixed" target="_blank" rel="noopener"><img src="/images/projects/missionsredesign-final.jpg" alt="The Missions redesign prototype" loading="lazy"><span>Play the prototype in Figma ↗</span></a>
</div>

## Web and mobile web

**OSM is also played in the browser, so I designed the screen for web and mobile web too.**

![The redesign on web](/images/projects/missionsredesign-web.jpg)

<img src="/images/projects/missionsredesign-mobile.jpg" alt="The redesign on mobile web, with larger tiles you scroll sideways" loading="lazy" style="display: block; width: 100%; max-width: 340px; height: auto; margin: 28px auto">

## What I learned

1. **Showing options works better than discussing them.** With ten tiles next to each other, it was much easier for the team to say what worked and why.
2. **Attention is limited.** Making the replace button clearer also made it too important. Moving it out of the tiles solved both problems.
3. **Think about long languages early.** Greek texts are much longer than English ones, so a design that fits in English can still break. New translations need a character limit.
