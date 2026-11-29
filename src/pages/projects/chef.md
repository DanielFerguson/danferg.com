---
layout: ../../layouts/ProjectLayout.astro
title: Chef
seoTitle: "Chef: conversational meal-planning Agent Skills"
description: A meal-planning application prototype distilled into two conversational Agent Skills with transparent Markdown memory.
tags:
  - Product design
  - Agent Skills
  - Local-first AI
  - Household planning
featured: false
visible: false
period: "2026"
status: Application prototype archived / Agent Skills 0.2.0
role: Creator / product / full-stack & AI engineering
externalUrl: https://github.com/DanielFerguson/chef-skills
externalLabel: View source
caseStudyLabel: Case study
visualLabel: PRODUCT THESIS / CONVERSATION_TO_MEMORY
imageKey: chef
imageAlt: Chef meal-planning concept showing a natural-language request becoming a structured week of dinners
hideScreenshot: true
canonicalUrl: /projects/chef
publishedDate: "2026-07-17"
updatedDate: "2026-08-24"
---

## The fortnightly dinner ritual

Every couple of weeks, my wife and I sit down to figure out what we're eating. We talk through the week ahead, pick meals that sound good, pull together a grocery list, remember what's run out, and eventually put an order in.

It works, though it can easily swallow a few hours. I started Chef to keep the freedom of shopping for ourselves while cutting out the repetitive coordination: who's eating, what worked last time, which nights are busy, what's already in the pantry, and whether the final shop still resembles the plan.

## Starting with a full web app

The first version of Chef grew into a substantial private Laravel, Inertia, and React application. It handled everything from a planning chat through editable meal plans, household constraints, versioned recipes, traceable grocery lists, cooking progress, and person-by-person feedback.

Its guiding product rule was simple:

> Conversation is the primary interface for intent; structured state is the source of what the household actually decided.

That distinction still holds up. An allergy, preference, planned meal, grocery item, or bit of feedback shouldn't disappear the moment a chat scrolls away. The prototype proved the workflow made sense, though it also made clear how much web infrastructure I'd have to host and maintain before another household could even try the useful part.

## Why the first Agent Skills version was still too heavy

Next, I distilled the product into five portable Agent Skills backed by a Python utility and SQLite, which became Chef 0.1. It carried over the best parts of the web app's data model: explicit safety records, immutable recipe versions, plan and grocery states, traceable approvals, and verified basket quantities.

It was technically tidy, yet it still asked someone planning dinner to operate a miniature records system.

That mismatch showed up fast in normal use. A real exchange might start with a few dinner ideas, move to "let's do the chicken schnitzel", and jump straight into the recipe and a single-serve calorie estimate for Bevel. Another week is just "we had the burgers", "what's left?", and "we already have rice and soy sauce". None of those moments benefits from internal IDs or formal approval phrases. The database was solving problems the public skill didn't have yet.

## Stripping it back to Markdown in 0.2

Chef 0.2 pares the public release down to two skills. The main `chef` skill covers household setup, meal planning, recipes, cooking guidance, nutrition estimates, and feedback, while `chef-prepare-shop` handles grocery lists and explicitly requested basket filling.

On local Codex, the durable state is plain Markdown inside `~/Documents/Chef`:

- `MEMORY.md` holds household details, explicit safety requirements, preferences, planning defaults, usual staples, and a compact current-plan checklist.
- `plans/YYYY-Www.md` keeps the full week, temporary pantry notes, grocery list, recipes used while planning, and reported outcomes.
- `recipes/<slug>.md` is only created when someone explicitly asks to save, favourite, or repeat a recipe.

It's intentionally simpler. You can open the files, edit the wording yourself, add your own headings, and back them up however you like. Before writing anything, the skill re-reads the file and patches only the relevant section so custom headings stay intact. Built-in agent memory can still act as a quick recall cue, though the Markdown files remain the household's source of truth. On a host without local file access, Chef runs for that session and tells you plainly that nothing was saved.

## Remembering without turning dinner into data entry

Clear facts get saved straight away. If you mention you love Korean food, hate mushrooms, or usually plan four dinners, Chef notes it without asking you to confirm what you just said. Direct allergies and safety rules are recorded and acknowledged immediately.

Ambiguous remarks get a quick check first. "We avoid peanuts" could mean a serious allergy, a household rule, or a mild preference, so Chef asks before writing it into the safety section. Casual feedback can become a preference note, never a silent allergy entry, and weakening an existing safety rule always needs an explicit instruction.

Plans work the same way. Saying "we had burgers" ticks off that meal, and "let's do the schnitzel tonight" moves it to tonight. The files stay structured enough to answer "what's left?", while you just talk normally.

## A clearer line around shopping

An early computer-use experiment successfully filled a real online grocery basket for review, though it also showed how brittle automated shopping is when retailer layouts change, sessions expire, products get substituted, or verification is uncertain.

Chef 0.2 keeps one sharp boundary: asking for a grocery list never touches your basket, whereas explicitly asking Chef to "fill my cart" does. That direct request is enough authority without reciting a confirmation token. Even then, Chef inspects and preserves whatever is already in your basket, works from absolute intended quantities, checks explicit dietary rules where current product details are visible, and verifies the final basket itself. If a line item can't be verified, it tells you which one instead of calling the shop done. Checkout, payment, fulfilment, address changes, restricted products, and order placement always stay with a human. Chef isn't endorsed by Coles, Woolworths, or any other retailer.

## What's out now

The public `0.2.0` release bundles the two instruction-only skills, three Markdown templates, an installable OpenAI plugin, portable Agent Skills packaging, synthetic acceptance cases, and deterministic release checks.

The [plugin ZIP](https://github.com/DanielFerguson/chef-skills/releases/download/v0.2.0/chef-plugin-0.2.0.zip), [portable Agent Skills ZIP](https://github.com/DanielFerguson/chef-skills/releases/download/v0.2.0/chef-agent-skills-0.2.0.zip), checksums, and source are all public, and the [0.1.0 release](https://github.com/DanielFerguson/chef-skills/releases/tag/v0.1.0) stays archived for anyone who prefers the SQLite records version. OpenAI directory submission is still a separate step.

This version feels much closer to what I originally wanted: enough transparent memory to make the next conversation easier, in files a person can inspect, without asking a household to learn the machinery behind it.
