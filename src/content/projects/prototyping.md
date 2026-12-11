---
title: From idea to prototype
shortTitle: Prototyping with Claude Code
summary: Three clickable prototypes that run on your own phone. I built them with Claude Code to test ideas in context, with real players, before development starts.
cardSummary: Clickable phone prototypes for OSM, FHC and my own app Dutchlingo, built with Claude Code and tested with real users.
cover: /images/prototypes/prototyping-cover.jpg
hoverImage: /images/prototypes/fhc-contract.jpg
order: 0
featured: true
role: UX/UI Designer & Prototyper
duration: Ongoing
tools: Claude Code, Figma, Photoshop, ChatGPT
team: Solo, with game designers and testers
tags: [AI Workflow, 3 Prototypes]
ribbons: [Built with Claude Code, Tested on real phones]
ribbonColor: orange
impact:
  - { value: "40+", label: "Clickable OSM screens, rebuilt in ~9½ hours" }
  - { value: "3", label: "User test rounds for FHC Tour Challenge" }
  - { value: "In dev", label: "Tour Challenge, built from the prototype’s code" }
---

## Why prototypes

**Static mock-ups don't show how a feature feels. A working prototype does.**

In Figma, a new idea lives on an empty canvas. Players never see it like that: they see it between the screens they already know, on their own phone, with their thumbs and a notch in the way. I wanted to test ideas in that context, before a single line of production code is written.

So I built a way of working with Claude Code that turns an idea or a spec into a prototype people can install like an app. You don't need to write code to do it: I stay the designer and director, Claude is the engine.

<div class="flow">
<div data-reveal="up" style="--d:0ms"><b>01</b><strong>Share</strong><span>A game screenshot, a PSD or a spec, plus one sentence.</span></div>
<div data-reveal="up" style="--d:100ms"><b>02</b><strong>Claude builds</strong><span>Exports the real assets and writes the screen in HTML, CSS and JS.</span></div>
<div data-reveal="up" style="--d:200ms"><b>03</b><strong>It checks</strong><span>Opens the prototype at phone size and compares it to the reference.</span></div>
<div data-reveal="up" style="--d:300ms"><b>04</b><strong>I review</strong><span>On screen and on my phone. Feedback is a sentence, not a ticket.</span></div>
<div data-reveal="up" style="--d:400ms"><b>05</b><strong>“Yes, push”</strong><span>Only then it goes live on a public link, with an install screen.</span></div>
</div>

Most rounds take minutes. Every prototype opens full screen with its own icon, keeps clear of notches and rounded corners, and gets a new version on every push so testers always see the latest build.

## The prototypes

<div class="proto">
<div class="proto-text" data-reveal="up">
<span class="proto-kicker">01 · Base prototype · Online Soccer Manager</span>
<h3>OSM 26/27</h3>
<p>I rebuilt the current game as a clickable phone prototype, so designers can build new ideas on top of the real screens instead of starting from an empty canvas.</p>
<p>It is built from screenshots of the live game as reference, and more than 960 real asset files from the design drive. Designers can ask for their own copy, with its own link, to try an idea without getting in each other's way. Good ideas move back into the base.</p>
<p>Colleagues now use it to work out new onboarding ideas and test them with users.</p>
<ul class="proto-facts"><li><strong>~9½ h</strong>of work over two days</li><li><strong>40+</strong>clickable screens</li><li><strong>20+</strong>live updates</li></ul>
</div>
<div class="proto-demo" data-reveal="up" style="--d:150ms">
<div class="device landscape" data-device data-live="https://gamebasicsbv.github.io/osm-prototype/" data-w="844" data-h="390">
<div class="screen"><img src="/images/prototypes/osm.jpg" alt="OSM prototype: choose a competition" loading="lazy"></div>
<button class="device-play" type="button">Play it here</button>
</div>
<div class="proto-links"><a class="btn" href="https://gamebasicsbv.github.io/osm-prototype/" target="_blank" rel="noopener">Open prototype <span>↗</span></a><figure class="qr"><img src="/images/prototypes/qr-osm.svg" alt="QR code to the OSM prototype"><figcaption>Scan to open on your phone</figcaption></figure></div>
</div>
</div>

<div class="proto">
<div class="proto-text" data-reveal="up">
<span class="proto-kicker">02 · New feature · Football Head Coach</span>
<h3>FHC Tour Challenge</h3>
<p>Tour Challenge is a new game mode for FHC. Based on the game design specs from my colleague, I designed the whole feature myself, made the images for the comics and built the prototype.</p>
<p>The comic images had to be approved by the NFLPA. To make those review rounds easy, I also built a small review site that shows each comic before and after, next to the feedback and the player photos.</p>
<p>Tour Challenge is now being built by the developers. Because the prototype is real HTML, they can take over all the animations and assets directly. Colleagues also use the FHC prototype to work out new social ideas, such as playing with friends and clans.</p>
<ul class="proto-facts"><li><strong>3</strong>test rounds</li><li><strong>6</strong>testers on iOS and Android</li><li><strong>In dev</strong>now being built</li></ul>
</div>
<div class="proto-demo" data-reveal="up" style="--d:150ms">
<div class="device landscape" data-device data-live="https://gamebasicsbv.github.io/FHCTourChallengePrototype/" data-w="844" data-h="390">
<div class="screen slides"><img src="/images/prototypes/fhc-cover.jpg" alt="FHC Tour Challenge: the head coach contract" loading="lazy"><img src="/images/prototypes/fhc-contract.jpg" alt="Sign the contract and pick a logo" loading="lazy"><img src="/images/prototypes/fhc-roster.jpg" alt="Your new roster" loading="lazy"></div>
<button class="device-play" type="button">Play it here</button>
</div>
<div class="proto-links"><a class="btn" href="https://gamebasicsbv.github.io/FHCTourChallengePrototype/" target="_blank" rel="noopener">Open prototype <span>↗</span></a><figure class="qr"><img src="/images/prototypes/qr-fhc.svg" alt="QR code to the FHC Tour Challenge prototype"><figcaption>Scan to open on your phone</figcaption></figure></div>
</div>
</div>

<div class="rounds">
<div data-reveal="up" style="--d:0ms"><span>Round 1 · Test your test</span><p><strong>Found:</strong> unclear tasks, a test that ran long, an install hint pointing to the wrong place.</p><p><strong>Changed:</strong> tasks with a clear end point, 20 minutes, install steps that name the button.</p></div>
<div data-reveal="up" style="--d:120ms"><span>Round 2 · Test the experience</span><p><strong>Found:</strong> a tester got stuck, because nothing pointed to the control the to-do asked for.</p><p><strong>Changed:</strong> clearer wording, an outline and a “!” on the exact control, a coach tip.</p></div>
<div data-reveal="up" style="--d:240ms"><span>Round 3 · Confirm the fixes</span><p><strong>Found:</strong> testers followed the “!” straight to the right control.</p><p><strong>Result:</strong> nothing new to fix. Testers called the requirements “very, very clear”.</p></div>
</div>

<div class="proto">
<div class="proto-text" data-reveal="up">
<span class="proto-kicker">03 · My own app</span>
<h3>Dutchlingo</h3>
<p>An educational app for people who live, study or settle in the Netherlands and need to pass the A2 or B1 civic integration exam. Short daily lessons, games to practise, friends and a weekly league, and Tula: an AI trainer that practises speaking and pronunciation like in the real exam.</p>
<p>This one is all mine: I wrote the code with Claude Code, made the illustrations with ChatGPT, and host it with GitHub and Netlify. I also built a dashboard to follow the data online, such as feedback, drop-off and retention, so I can see where learners get stuck and improve the app.</p>
<ul class="proto-facts"><li><strong>A0 → B1</strong>learning path</li><li><strong>AI</strong>speaking trainer</li><li><strong>Live</strong>dashboard for feedback, drop-off and retention</li></ul>
</div>
<div class="proto-demo" data-reveal="up" style="--d:150ms">
<div class="device portrait" data-device>
<div class="screen slides"><img src="/images/prototypes/dutchlingo-welcome.jpg" alt="Dutchlingo: learn Dutch while you play" loading="lazy"><img src="/images/prototypes/dutchlingo-start.jpg" alt="Hello, I'm Tula" loading="lazy"><img src="/images/prototypes/dutchlingo-promise.jpg" alt="Shake Tula's hand to seal your promise" loading="lazy"></div>
</div>
<div class="proto-links"><a class="btn" href="https://dutchlingo.netlify.app/" target="_blank" rel="noopener">Open Dutchlingo <span>↗</span></a><figure class="qr"><img src="/images/prototypes/qr-dutchlingo.svg" alt="QR code to Dutchlingo"><figcaption>Scan to open on your phone</figcaption></figure></div>
</div>
</div>

## Impact

<!-- impact -->

I wrote down this way of working in a guide and a starter kit: a folder that Claude Code reads, so anyone in the studio can start from an idea, a spec or an existing base prototype. Several colleagues at Miniclip now prototype this way: they build onboarding ideas on the OSM base and social features like playing with friends and clans on the FHC base. Tour Challenge is the first feature built like this that is now in development, and the developers reuse the prototype's animations and assets.

## Lessons Learned

1. **I'm the director, Claude is the engine.** Claude builds fast, but it doesn't know the game or the players. The ideas, the UX decisions and the review stay with me.
2. **Real assets only.** Screenshots are reference, never cut up as art. When assets are missing, the prototype says so instead of hiding it.
3. **Always test on a real phone.** Some issues, like overlapping tiles or a wrong install hint, only showed on a device.
4. **Test your test.** The first round with colleagues fixed the test itself, so the next rounds taught us about the feature itself.
5. **Build in layers.** First the flow and structure, then states and edge cases, then the visual design. Changes are cheapest at the bottom.
