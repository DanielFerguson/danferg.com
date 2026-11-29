---
layout: ../../layouts/ProjectLayout.astro
title: Airproxy
seoTitle: "Airproxy: an edge cache for the Airtable API"
description: An edge-first cache and proxy that made Airtable practical as a production backend without inheriting rate limits, attachment constraints, or operational fragility.
tags:
  - Developer tools
  - Cloud infrastructure
  - SaaS
featured: false
period: "2023"
status: Archived product
role: Co-founder / product / engineering
imageKey: airproxy
imageAlt: "Airproxy homepage headline “Use Airtable in production; fearlessly.” with a public-launch banner and copy about avoiding Airtable rate limits."
canonicalUrl: /projects/airproxy
publishedDate: "2022-12-13"
updatedDate: "2026-07-10"
---

## Where Airtable broke down in production

Airtable is hard to beat on the editing side. Non-technical teams can model records and update content in an interface that feels like a friendly spreadsheet rather than a clunky CMS. The trouble starts when you try to serve customer-facing traffic straight from it.

At the time, the API capped requests at five per second, attachment URLs were changing, and hitting Airtable live meant putting a fragile external dependency in the middle of production. Most teams ended up migrating to a traditional CMS or hacking together an internal cache, which gave up much of the simplicity that drew them to Airtable in the first place.

I ran straight into this while working as CTO at Imperial Wealth. Our small dev team supported five fairly independent business units, each with its own customers, content, and release cadence. Airtable let subject-matter experts update information directly, yet keeping the glue between Airtable and our customer apps standing up became a constant maintenance headache.

## The internal workaround that hit its limits

My first fix was a pragmatic Laravel proxy running on AWS. It cached Airtable responses so our apps stayed up without asking content teams to change how they worked.

It held together right up until traffic spikes exposed its weak spots. On Saturdays, roughly 90% of our users could be online at the same time while internal staff were editing records underneath them. Cache invalidations, sudden request bursts, and a single server combined into the sort of outage that needed a manual restart at the worst possible time.

That pushed a straightforward question: could we keep everything teams loved about editing in Airtable while removing the production risk altogether?

## Turning the fix into a product

Airproxy was our productised answer, built with a co-founder and [launched in early 2023](/articles/launching-airproxy). It sat as an edge caching layer between Airtable and client apps so teams didn't have to migrate data, retrain staff, or switch tools.

Requests were cached at the edge close to users instead of repeatedly hitting Airtable's rate-limited API, absorbing traffic spikes across distributed infrastructure rather than a single box. Static files and attachments were delivered independently of Airtable's attachment limits, and API credentials plus the underlying base schema stayed hidden behind the proxy instead of leaking into client apps.

We built the edge and caching layer on Cloudflare Workers, KV, and Durable Objects, used Node and Upstash QStash for background jobs, and built the customer-facing product with Next.js, Tailwind, and Vercel.

## Where it landed

Airproxy is now archived, though taking it from an internal patch to a public developer tool was worth the build. Code written to rescue your own team can get away with tribal knowledge, rough edges, and the occasional manual prod. Once you hand it to people who weren't in the room when you built it, you have to replace those shortcuts with safe defaults, clear failure modes, and a clean onboarding path.

It also sharpened my taste in developer tooling: the most useful infrastructure gets out of the way, removes an ongoing source of production stress, and lets teams keep using the editing workflows that already work for them.
