---
title: Daily Login Feature for OSM
shortTitle: Daily Login Feature
summary: A new flexible reward system that motivates users to come back daily and make long-term login commitments
cardSummary: Daily Login reimagines OSM’s existing daily reward as a more engaging and flexible reward system designed to build daily habits and improve retention.
cover: /images/projects/dailylogin-cover-2.jpg
hoverImage: /images/projects/dailylogin-screen-1.png
groups: [OSM]
order: 0.4
role: Product Designer
duration: 4 months
tools: Figma, Procreate, Illustrator
team: 1 Product Designer, 1 Game Designer, 1 Web Developer, 1 Android Developer, 1 iOS Developer, 2 Quality Assurance
tags: [New Feature, 4 Months]
ribbons: [Improve Habit Building, Feature Design]
ribbonColor: yellow
impact:
  - { value: "+20%", label: "Shop visits / DAU" }
  - { value: "+8%", label: "DAU logging in every day (last 30 days)" }
  - { value: "+30%", label: "DAU claiming Daily Login reward" }
---

## Project Overview

**Daily Login reimagines OSM’s existing daily reward as a more engaging and flexible reward system designed to build daily habits and improve retention.**

I designed the feature end-to-end, introducing varied rewards, streaks, milestone rewards and an increasing Match Boost to give managers more reasons to return each day. After development, I design checked the implementation across iOS, Android and Web. I worked with the data analysts: I asked for the data we needed and used it to make design decisions. We validated the feature with an A/B test. It improved retention, mainly by making players who were already active more consistent.

The UI is completely mine, including all the animations. The fire animation was hand-drawn frame by frame in Procreate and then turned into a WebP animation. To make sure managers don't miss their reward, Daily Login was also added to the to-do list, with a toast on the home screen and in the career center.

![Daily Rewards with the login streak and Team Boost](/images/projects/dailylogin-rewards.jpg)

<div class="callout">

## Problem Statement

OSM already rewarded players with free Boss Coins in the Shop each day, but the mechanic had remained relatively static while the game had evolved to include a much broader range of rewards and items.

This created an opportunity to turn a simple daily giveaway into a stronger retention mechanic: **How might we make returning to OSM each day feel increasingly valuable, while creating a flexible system that can evolve alongside the game?**

We wanted the new experience to:

- **Increase reward variety** — move beyond Boss Coins with a configurable weekly reward track that can incorporate new reward types over time.
- **Build a daily habit** — introduce a streak and increasing Match Boost that make consecutive logins progressively more valuable.
- **Make maintaining a streak meaningful** — use milestone rewards and a visible streak counter to create anticipation and loss aversion.

</div>

## Research & Discovery

I started by analysing how other successful games approach daily rewards and streaks, including **Brawl Stars, Clash Royale and Top Eleven**. I compared how they structure reward tracks, communicate progression and use increasingly valuable rewards to encourage players to return.

The research helped shape three principles for the OSM experience:

- **Progress should be visible** — players should immediately understand where they are in their streak and what is coming next.
- **Consistency should feel increasingly valuable** — milestone rewards and a Match Boost growing from **1% → 2% → 3%** give players a reason to maintain consecutive login days.
- **Rewards should stay flexible** — rather than designing around one currency, the system should support different rewards each week and accommodate future reward types.

## Prototyping & Testing

I built a **high-fidelity interactive prototype in Figma** and tested it throughout the design process. Early concepts were shared with team members and people outside the project to quickly identify unclear interactions and iterate on the design.

Once the concept was more mature, we ran **usability tests with real users through UserTesting**, focusing on whether they could understand the different reward mechanics, navigate the experience and identify anything confusing or difficult to use. Based on the outcomes, we concluded that the feature was user-friendly enough to start the A/B test.

![Daily Login reward track in OSM](/images/projects/dailylogin-screen-2.png)

## Play it yourself

<div class="proto">
<div class="proto-text" data-reveal="up">
<span class="proto-kicker">Try it yourself</span>
<h3>Daily Login in the OSM prototype</h3>
<p>Claim your reward for today and see the login streak and Team Boost grow. Use "simulate next day" at the bottom to move through the week. This prototype was rebuilt later for this portfolio; the feature itself was designed and tested in Figma.</p>
</div>
<div class="proto-demo" data-reveal="up" style="--d:150ms">
<div class="device landscape" data-device data-live="https://gamebasicsbv.github.io/osm-prototype/?shot=daily&amp;run=document.documentElement.classList.remove(%27shot%27)" data-w="844" data-h="390">
<div class="screen slides"><img src="/images/projects/dailylogin-proto.jpg" alt="Daily Rewards with the login streak in the OSM prototype" loading="lazy"><img src="/images/projects/dailylogin-rewards.jpg" alt="The reward track and Team Boost" loading="lazy"><img src="/images/projects/dailylogin-screen-2.png" alt="Daily Login reward track in OSM" loading="lazy"></div>
<button class="device-play" type="button">Play it here</button>
</div>
<div class="proto-links"><a class="btn" href="https://gamebasicsbv.github.io/osm-prototype/?shot=daily&amp;run=document.documentElement.classList.remove(%27shot%27)" target="_blank" rel="noopener">Open prototype <span>↗</span></a><figure class="qr"><img src="/images/prototypes/qr-dailylogin.svg" alt="QR code to the Daily Login prototype"><figcaption>Scan to open on your phone</figcaption></figure></div>
</div>
</div>

### The original Figma prototype

This is the Figma prototype we used back then to test flows like this with players and hand them over to developers. Today we use Claude Code instead, which builds these flows much quicker. The playable version above was made that way.

<div class="embed" data-embed="https://embed.figma.com/proto/hzAjN8VmAkBeJTgPlmIxse/OSM?node-id=7990-52718&viewport=-6183%2C-1700%2C0.18&scaling=contain&content-scaling=fixed&starting-point-node-id=7990%3A52718&page-id=3313%3A2994&embed-host=share" data-title="Daily Login prototype in Figma">
<a class="embed-poster" href="https://www.figma.com/proto/hzAjN8VmAkBeJTgPlmIxse/OSM?node-id=7990-52718&starting-point-node-id=7990%3A52718&page-id=3313%3A2994&scaling=contain&content-scaling=fixed" target="_blank" rel="noopener"><img src="/images/projects/dailylogin-screen-1.png" alt="The Daily Login prototype" loading="lazy"><span>Play the prototype in Figma ↗</span></a>
</div>

## Impact

<!-- impact -->

## What I learned

1. **Align on structure before visual design.** Starting with wireframes and low-fidelity prototypes would have helped us align on layout and information hierarchy earlier, reducing unnecessary high-fidelity iterations.
2. **Impact isn’t always immediate.** The initial impact was smaller than we hoped, but Daily Login created a **flexible, future-proof system**. Reward tracks can be updated, segmented and A/B tested without redesigning the feature, giving us a foundation to continuously experiment and improve its impact.
3. **Show a feature at the right moment.** Retention improved mainly for players who were already active: **the group that logs in every day grew by 8%**. We first showed Daily Login to new players too, but it had no measurable impact on them, so we later removed it there. We think it becomes relevant once players know the game.
4. **More Shop traffic ≠ more revenue.** Daily Login increased **Shop visits by 20%**, but this didn't translate into higher IAP. Moving an intermediate funnel metric doesn't necessarily move the business outcome behind it.
5. **Craft can make a difference.** The fire I animated myself was a success. I tried different fire styles until I found one that worked well in the game, drew it frame by frame and brought it into Illustrator before exporting, which gave me more control over the colour and glow so it matched the game's look.
6. **Ambitious UI has a cost.** The arrow-shaped tiles and the animations with colours, scaling and moving tiles were complex for developers to build. They led to many bugs and extra design checks, so next time I'd weigh each effect against the build effort earlier.

## Next Steps

1. **Improve visibility & claiming.** Test clearer **FREE states, stronger in-game reminders and optimised push notifications** to reduce forgotten or missed rewards.
2. **Strengthen Team Boost communication.** Make the gameplay benefit more explicit and test whether better understanding increases its perceived value and motivation.
3. **Experiment with reward tracks.** Use the flexible system to **A/B test different rewards, milestones and tracks for different player segments**, finding what motivates less-engaged users to build a daily habit.
