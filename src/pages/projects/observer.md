---
layout: ../../layouts/ProjectLayout.astro
title: Observer
seoTitle: "Observer: service monitoring for small teams"
description: A service-monitoring prototype that warned small teams before customers noticed, confirmed recovery, and kept uptime reporting straightforward.
tags:
  - Developer tools
  - Service monitoring
  - SaaS
featured: false
visible: false
period: "2022"
status: Private-beta prototype
role: Founder / product / engineering
imageKey: observer
imageAlt: "Observer landing page, “Let's take back your peace of mind”, above the private-beta dashboard with Teams, Reports and a last-30-days view."
canonicalUrl: /projects/observer
publishedDate: "2022-08-31"
updatedDate: "2026-07-10"
---

## The call you never want

Before I built Observer, we often found out about an outage at Imperial Wealth when a director started getting worried messages from customers. By the time the report reached the dev team, customers had already missed out and we were scrambling on someone else's clock.

[One Saturday morning](/newsletters/2022-05-16-lets-start-the-week-off-right), that flipped. Observer sent me a text the moment a production service went down. I opened AWS, checked the logs, restarted the service, and shipped a fix before customers realised anything had broken. A second text followed to confirm the service was healthy again. That morning summed up the whole product: the team running a service should hear about a failure before the people relying on it.

## Designing around the full incident loop

Running a basic uptime ping is easy. Turning a failed check into something a small team can act on quickly is harder. Observer continuously checked websites, APIs, and critical services, alerted the right person when something failed, showed how long it had been down, and sent a recovery confirmation so you weren't left guessing whether your fix actually worked. It also kept a plain incident history so repeat reliability issues stood out, and let teams share monitors instead of trapping operational knowledge with one developer.

Because Observer started on services I was already responsible for, early priorities stayed grounded: fast alerts, a usable mobile view, and recovery notices mattered straight away. From there, I opened a [private beta with friends and colleagues](/newsletters/2022-05-30-observer-mates-motivate-and-a-bit-of-burnout) running it against their own sites and infrastructure. Watching real users hit edge cases expanded the roadmap to include teams, a cleaner mobile dashboard, and better reporting, with Recharts powering compact, restrained charts.

Running a beta also forced me to build the unglamorous pieces founders tend to leave for later: explaining clearly what the product did, smoothing out onboarding, giving testers an easy feedback path, and sharpening the positioning. A monitoring engine can work reliably under the hood and still fall flat if people aren't sure what to connect or what happens when an alert fires.

## Keeping scope deliberately tight

The monitoring market already has plenty of mature tools. I wasn't trying to rebuild every metric, log, trace, and integration in an enterprise observability suite. Observer was aimed at founders and stretched technical leads looking after several products who needed immediate warnings and a clean dashboard without another system that needed its own dedicated operator. If a chart didn't help someone make a decision, I left it out.

## Where it landed

Observer stayed a private-beta prototype, though building it inside the real environment that sparked it proved how much precision matters in reliability tools. Missing an outage breaks trust immediately, while firing noisy alerts is just a slower way of getting ignored. Every useful decision came straight out of the real gap between receiving an alert, diagnosing the fault, pushing a fix, and watching the service come back online.
