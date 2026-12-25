---
title: FHC Base Prototype & Prototype Kit
shortTitle: FHC Prototype & Kit
summary: A clickable phone prototype of FHC, including onboarding, and the kit I made so colleagues can build their own features on top, or a prototype for their own game.
cardSummary: A clickable base prototype of FHC, including onboarding, and a starter kit so colleagues can prototype their own ideas with Claude Code.
cover: /images/prototypes/prototyping-cover.jpg
hoverImage: /images/prototypes/fhc-roster-screen.jpg
groups: [FHC]
order: 0
featured: true
role: Product Designer & Prototyper
duration: Ongoing
tools: Claude Code, Figma, Photoshop, GitHub Pages
team: Solo, used by designers across the studio
tags: [AI Workflow, Prototype Kit]
ribbons: [Built with Claude Code, Tested on real phones]
ribbonColor: orange
impact:
  - { value: "1", label: "Playable FHC base, from onboarding to the main screens" }
  - { value: "2", label: "Games prototyped with the kit so far, FHC and OSM" }
  - { value: "1", label: "Starter kit, now used by colleagues" }
---

## Why prototypes

**Static mock-ups don't show how a feature feels. A working prototype does.**

A new feature never stands on its own. Players reach it from the home screen, tap through it on a small phone and go back to their team. I wanted designers to test ideas exactly like that, inside the real game flow, before developers start building them.

It's also much faster than linking every screen together in Figma. With Claude Code, a change is done in minutes, so we can try more versions in less time. Once the design is final, the final screens go into Figma as documentation for the team.

So I rebuilt Football Head Coach as a clickable phone prototype, from the very first screen of onboarding to the main screens of the game. It is the base that new features are built on. I did the same for OSM: see the [OSM base prototype](/projects/osmprototype).

<div class="proto">
<div class="proto-text" data-reveal="up">
<span class="proto-kicker">Base prototype · Football Head Coach</span>
<h3>FHC '27</h3>
<p>For FHC I built the same kind of base: the onboarding where you open your head coach contract, pick a logo, name yourself and your franchise and meet your new roster, followed by the main screens of the game.</p>
<p>Colleagues use the FHC base to work out new social ideas, such as playing with friends and clans. New features, like <a href="/projects/new-fhc-feature">this unreleased one</a>, start from a copy of it.</p>
</div>
<div class="proto-demo" data-reveal="up" style="--d:150ms">
<div class="device landscape" data-device>
<div class="screen slides"><img src="/images/prototypes/fhc-cover.jpg" alt="FHC onboarding: the head coach contract" loading="lazy"><img src="/images/prototypes/fhc-contract.jpg" alt="Sign the contract and pick a logo" loading="lazy"><img src="/images/prototypes/fhc-roster.jpg" alt="Your new roster" loading="lazy"></div>
</div>
</div>
</div>

## The prototype kit

**I turned the way I work into a kit, so anyone in the studio can build a prototype like this, without writing code.**

The kit is a folder that Claude Code reads. You open it in the Code tab of the Claude desktop app, type *start*, and it guides you from there. It asks about your role and how technical you are, and adjusts how it explains things and what it checks for you. It never types passwords: you always sign in yourself.

<div class="flow">
<div data-reveal="up" style="--d:0ms"><b>01</b><strong>Only an idea</strong><span>Nothing built yet. Start with a simple first version and expand later.</span></div>
<div data-reveal="up" style="--d:100ms"><b>02</b><strong>Specs or designs</strong><span>A spec, wireframes or Figma. Claude agrees the scope and flow with you.</span></div>
<div data-reveal="up" style="--d:200ms"><b>03</b><strong>Idea + base</strong><span>Build your idea on a copy of your team's base prototype.</span></div>
<div data-reveal="up" style="--d:300ms"><b>04</b><strong>A prototype</strong><span>HTML, a Claude artifact or a repository that you want to take further.</span></div>
<div data-reveal="up" style="--d:400ms"><b>05</b><strong>Build, test, publish</strong><span>Real assets, a check at phone size, then GitHub Pages with an install screen.</span></div>
</div>

Inside the kit:

- **START HERE:** how to begin, also in Dutch.
- **CLAUDE.md:** short core rules, such as real assets only and nothing goes live without your OK.
- **my-workflow.md:** your own preferences, which Claude follows every session.
- **Guides and reference code:** details per step, an example install screen and full-screen code for phones.

The kit comes as a zip and as a Claude Code plugin, so studios can install and update it from their own plugin marketplace. Together with the kit I wrote a guide, *From idea to prototype using Claude Code*, and shared the way of working in knowledge sessions.

## The way of working

<div class="flow">
<div data-reveal="up" style="--d:0ms"><b>01</b><strong>Share</strong><span>A game screenshot, a PSD or a spec, plus one sentence.</span></div>
<div data-reveal="up" style="--d:100ms"><b>02</b><strong>Claude builds</strong><span>Exports the real assets and writes the screen in HTML, CSS and JS.</span></div>
<div data-reveal="up" style="--d:200ms"><b>03</b><strong>It checks</strong><span>Opens the prototype at phone size and compares it to the reference.</span></div>
<div data-reveal="up" style="--d:300ms"><b>04</b><strong>I review</strong><span>On screen and on my phone. Feedback is a sentence, not a ticket.</span></div>
<div data-reveal="up" style="--d:400ms"><b>05</b><strong>“Yes, push”</strong><span>Only then it goes live on a public link, with an install screen.</span></div>
</div>

Most rounds take minutes. Every prototype opens full screen with its own icon, keeps clear of notches and rounded corners, and gets a new version on every push, so testers always see the latest build. Designers can ask for their own copy of a base, with its own link, and try an idea without getting in each other's way. Good ideas move back into the base.

## Impact

<!-- impact -->

Several colleagues now prototype this way: they build social features on the FHC base, and onboarding ideas on the [OSM base](/projects/osmprototype). The first feature built like this is now in development.

<div class="quotes">
<figure><blockquote>“…she set up a Prototype creation kit with Figma and its asset library, so we can easily create wireframes.”</blockquote><figcaption>Colleague at Miniclip</figcaption></figure>
<figure><blockquote>“Second this, it works really well! 🔥”</blockquote><figcaption>Colleague on OSM, in reply</figcaption></figure>
<figure class="wide"><blockquote>“You also helped a lot with the Claude setup of FHC with Figma, and things like that really help the product.”</blockquote><figcaption>Colleague on FHC</figcaption></figure>
</div>

## What I learned

1. **I'm the director, Claude is the engine.** Claude builds fast, but it doesn't know the game or the players. The ideas, the UX decisions and the review stay with me.
2. **Real assets only.** Screenshots are reference, never cut up as art. When assets are missing, the prototype says so instead of hiding it.
3. **Always test on a real phone.** Some issues, like overlapping tiles, only showed on a device.
4. **Build a base first.** Rebuilding the game's main screens once means every new idea starts in context, instead of from zero.
5. **Build in layers.** First the flow and structure, then states and edge cases, then the visual design. Changes are cheapest at the bottom.
6. **New skills along the way.** I learned to use tokens more efficiently, to build and publish pages with GitHub, and to create kits and plugins, and then onboard colleagues to do the same.
7. **A visual makes the discussion easier.** Having something to click through helps everyone talk about the same thing.
