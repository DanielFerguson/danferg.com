---
layout: ../../layouts/ProjectLayout.astro
title: Judgement Required
seoTitle: "Judgement Required: practical AI courses for work"
description: Practical AI courses for professionals who've been given Copilot, ChatGPT or Claude at work and now have to decide what to rely on.
tags:
  - AI at work
  - Online learning
  - Laravel
featured: true
period: 2026–present
status: Live site / courses in preparation
role: Founder / instructor / product & engineering
externalUrl: https://judgementrequired.com/
externalLabel: Visit Judgement Required
imageKey: judgement-required
imageAlt: "Judgement Required home page with the headline “AI is on your desk now. Judgement is still required.”, beside a black-and-white photo of Dan Ferguson speaking at a lectern."
caseStudyLabel: Case study
visualLabel: LIVE_SITE / HOME
canonicalUrl: /projects/judgement-required
publishedDate: "2026-11-02"
---

## Why I started it

Judgement Required is for professionals who've been given Microsoft 365 Copilot, ChatGPT, or Claude at work. A licence comes with a login and, if you're lucky, a policy. The harder questions start on the first real task: what's this actually good for in my job, what am I allowed to paste in, and if I send what it wrote, whose work is it?

It grew directly out of [Communiti Labs](/projects/communitilabs), where we built AI-supported analysis tools with councils and government agencies. In 2025 those tools processed and analysed more than 2.5 million community contributions. That figure proves a system running at scale, though it doesn't prove that every use of AI inside it was worth doing. Learning how to tell the difference is what these courses are about.

## The tool comes third

Every lesson follows the same four-step sequence, always in the same order:

1. Outcome: decide what a good result looks like, and who it's for, before opening a tool.
2. Work: map the whole job, including what it depends on, who checks it, and what can go wrong.
3. AI: use it where it actually helps, giving it what it needs and nothing it shouldn't have.
4. Evidence: compare the output against how the work was done before, counting review and rework time, then decide whether to adopt it, revise it, or stop.

The order matters. Saving ten minutes on a first draft means little if it costs someone else an hour to untangle, and sometimes a straightforward process fix beats AI altogether. Because the method isn't tied to any single product, it works in whichever tool a workplace has approved.

## Two courses, one method

AI Without the Magic is the free introduction: 10 lessons running about 58 minutes, with a shorter 41-minute track for people already using AI day to day. Learners work through ordinary workplace tasks from the initial prompt right through to a checked result.

Redesigning Work with AI is the paid course: 15 lessons running roughly three hours, aimed at people who now have to show whether AI is genuinely improving the work. Learners trace one complete workflow, weigh AI against non-AI fixes, and build the evidence needed to adopt, revise, or drop the approach.

## Holding the courses to the same standard

A course about verifying AI output needs to show its own working, so three ground rules apply across the site. The prompts and replies shown in lessons are real ChatGPT exchanges kept word for word, mistakes and corrections included. Whenever a full piece of work requires workplace sources or clients that can't be shared from a real job, those fictional cases are clearly labelled wherever they appear. Articles and lessons cite their sources too, and any figures from my own past work spell out what they show and what they don't.

## Building the platform

I built the site as a server-rendered Laravel application using Blade and Tailwind CSS, with plain framework-free JavaScript for small interactions. Articles, lessons, and course outlines live as Markdown and YAML files in the repository, backed by a content check that parses every file the way the site does before anything gets committed.

Course availability and pricing come from runtime configuration and Stripe rather than hardcoded copy. The paid course can't be purchased until it's published and its Stripe Price is confirmed active, so the price a learner sees always matches what Stripe charges.

Lesson video runs through Cloudflare Stream, gated so playback only works for accounts with access to that lesson. Accounts support Google sign-in, passkeys, and authenticator-app two-factor authentication, and anyone who finishes a course receives a certificate of completion with a public verification page.

## Where it stands

Both courses are still in preparation and enrolment isn't open yet. The platform and articles are already live at [judgementrequired.com](https://judgementrequired.com/), including [four decision gates](https://judgementrequired.com/articles/should-your-business-use-ai) for evaluating a proposed use case and [a net-value calculation](https://judgementrequired.com/articles/calculate-ai-roi-hidden-operating-costs) that accounts for review, correction, and maintenance alongside drafting time.
