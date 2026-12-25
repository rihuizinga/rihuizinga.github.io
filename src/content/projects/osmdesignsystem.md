---
title: A Design System for OSM
shortTitle: OSM Design System
summary: A colleague designed a new UI for OSM in Photoshop. I turned it into a design system in Figma, with colours, text styles and components the team can use again.
cardSummary: I turned a new UI made in Photoshop into a design system in Figma, with colours, text styles and reusable components.
cover: /images/projects/osmdesignsystem-cover.jpg
hoverImage: /images/projects/osmdesignsystem-transfers.webp
groups: [OSM]
order: 0.3
featured: false
role: Product Designer
duration: "2026"
tools: Figma, Claude
team: New UI designed by a colleague, design system and components by me
tags: [Design System, Components]
ribbons: [Design System, Figma]
ribbonColor: blue
---

## The problem

**The new UI for OSM only existed as Photoshop files.**

A colleague designed a new look for OSM, with the menu buttons on the left instead of a hamburger menu. This is closer to our other games. But if one colour changes in Photoshop, you have to change it in every screen by hand, and it's hard to see which parts are the same.

It was also a good moment to start. **OSM has been around for 25 years, and it never had a design system.** The Android developers were planning to move from Views to Compose, the new standard for Android apps. It's more modern and more future-proof, and you build screens out of reusable components. For that, a clean design system would be a big help.

So I rebuilt the design in Figma as a design system: **one place for the colours, the text and all the parts.**

## Colours and text

**I started with the basics.** Nine colours, each in ten steps from light to dark. Within one colour only the brightness changes, so all the steps fit together.

![Nine colours in ten steps from light to dark: grey, red, orange, yellow, green, turquoise, blue, dark blue and purple](/images/projects/osmdesignsystem-colors-2.webp)

And seven text sizes in Saira Condensed, each in bold and a lighter version.

![Seven text sizes from 24 to 10 pixels, each in bold and a lighter version](/images/projects/osmdesignsystem-type.webp)

## Giving colours a role

**"Yellow" tells you what a colour looks like, but not when to use it.** So I looked at how Material Design, Google's design system, handles this. There, a colour first gets a role, and the parts of the screen use that role instead of the colour itself.

I did the same for OSM. Yellow 500 is the colour, "primary title" is its role, and every normal tile uses that role for its title. If we want another colour for titles, we only change it in one place.

![Three colours with their role and where you see them: yellow for the title of a tile, dark blue for the title when you can claim, and blue for the border of a tile](/images/projects/osmdesignsystem-names.webp)

## Not everything can be a token

**A design system often has three layers of names, called tokens.** The primitive layer says what colour it is, the semantic layer says what it's for, and the component layer says where it's used. Each layer points to the one before. So if you change blue 700, every border that uses it changes too.

That sounds logical, but I got stuck on it. Is "claim" a role, or does it belong to the tile? Does every component need its own names, or is a role enough? You can keep moving things from one layer to another without getting any further.

And then there were the gradients. **In Figma you can't save a gradient as a token, only as a style.** The two colours inside it can come from the first layer, but the gradient itself can't get a semantic or component name that points back to them. For OSM that was a big problem, because almost every tile, button and event has a gradient. The most important colours in the UI didn't fit in the three layers.

![Three layers of tokens: one colour can go from primitive to semantic to component, but a gradient stops after the primitive layer and is saved as a style](/images/projects/osmdesignsystem-layers.webp)

**Text had the same problem.** The font, size and weight can each be a token, but a complete text style, like a bold Heading 4, works better as a style. Then you choose one thing instead of three.

This was difficult, because the developer wanted everything in tokens. That makes sense for code, where one list with all the values is the easiest to work with. But Figma has its own limits, and **not everything in a design system can be saved as a token there.**

So it became a mix: **tokens for single values, like colours, sizes and padding, and styles for combinations, like gradients and text.** It's less neat than the theory, but it fits how OSM really looks and what Figma can do.

## Small parts

**The bigger components are made of small parts, like a progress bar.** The checkered areas are empty spots for an image, like a club logo.

![Small components: a progress bar in five levels, rows for the league table, and circles for the last five results](/images/projects/osmdesignsystem-parts.webp)

## Tiles

**Almost everything in the new UI is a tile,** so that became the most important component. It comes in five sizes, and it can look different depending on what's going on in the game.

![The same tile as default, inactive, event and claim](/images/projects/osmdesignsystem-states.webp)

## From Photoshop to components

**With the components, I rebuilt the real screens.** This is the Squad screen my colleague designed:

![The Squad screen in the new UI, with the menu on the left, designed by a colleague](/images/projects/osmdesignsystem-photoshop.webp)

And this is the same screen with my components on top. The faded parts are the original design.

![The Squad screen rebuilt with components, on top of the faded original](/images/projects/osmdesignsystem-squad.webp)

I did the same for other screens. They all use the same tiles, with different images and text.

![The Transfers screen rebuilt with components](/images/projects/osmdesignsystem-transfers.webp)

![The Training screen rebuilt with components](/images/projects/osmdesignsystem-training.webp)

![The Rewards screen rebuilt with components](/images/projects/osmdesignsystem-rewards.webp)

## When the design changed

**The new UI wasn't completely final yet when I made the design system.** After a test, the team decided to make changes to it.

That's when it was good that the design system was already there. The team could update the components more easily, instead of changing every screen one by one. They also had a good overview of all the tiles, states and styles, so it was clear what was there and what had to change.

## Where it is now

**The design system is on hold for now.** I moved to another game, Football Head Coach, and the OSM team decided not to continue with it at the moment.

It showed me that a design system is never really finished. After you build it, someone has to look after it. I involved the team while I was making it, but that's not enough on its own. Working with components, variables and styles in Figma is a skill that takes time to learn, so handing over a design system also means making time for that.

**I still believe this base is valuable.** We put a lot of thought into it and discussed it with the developers, so whoever continues doesn't have to start from zero. The Android app also still has to move to Compose at some point, because Google [doesn't add new features to Views anymore](https://android-developers.googleblog.com/2026/05/android-ui-development-is-compose-first.html). Then a design system with clear components will be useful again. With the help of Claude, it will also be easier to pick up than before. The [OSM prototype](/projects/osmprototype/) I made later can help too, because it has all the assets in one place.

## What I learned

1. **Just start somewhere** You can get lost in naming conventions and token logic: which layers do you need, what belongs in the semantic layer, and what do you call everything? I read a lot about it, but at some point it's better to just start. Making an overview of what is already there helped me most. Once you see all the colours, texts and parts together, it's much easier to decide on names, and you can still change them later.
2. **Claude can show you what's already in the code** A game that has been around for years already has its own logic, even if nobody wrote it down. We used Claude to go through the code and make an overview of the fonts, tiles and padding that were already there. That helped us get started, because we could build on what the game already uses instead of making everything up from zero.
3. **Don't pick colours by feeling** The game now has around 100 different shades of blue. That happens when everyone picks a blue that seems to fit well with the rest. In the design system, every colour has fixed steps, like Blue 100, Blue 200 and Blue 300. The hue and saturation stay the same, and only the brightness changes. That way the shades always fit together, and you choose from a small, fixed set instead of adding blue number 101.
4. **Rules are a base, and you can break them for a good reason** I started with one scale per colour, to keep everything consistent. But then a blue gradient only goes from light to dark, and I think a gradient gets interesting when the hue changes too. I struggled with the balance between unity and variety, and in the end I broke my own rule. There are now three scales of blue: turquoise, blue and dark blue. The rule is still the base, but this was a good reason to break it.
5. **Name a colour after its role, not its place** My first gradients were named after the spot where I used them, like "header background" and "default tile background". Those two were exactly the same blue. With names like that, you need a new one for every new part, and if the blue changes, you have to remember all of them. In the second version it's just called "default", so you can use it anywhere.
6. **Test components with real content** An empty tile almost always looks good. When I rebuilt the real screens, I saw how different the content is: "Tactics" is one short word, but "Earn free 50 Boss Coins per invited friend" needs two lines. Some tiles also need a timer, a progress bar or an event label, and a doctor without injured players should look inactive. You only find those things when you use real screens.
7. **Small parts save the most work** The same progress bar is used for Match Preparation, Quick Match and Missions. Because it's one component, a change to the bar shows up in all of them. So it's worth getting the small parts right first, before you make the big ones.
