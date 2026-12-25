---
title: JerseyGen AI & Asset Automation for OSM
shortTitle: JerseyGen AI
summary: A tool I built with Claude Code that turns a reference image into a game-ready jersey, plus a script that fills our Photoshop template and exports the images in 22 languages.
cardSummary: A tool that turns a reference image into a game-ready jersey, plus a script that fills our Photoshop template and exports the images in 22 languages.
cover: /images/projects/jerseygen-cover-2.jpg
groups: [OSM]
order: 0.6
role: Product Designer & Tool Builder
tools: Claude Code, AI image models, Photoshop, Crowdin API
team: Solo, with a developer for the hosting
tags: [AI Workflow, Internal Tool, Automation]
ribbons: [Built with Claude Code, Used by colleagues]
ribbonColor: orange
impact:
  - { value: "10 min", label: "What one jersey used to take, not counting the research. Now it's almost instant" }
  - { value: "22", label: "Languages filled in automatically" }
  - { value: "2", label: "Teams that use the tool: designers and marketeers" }
---

## The problem

**We used to make every jersey in Illustrator or Photoshop. That took about 10 minutes each, and the research came on top.**

OSM uses jerseys all the time: in the images players see in their App Inbox and in Center Popups, and on the Legends cards. All those minutes add up.

## The jersey generator

**So I built JerseyGen AI, a web tool that designers and marketeers can use themselves.**

You upload an image of a jersey from the past or present and choose the name and number. The tool turns it into an asset without logos, in the format and style of the game.

<img src="/images/projects/jerseygen-before-after.jpg" alt="The tool with the reference photo of a jersey on the left and the generated asset on the right, without badges and on a clean background" loading="lazy" style="display:block;width:100%;max-width:894px;margin:40px auto 16px;border-radius:12px">

The colours, stripes, name and number stay. The badges, the creases and the background are gone.

<div class="posters posters--docs">
<img src="/images/projects/jerseygen-single.jpg" alt="Single Asset: choose an AI model and fill in the team, player name and kit number" loading="lazy">
<img src="/images/projects/jerseygen-batch.jpg" alt="Batch Automation: upload a ZIP file with multiple reference images" loading="lazy">
<img src="/images/projects/jerseygen-queue.jpg" alt="Production Queue, still empty" loading="lazy">
</div>

- **Single Asset:** one reference image, one jersey.
- **Batch Automation:** upload a ZIP with many reference images and let the tool work through them.
- **Production Queue:** see what is being made.
- **A choice of six AI models,** including one that supports transparent backgrounds.
- **The right size for the game:** this came in a later update, because the first image models didn't have that option. Before that, I resized the jerseys by hand.

I built the tool with Claude Code, and a developer helped me with the hosting.

## The jerseys in use

**I made these images for Legends of the Month, with jerseys from the tool.**

<div class="posters" style="grid-template-columns: 1fr">
<img src="/images/projects/jerseygen-own-wide.jpg" alt="My Legends of the Month design in a wide format: three marble statues between six player cards with generated jerseys" loading="lazy">
<img src="/images/projects/jerseygen-own.jpg" alt="The same design in a taller format, with the statues on the left and the six cards on the right" loading="lazy">
</div>

The jerseys come from different clubs, countries and years, but in the same style they look like one set.

My colleagues use the tool for their own designs too. They made these two:

<div class="posters" style="grid-template-columns: repeat(auto-fit, minmax(max(280px, 40%), 1fr))">
<img src="/images/projects/jerseygen-legends-gold.jpg" alt="A colleague's design: a game character with a golden ball next to six cards with generated jerseys" loading="lazy">
<img src="/images/projects/jerseygen-legends-marble.jpg" alt="A colleague's design: three marble statues next to six cards with generated jerseys" loading="lazy">
</div>

## From template to export

**A Center Popup or App Inbox image needs more than a jersey. It also needs the player's details and translations, so I automated those as well.**

I wrote a script, also with Claude Code, that fills our Photoshop template for these images:

<div class="flow" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))">
<div data-reveal="up" style="--d:0ms"><b>01</b><strong>Collect</strong><span>It gets the details of all players from our internal tools.</span></div>
<div data-reveal="up" style="--d:100ms"><b>02</b><strong>Translate</strong><span>It gets the translations in all 22 languages through the Crowdin API.</span></div>
<div data-reveal="up" style="--d:200ms"><b>03</b><strong>Fill in</strong><span>It puts everything in the right place in the Photoshop template.</span></div>
<div data-reveal="up" style="--d:300ms"><b>04</b><strong>Export</strong><span>It exports every file with the right name, ready for the CRM team to upload.</span></div>
</div>

The file names matter as much as the images. I saw the same with the World Cup teams in [Quick Match](/projects/quickmatch): when every name follows the same pattern, the next step can be automated too.

## Impact

<!-- impact -->

Designers and marketeers still use the tool today, and its jerseys appear in the game regularly.
