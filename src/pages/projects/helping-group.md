---
layout: ../../layouts/ProjectLayout.astro
title: Helping Group
seoTitle: "Helping Group: community tech born in Black Summer"
description: A community not-for-profit born during Australia's Black Summer bushfires, building practical digital tools for crisis response and recovery.
tags:
  - Social impact
  - Crisis response
  - Community technology
featured: true
period: 2020–present
status: Active initiative
role: Founder / president / engineering
externalUrl: https://helping.group
externalLabel: Visit Helping Group
imageKey: helping-group
imageAlt: "Helping Group homepage headed “Practical support in difficult moments.”, with links to explore Helping Homes, a notice that Helping Homes is on standby between emergencies, and a green band confirming ACNC registration since 2020 and that Helping Group never asks for money."
canonicalUrl: /projects/helping-group
publishedDate: "2022-08-31"
updatedDate: "2026-07-10"
---

## Starting with somewhere safe to sleep

Helping Group began during Australia's Black Summer bushfires. People were evacuating with almost no notice while thousands of other Australians were offering spare rooms, holiday homes, caravans, paddocks, and places for animals. The goodwill was everywhere, though there wasn't an easy way to match an offer with someone who needed it that night.

I built the first version of Helping Homes as a direct response. It was deliberately tiny: one PHP file, roughly 440 lines, because the useful deadline was measured in hours rather than product quarters. Hosts could list emergency accommodation quickly, and anyone leaving a fire-affected area could find somewhere nearby.

Within the first week, more than 5,000 beds had been registered across Australia and the site was seeing tens of thousands of visits a day. Australian and international media picked it up, though the part that actually mattered was simpler: strangers were opening their homes to strangers.

## Rebuilding under demand, and what the pace cost

Once traffic hit, an emergency single-file script wasn't going to cut it for long. Over a long weekend, I rewrote Helping Homes in Laravel to add proper tests, caching, security controls, and a codebase we could maintain and reactivate whenever conditions flared up again. Over time, the platform also expanded beyond spare rooms to cover livestock accommodation and agistment, because for rural families protecting animals often means protecting their livelihood too.

Working in the middle of an emergency changes what "good software" looks like. A polished workflow that lands after the fires pass helps nobody, and a rushed tool that puts vulnerable people at risk or adds noise for emergency responders makes things worse. Those constraints shaped a clear set of rules for the product:

- Make offering help take under a minute.
- Show people practical options without pretending to be an emergency authority.
- Keep the platform free and accessible.
- State plainly that hosts and guests have to make their own safety arrangements.
- Build for sudden traffic spikes, unreliable attention, and exhausted users.

As founder, I was bouncing nonstop between code and coordination: shipping fixes, speaking with people affected by the fires, supporting volunteers, fielding media calls, and putting enough structure around the work so others could jump in safely. That pace caught up with me, and I later wrote about the toll in [Burnout; let's talk about it](/articles/burnout-lets-talk-about-it).

## Growing into Helping Group

Helping Homes showed that a small, focused tool could organise community capacity that was already sitting there. It also pointed to the same pattern outside emergency housing: plenty of people wanted to help, they just didn't have a practical way to act.

By the following year, Helping Group was an ACNC-registered not-for-profit with more than 20 members working across five community initiatives:

- Helping Homes: connecting people and livestock affected by natural disasters with emergency accommodation and agistment.
- Our Move: helping communities prepare for future fire seasons.
- Support Them: making it easier to find and back local businesses.
- What's My Impact?: helping people see how their investments line up with their values.
- Rainbow Restoration: using collectible stories to make LGBTQIA+ history more visible.

Each project sat in a different domain, though all of them followed the same idea: spot where good intentions were getting stuck and build the smallest useful bridge.

## Where it stands and what stayed with me

Today, Helping Group remains active as a not-for-profit that never asks for money, and Helping Homes sits on standby between emergencies, ready to be reactivated when needed.

Building it shifted the direction of my work. It also left me fairly humble about what technology actually contributes in a crisis. Software doesn't create community resilience. The spare rooms, paddocks, local knowledge, and willingness to show up are already there; good software just makes them easier to find and safer to use.
