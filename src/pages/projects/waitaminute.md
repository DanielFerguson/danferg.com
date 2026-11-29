---
layout: ../../layouts/ProjectLayout.astro
title: WaitAMinute
seoTitle: "WaitAMinute: a Chrome extension to pause distractions"
description: A privacy-conscious Chrome extension that adds configurable friction before distracting websites, turning an automatic visit into a deliberate choice.
tags:
  - Behaviour design
  - Browser extension
  - Digital wellbeing
featured: false
period: "2025"
status: Open-source prototype
role: Creator / product / extension engineering
externalUrl: https://github.com/DanielFerguson/waitaminute
externalLabel: View source
imageKey: waitaminute
imageAlt: "WaitAMinute settings with soft and hard blocks for reddit.com, youtube.com and x.com beside a 26-second countdown with a maths-problem bypass."
canonicalUrl: /projects/waitaminute
publishedDate: "2026-07-11"
---

## Interrupting muscle memory

Most visits to a distracting website don't start with a real decision. You open a new tab, type a familiar letter, and muscle memory finishes the job before you've even asked whether you meant to go there.

Traditional site blockers treat that as an all-or-nothing rule: either the site loads or it's locked out. I built WaitAMinute to test a lighter middle ground. What if the browser simply added enough friction for your intention to catch up with your habit?

WaitAMinute is a Chrome extension that steps in before chosen websites load. Rather than assuming every visit is bad, it buys you a short pause so you can decide whether going through is actually worth the detour.

## Configurable friction instead of hard bans

You add any domain you want to slow down, pick whether the rule runs all the time or only on certain days and hours, and choose a soft or hard block. When you navigate to a matching site, the extension holds the page back.

On a soft block, you can pass through after a configurable countdown timer, a simple maths problem, or an optional Cloudflare Turnstile challenge. Finishing the challenge opens a temporary bypass for a set number of minutes, so a deliberate visit doesn't turn into a fight on every click. A hard block drops the bypass completely for the scheduled window.

The real design balancing act was making that interruption noticeable enough to break the reflex without making it so annoying that you disable the extension in frustration. Different sites earn different rules, and setting them while you're thinking clearly turns the browser into a simple commitment device for the moments when your focus slips.

The popup also keeps a rolling 14-day tally of blocked attempts versus completed challenges, broken down by domain. A high block count on its own doesn't mean much; the more revealing number is how often the pause convinced you to close the tab instead of pushing through. Those stats stay secondary on purpose, just enough to spot your own habits without turning focus into another productivity score.

## Built locally with no backend

Anything that watches where you browse should keep its data footprint minimal. WaitAMinute has no server, no user accounts, and no external analytics. Your blocked domains and schedules live in Chrome's synchronised extension storage, and your 14-day stats stay in local extension storage. The optional Turnstile mode is the only setting that talks to an external service; the countdown and maths options work completely locally.

Under the hood, it's a Manifest V3 extension written in plain HTML, CSS, and vanilla JavaScript. A content script runs right at the start of navigation, matches the hostname (including subdomains) against your rules and schedules, and puts a preload shield over the viewport while settings load. That timing is crucial: if the distracting page flashes into view before the block appears, half the habit loop has already won. A background service worker handles settings migrations and short-term stats, and storage-change listeners update rules live without restarting the browser.

## Where it stands

WaitAMinute remains an open-source prototype. Building it was a good reminder that removing every scrap of friction only helps when someone actually wants the outcome. When software makes an impulsive habit effortless, adding a brief, respectful pause can be the more helpful interface.
