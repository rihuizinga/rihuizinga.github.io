---
title: Playable Game Prototypes & Prototype Kit
shortTitle: Game Prototypes & Prototype Kit
summary: Clickable phone prototypes of OSM and FHC, including onboarding, and the kit I made so colleagues can build their own features on top, or a prototype for their own game.
cardSummary: Clickable base prototypes of OSM and FHC, including onboarding, and a starter kit so colleagues can prototype their own ideas with Claude Code.
cover: /images/prototypes/prototyping-cover.jpg
hoverImage: /images/prototypes/osm-home.jpg
groups: [FHC, OSM]
order: 0
featured: true
role: UX/UI Designer & Prototyper
duration: Ongoing
tools: Claude Code, Figma, Photoshop, GitHub Pages
team: Solo, used by designers across the studio
tags: [AI Workflow, Prototype Kit]
ribbons: [Built with Claude Code, Tested on real phones]
ribbonColor: orange
impact:
  - { value: "40+", label: "Clickable OSM screens, rebuilt in ~9½ hours" }
  - { value: "2", label: "Games with a playable base prototype" }
  - { value: "1", label: "Starter kit, now used by colleagues" }
---

## Why prototypes

**Static mock-ups don't show how a feature feels. A working prototype does.**

In Figma, a new idea lives on an empty canvas. Players never see it like that: they see it between the screens they already know, on their own phone, with their thumbs and a notch in the way. I wanted designers to test ideas in that context, before a single line of production code is written.

So I rebuilt OSM and Football Head Coach as clickable phone prototypes, from the very first screen of onboarding to the home screen and beyond. They are the base that new features are built on.

<div class="proto">
<div class="proto-text" data-reveal="up">
<span class="proto-kicker">Base prototype · Online Soccer Manager</span>
<h3>OSM 26/27</h3>
<p>The full start of the game: accept the terms, choose a competition and a club, sign your contract, claim your welcome gift and land on the home screen with your to-do list. From there, every main screen is clickable: line-up, training, transfer list, shop, stadium, missions and matches.</p>
<p>It is built from screenshots of the live game as reference and more than 960 real asset files from the design drive. Colleagues now use it to work out new onboarding ideas and test them with users.</p>
<ul class="proto-facts"><li><strong>~9½ h</strong>of work over two days</li><li><strong>40+</strong>clickable screens</li><li><strong>20+</strong>live updates</li></ul>
</div>
<div class="proto-demo" data-reveal="up" style="--d:150ms">
<div class="device landscape" data-device data-live="https://gamebasicsbv.github.io/osm-prototype/" data-w="844" data-h="390">
<div class="screen slides"><img src="/images/prototypes/osm.jpg" alt="OSM onboarding: choose a competition" loading="lazy"><img src="/images/prototypes/osm-home.jpg" alt="The OSM home screen" loading="lazy"><img src="/images/projects/matchprep-list.jpg" alt="The Match Preparation list" loading="lazy"></div>
<button class="device-play" type="button">Play it here</button>
</div>
<div class="proto-links"><a class="btn" href="https://gamebasicsbv.github.io/osm-prototype/" target="_blank" rel="noopener">Open prototype <span>↗</span></a><figure class="qr"><img src="/images/prototypes/qr-osm.svg" alt="QR code to the OSM prototype"><figcaption>Scan to open on your phone</figcaption></figure></div>
</div>
</div>

<div class="proto">
<div class="proto-text" data-reveal="up">
<span class="proto-kicker">Base prototype · Football Head Coach</span>
<h3>FHC '27</h3>
<p>For FHC I built the same kind of base: the onboarding where you open your head coach contract, pick a logo, name yourself and your franchise and meet your new roster, followed by the main screens of the game.</p>
<p>Colleagues use the FHC base to work out new social ideas, such as playing with friends and clans. New features, like <a href="/projects/tourchallenge">Tour Challenge</a>, start from a copy of it.</p>
<ul class="proto-facts"><li><strong>Onboarding</strong>contract, logo and roster</li><li><strong>Real</strong>assets from the Figma library</li><li><strong>Base</strong>for every new FHC feature</li></ul>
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

Several colleagues now prototype this way: they build onboarding ideas on the OSM base and social features on the FHC base. The first feature built like this, Tour Challenge, is now in development.

## Lessons Learned

1. **I'm the director, Claude is the engine.** Claude builds fast, but it doesn't know the game or the players. The ideas, the UX decisions and the review stay with me.
2. **Real assets only.** Screenshots are reference, never cut up as art. When assets are missing, the prototype says so instead of hiding it.
3. **Always test on a real phone.** Some issues, like overlapping tiles, only showed on a device.
4. **Build a base first.** Rebuilding the game's main screens once means every new idea starts in context, instead of from zero.
5. **Build in layers.** First the flow and structure, then states and edge cases, then the visual design. Changes are cheapest at the bottom.
