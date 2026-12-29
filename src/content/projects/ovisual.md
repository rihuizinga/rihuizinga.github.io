---
title: OVisual
shortTitle: OVisual
summary: A Dutch train planner that grew into a living 3D world you can walk around in. I directed a team of AI agents to build it, from a control room I designed for them.
cardSummary: A Dutch train planner inside a living 3D world, built with a team of AI agents that I directed from my own control room.
cover: /images/prototypes/ovisual-cover.jpg
hoverImage: /images/prototypes/ovisual-huiskamer.jpg
groups: [Solo]
order: 0.9
featured: true
role: Designer, Product Owner & Builder
duration: Started December 2026, ongoing
tools: Claude Code, Three.js, React, GitHub Pages
team: Me and a team of AI agents
tags: [3D World, Public Transport, AI Agents]
ribbons: [Living 3D World, Built with Agents]
ribbonColor: blue
---

## Project Overview

**Most travel apps give you a list of times. I wanted one that shows you where to go: which platform, which stairs, and what it looks like when you get there.**

OVisual started as a train planner. Then I wanted to see the station in 3D, walk around in it and board the train. Now it is a small living world around Delft station, with real departures, travellers, shops, canals and a piano you can play. The planner is on your character's phone.

<div class="proto">
<div class="proto-text" data-reveal="up">
<span class="proto-kicker">Try it yourself</span>
<h3>Walk around Delft</h3>
<p>You land in front of the station. Walk through the revolving doors, sit down at the piano, or head for the Markt and talk to the city guide. The app is in Dutch and works best on a phone. Loading the world can take a moment.</p>
<ul class="proto-facts"><li><strong>3D</strong>station and city centre</li><li><strong>Live</strong>train departures</li><li><strong>Free</strong>and open source</li></ul>
</div>
<div class="proto-demo" data-reveal="up" style="--d:150ms">
<div class="device portrait" data-device>
<div class="screen slides"><img src="/images/prototypes/ovisual-church.jpg" alt="The Markt in Delft with the Nieuwe Kerk, a city guide and other visitors" loading="lazy"><img src="/images/prototypes/ovisual-hall.jpg" alt="The hall of Delft station with its striped ceiling and travellers" loading="lazy"><img src="/images/prototypes/ovisual-piano.jpg" alt="Playing the station piano, with your own hands on the keys" loading="lazy"><img src="/images/prototypes/ovisual-townhall.jpg" alt="The town hall of Delft, seen from the Markt" loading="lazy"></div>
</div>
<div class="proto-links"><a class="btn" href="https://rihuizinga.github.io/OVisual/" target="_blank" rel="noopener">Open OVisual <span>↗</span></a><figure class="qr"><img src="/images/prototypes/qr-ovisual.svg" alt="QR code to OVisual"><figcaption>Scan to open on your phone</figcaption></figure></div>
</div>
</div>

## What's inside

- **Plan a trip:** by train, bus, tram or metro, with a stop on the way or without stairs.
- **A station that feels real:** revolving doors, check-in gates, escalators, departure boards, shops and announcements.
- **People with a life of their own:** they check in, sit down, walk their dog, and sometimes jump the gate. You can talk to them.
- **Take the train:** board, find a seat, look out of the window and get off at the next station. This part is still being finished.
- **Around Delft:** walk or cycle to the Markt, take a boat tour through the canals, or zoom out until you fly.
- **Actions where you need them:** buttons appear at the object itself, not in a bar at the bottom of the screen.
- **For everyone:** everything you can swipe also works with buttons. WCAG 2.2 AA is the goal.

## The agent manager: my OV living room

**With one AI agent, a chat is enough. With a whole team, I lost track of who was doing what. So I came up with a room where I could see them all.**

I called it the *huiskamer*, after the living-room style waiting areas at Dutch stations. Every agent has a name, a role and a desk. Nora keeps the walking routes safe, Stan builds the stations, Guus makes the sounds, and Quinten tests everything.

![The huiskamer: a drawn living room with a bookcase, a departure board and AI agents at their desks](/images/prototypes/ovisual-huiskamer.jpg)

- **The departure board** shows who is working, who is waiting and who is done.
- **The bookcase is the code.** Every drawer is a part of the app. When a part gets messy, laundry hangs out of the drawer.
- **Tap an agent** to read in plain language what they are doing, what worked and what they run into.
- **Drag their priorities** in the right order, like a product owner.
- **My own requests** are listed too, with a label that says whether they are planned or already live.
- **Reviewers and QA** have their own desks. They check the code, the art and the user experience.

<div class="stats">
<div><strong>26</strong><span>Agents in the room at its busiest</span></div>
<div><strong>32</strong><span>Drawers, one for each part of the code</span></div>
<div><strong>1</strong><span>Cat, asleep on the floor</span></div>
</div>

## What managing agents taught me

1. **Give every agent one clear area** Work clashed most in the parts of the code that everyone shared. One owner per part, and one agreed way to release, made a big difference.
2. **Ask for plain language** Technical logs told me nothing. "What am I doing, what worked, what am I stuck on" told me where to step in.
3. **More agents is not automatically faster** They filled up their shared computer, so each got its own in the cloud. More agents also meant more half-finished work to bring together.
4. **Attention costs money** Constant updates and summaries used up my AI budget. Now agents only report when I ask, and one page with the current status gets every new chat up to speed.
5. **Passing tests is not the same as working** The tests were green, but on my own iPhone the board in the train showed old information after I switched apps. Playing it myself found what the agents missed.
6. **My job became choosing** Agents can build almost any idea, so the hard part is deciding what comes first. Focusing on Delft instead of the whole country made the world better.

## Good to know

OVisual is a personal project and not an app by NS. The train times are real. The travellers and their conversations are made up, and buildings and interiors are recreated from photos and open map data, so not every detail is exact.
