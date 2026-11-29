---
layout: ../../layouts/ProjectLayout.astro
title: AutoFarm
seoTitle: "AutoFarm: a Rust and Bevy farming automation game"
description: An unreleased Rust and Bevy farming game where players learn the work by hand, then reclaim time by configuring drones and machines to do it well.
tags:
  - Game development
  - Rust / Bevy
  - Automation
featured: true
visible: false
period: 2026–present
status: Unreleased / in development
role: Creator / game design / Rust engineering
externalUrl: https://github.com/DanielFerguson/autofarm
externalLabel: View source
imageKey: autofarm
imageAlt: "AutoFarm's pixel-art opening: the farmer beside an empty fenced plot, a goal to inspect the workshop, and story text setting up the farm."
canonicalUrl: /projects/autofarm
publishedDate: "2026-07-11"
---

## Why I started making it

AutoFarm pulls together a few parts of my life that rarely sit in the same repo: a long-standing love of farming games, software engineering, running a [real agricultural business](/projects/ferguson-livestock), and an ongoing fascination with drones and autonomous farm gear.

It's an unreleased top-down pixel-art farming game built in Rust with the Bevy engine. You play a software engineer who has put their savings into taking over their parents' small Australian property. Before you can afford any clever gear, the farm has to earn money, so the opening starts on the ground: inspect the workshop, prep the soil, plant wheat, water it, manage weeds, harvest, sell the crop, and gradually repair what's been run down.

## Learning the work before automating it

Plenty of automation games hand you machines straight away. I wanted AutoFarm to earn them. The core loop starts with doing a job by hand until expanding your paddocks makes watering, weeding, and checking crops noticeably tedious. Once you've felt that load yourself, you automate the task with a machine and a clear assignment, keep the equipment running when straightforward problems come up, improve the setup through research and upgrades, and use the freed-up time to expand into bigger fields, new crops, or contracts.

Doing the manual slice first means the first time a drone flies out and waters a dry crop tile, you recognise immediately what it just saved you from. Every working machine needs to genuinely give time back rather than swapping one repetitive chore for an equally annoying maintenance chore.

In the current build, that manual farming loop and the story through to the workshop and laptop are playable end to end. Wheat moves through eight visible growth stages from seed to withered crop, needs water at three clear checkpoints, builds water stress when neglected, develops light or heavy weeds, and yields between one and five units depending on care and harvest timing. Early rules are deliberately forgiving: neglected wheat loses yield instead of vanishing overnight, and a late crop can still be harvested, so the first paddock teaches observation rather than punishing mistakes.

## Shifting from in-game coding to a farm laptop

Early on, I pictured players writing code inside the game to control machines. As I built it out, it became clear that approachable visual automation was a much better fit for the core game than turning it into an IDE exercise.

Instead, you open a portable laptop that detaches the camera into an aerial planning view while your character stays put. It's designed like a calm farm tool: an equipment list, job selector, map tools, assignment summary, battery and status readouts, and explicit run and pause controls.

The first real job is deliberately tight. You select a homemade quadcopter, pick `Water once`, paint a freeform work region on the map, mark any avoidance areas, review validation, and hit run. The drone waters every eligible crop tile, flies back to its pad, and reports what happened in plain English. Coding might still return much later as an optional mastery layer, though nobody will need it to play or enjoy the farm.

## How it's built in Rust and Bevy

Half the draw of AutoFarm is the game itself; the other half is learning game development properly in Rust 2024 and Bevy's entity-component-system architecture.

The codebase favours small, explicit systems covering movement, farming, crop lifecycles, interaction, economy, progression, workshop state, the laptop, and local save/load. Ground state, moisture, crops, weeds, yield, objects, and progression live as clean logical state, and the visible tile world derives from that state. Keeping the simulation decoupled matters directly for automation: manual tools, quadcopters, and future ground bots all act on the exact same farm rules, so a watered wheat tile behaves identically whether you or a drone watered it.

Visually, it aims for crisp, warm pixel art at a readable tile scale on a small Australian property rather than a sterile endless grid.

## Where the build stands now

The v0.5 milestone is complete and packaged as a macOS build. It covers the opening story, manual farming economy, workshop repair goal, portable laptop and aerial planning shell, animated water, collisions, dialogue, crop inspection, variable yields, selling, and local save/load.

Right now, I'm working on v0.6: the first working drone. The bar is concrete and simple: assign a watering job without writing a line of code, then watch at least one dry crop tile visibly turn watered because of that plan. Live drone flight, battery recovery, the daily rhythm, and a friend-ready vertical slice are still in progress.

Building a game has been a useful stretch compared to regular software work. In product apps you try to hide complexity; in a game you have to make the underlying systems legible and satisfying to interact with. Longer term, I'd like to add battery care, machine upgrades, Australian heat and weather, ground bots, neighbour contracts, and Farming, Engineering, and Automation masteries. First, though, it has to nail one manual chore, one real bottleneck, and one drone that clearly earns its keep.
