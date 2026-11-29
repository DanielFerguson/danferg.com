---
layout: ../../layouts/ProjectLayout.astro
title: WP Flame
seoTitle: "WP Flame: a WordPress performance flight recorder"
description: A self-hosted performance flight recorder for dynamic WordPress that turns bounded request traces into clear evidence for fixing slow sites.
tags:
  - Developer tools
  - Performance engineering
  - Commercial software
featured: false
visible: false
period: 2026–present
status: Pre-release / design partners
role: Founder / product / engineering
externalUrl: https://wp-flame-web.vercel.app/
externalLabel: Explore WP Flame
imageKey: wp-flame
imageAlt: "WP Flame sample trace of a WooCommerce product request, showing capture completeness, span counts and a timeline split by plugin, theme and database."
canonicalUrl: /projects/wp-flame
publishedDate: "2026-07-11"
---

## Why I'm building WP Flame

WordPress performance complaints usually arrive vague: checkout stalls occasionally, the editor feels sluggish, or an update seems to have slowed the whole site down. Front-end speed tests confirm the symptom, yet every dynamic request is still running plugins, themes, database queries, hooks, and external API calls on the server. Pinning down what actually caused the delay often burns hours reproducing the issue, toggling plugins off one by one, digging through logs, or waiting on a host.

WP Flame is my attempt to shorten that loop. It's a self-hosted WordPress performance monitoring and diagnosis plugin that records a bounded request, lays out where observed time went, and helps a developer or site operator pick the right next step.

It's still in development, built in public alongside a paid design-partner programme. Real slow workflows are the test: is the trace easy to read, does it change what someone investigates next, and does it save enough expert time to earn recurring revenue?

## A flight recorder instead of an optimiser

WP Flame is deliberately built as a performance flight recorder, not an automatic caching or speed-optimisation plugin. It won't rewrite code, cache pages, or promise a green score; its job is making dynamic WordPress execution visible.

An administrator captures a real slow route or workflow and inspects it as an interactive timeline. Supported lifecycle phases, compatible database queries, WordPress HTTP API calls, and focused hook callbacks appear as spans sized by observed time. Attribution maps that work back to the best supported WordPress owner (core, a plugin, a theme, or another known source) so a developer can hand off a clear finding instead of a hunch. After making a targeted change, you repeat a compatible capture to verify whether the workflow actually got faster, stayed flat, or remains inconclusive.

## Honest instrumentation boundaries

Performance tools carry an awkward responsibility: observing a live site without pretending measurement is free or omniscient. WordPress makes that trickier because hosts, caching layers, database drop-ins, plugin combinations, and request types all affect what a plugin can reliably observe.

To handle that cleanly, WP Flame uses three instrumentation modes. Conservative mode sticks to lower-risk lifecycle and HTTP activity; standard capture adds compatible database spans; and a time-boxed deep mode inspects supported WordPress callbacks when you need finer detail. Sampling, bounded span counts, retention limits, redaction, and compatibility-aware fallbacks are built straight into the core product.

Just as important, every trace has to state what it couldn't see. Missing telemetry is marked as unknown, never zero. An unavailable counter shouldn't quietly inflate a score, and the widest measured span isn't presented as a guaranteed root cause without supporting evidence. Designing around that honesty takes more effort, though it's what makes the output trustworthy when you're diagnosing a live site.

## How it's built and packaged

I'm building the full plugin and surrounding product: instrumentation architecture, trace and span model, local storage, privacy defaults, performance findings, interactive admin UI, CLI tools, release process, and compatibility testing. To keep runtime overhead low, PHP handles the WordPress-native instrumentation and storage while the admin interface uses focused JavaScript and CSS rather than a heavy framework bundle.

On the marketing site, an illustrative trace sits upfront before anyone has to install a plugin, alongside plain language about measurement boundaries and specific headaches like slow WooCommerce checkouts, `wp-admin` delays, sluggish external APIs, cron bottlenecks, and post-update regressions. Roadmap items and sample traces stay clearly labelled so the site doesn't promise capabilities the current build hasn't earned yet.

## Testing a small commercial software model

WP Flame is also a commercial experiment: can I build a focused tool once, support it properly, grow it through practical content and eventually paid acquisition, and earn recurring revenue without turning every customer into bespoke consulting?

The plan is a Community edition capable of diagnosing a real incident on its own, paired with a future Pro edition for ongoing workflows: longer trace history, controlled monitoring, before-and-after comparisons, professional reporting, and support. Before putting heavy work into licensing infrastructure or paid ads, I'm testing time to value, willingness to pay, support load, and repeat usage directly with founder-led design partners.

## Where it stands

WP Flame is still pre-release with design partners. So far, building it has confirmed two things: a developer tool earns trust as much from what it refuses to overclaim as from what it measures, and keeping the business scope tightly tied to one painful job is the best way to make the work compound across customers.
