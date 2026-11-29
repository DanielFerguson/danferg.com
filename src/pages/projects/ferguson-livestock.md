---
layout: ../../layouts/ProjectLayout.astro
title: Ferguson Livestock
seoTitle: "Ferguson Livestock: Murray Grey stud and beef boxes"
description: A Murray Grey cattle stud and farm-direct beef business in Snake Valley, combining farm operations, decision-support software, brand, ecommerce, and delivery.
tags:
  - Agribusiness
  - Decision support
  - Brand strategy
  - Ecommerce
featured: true
period: 2022–present
status: Active venture
role: Co-founder / operations / brand / product & engineering
externalUrl: https://www.fergusonlivestock.com.au
externalLabel: Visit Ferguson Livestock
imageKey: ferguson-livestock
imageAlt: "Ferguson Livestock homepage, “Raised here. Delivered by us.”, showing beef boxes sold out, cuts still available, and 5kg and 10kg box prices."
canonicalUrl: /projects/ferguson-livestock
publishedDate: "2026-07-11"
updatedDate: "2026-07-16"
---

## Starting in Snake Valley

Ferguson Livestock is the commercial cattle operation and Murray Grey breeding stud that my wife, Tahlia, and I are building on our property in Snake Valley, Victoria. We started it because we wanted something of our own in agriculture that could carry our name, grow alongside us, and connect what happens in our paddocks directly with the people buying the beef.

The stud and the commercial side support each other. Breeding Murray Greys keeps our long-term focus on temperament, structure, quality, and reputation. Selling farm-direct beef gives us a direct relationship with local customers rather than sending every animal into an anonymous supply chain.

## Getting beef from the paddock to a customer's freezer

The website is the visible part of the business, though most of the work happened long before anyone reached a checkout. Before we could sell a single box, we had to improve infrastructure on the property, build routines for managing the herd, and form reliable relationships with processors and suppliers.

Selling meat direct to the public also brought a steep learning curve around compliance and logistics. We had to work through licensed processing, professional packaging, labelling, cold-chain handling, storage, transport, home delivery, and farm pickup. Every choice had to hold up on delivery day: the right cuts, held at the right temperature, packed cleanly, matched to the right order, and handed directly to the customer. There was no neat manual for how livestock, compliance, suppliers, packaging, logistics, customer communication, and cash flow fit together, so we built the operating routine as we went.

We decided early to sell through periodic beef drops instead of pretending a small farm has year-round stock. Each drop offers 5kg and 10kg Murray Grey beef boxes alongside whatever individual cuts are available from that batch, with personal delivery across the Ballarat region or farm pickup by arrangement in Snake Valley.

That meant reconciling two very different timetables. Cattle finish on an agricultural schedule, while customers expect a straightforward online checkout. We needed a way to announce upcoming drops, explain what goes into a mixed box, release a fixed batch without overselling, take payment, coordinate deliveries, and still give people something useful to do once the boxes sell out. That's why the business runs on a wait list, limited drops, live stock counts, separate sold-out states for boxes and individual cuts, and personal follow-up around delivery. The limited stock is simply what a small herd produces.

## Running the drops through the website

I designed and built [fergusonlivestock.com.au](https://www.fergusonlivestock.com.au) to run those drops cleanly rather than sit around as a static brochure. It uses Astro and TypeScript, with Stripe Checkout for payments and Upstash Redis tracking live stock and reservations.

When stock is tight, the ordering flow reserves inventory atomically so two people can't buy the last box at the same time. If someone cancels checkout or lets a session expire, the stock returns automatically, and the payment lifecycle restores it whenever needed. The public site follows those exact states on its own: when a drop opens, orders go live; if the boxes sell out while individual cuts remain, those cuts stay available; once everything is gone, the page switches back to the wait list for the next release. That saves us from manually editing pages in the middle of a busy packing and delivery window.

The brand grew out of the same practical mindset. We wanted it to feel like us: serious about quality without getting precious about it. Two lines kept our decisions grounded: "premium without pretence" and "Raised here. Delivered by us." Customers see our property in Snake Valley, the cattle, our Murray Grey breeding programme and show activity, and the two people who will answer their questions and often deliver their order. I've handled the identity, positioning, photography, website, checkout flow, release messaging, wait list, and practical delivery updates, trying to make every step feel consistent from the first post announcing availability to the box arriving at a customer's door.

## Modelling the steer-buying decision

The storefront helps us sell finished beef, while an internal [beef profitability calculator](https://github.com/DanielFerguson/beef-profitability) helps with a harder call much earlier in the cycle: which steers to buy in the first place.

It compares two buying options side by side. We can buy lighter yearling steers and carry them through to finish, or pay more upfront for heavier grown steers that are closer to target weight. Neither wins every time. A cheaper steer can end up costing more once you count extra days on the place, extra feed, slower weight gain, and capital tied up for longer. A heavier animal shortens that window, though a high purchase price leaves very little margin for error.

In the tool, we can adjust head count, starting and target weights, purchase price, average daily gain, minimum holding period, mortality, transport and processing costs, dressing percentage, boxed-beef yield, and sale price. On the feed side, it models hay price, intake, and wastage alongside our barley and lupin mix. Everything recalculates live to show days on the property, total feed needed, cost per kilogram gained, boxed-beef yield, profit per head, margin, and break-even boxed-beef price for both options.

Because single-point forecasts can flatter a weak assumption, the calculator also runs base, conservative, and optimistic scenarios together, plus sensitivity tables for boxed-beef price, daily gain, grain prices, and target finish weight. Validation warnings flag inputs that look suspicious before a tidy profit number hides them.

That's become more useful as rainfall around us has grown less predictable. A dry stretch changes pasture growth, supplementary feed bills, how long we can comfortably carry cattle, and what it costs to finish them. The calculator can't predict the weather or replace paddock judgement, though it lets us stress-test a drier or pricier season before committing the money.

That financial discipline feeds directly into our longer-term farm work. Tahlia and I are putting real investment into soil health on ground that has seen little deliberate improvement for roughly 50 years. Soil testing tells us what's missing and how to address it, and protecting our margin on cattle purchases is what helps pay for those soil and pasture improvements. I built the calculator as a plain static browser tool in HTML, CSS, and JavaScript, paired with a generated spreadsheet version for offline use, specifically so every assumption stays open to challenge before it turns into an expensive mistake.

## How the drops have gone so far

Our most recent beef-box drop sold out in four minutes. For a young operation, that was strong confirmation that the offer, the audience we've built, and the drop process are working together.

What customers have said after cooking the beef has mattered just as much. The feedback on both the meat and the delivery experience has turned early curiosity into repeat interest. We'll only publish attributed testimonials once customers approve them; right now, quick sell-outs and returning buyers are the clearest signal we have.

## Where it stands

Building Ferguson Livestock has made "running a business" very literal. Software makes buying decisions clearer, checkouts calm, and stock counts dependable, yet it can't fix soil, mend a fence, prepare cattle, handle processing compliance, pack a box, hold a cold chain, or drive an order into town. Trust only lasts if the physical work and the digital experience keep the same promise.

From here, we're growing deliberately: improving the soil and herd, building the reputation of the stud, smoothing out each farm-direct drop, and keeping the operation personal as it gets more capable.
