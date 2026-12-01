---
layout: ../../layouts/ProjectLayout.astro
title: Murray Grey Aus
seoTitle: "Murray Grey Association Australia herd book platform"
description: A fast, field-ready website and searchable herd book for Murray Grey breeders, replacing a fragile set of WordPress sites with one maintainable platform.
tags:
  - Agricultural technology
  - Digital infrastructure
  - Software
featured: false
period: "2026"
status: Live client platform
role: Product design / full-stack engineering
externalUrl: https://murraygreyaa.com.au/
externalLabel: Visit Murray Grey Association Australia
imageKey: murray-grey-association-australia
imageAlt: "Murray Grey Association Australia homepage over Murray Grey cattle, with Find cattle, News, member Log in and Join MGAA links."
canonicalUrl: /projects/murray-grey-association-australia
publishedDate: "2026-07-11"
---

## Replacing a fragile WordPress setup

Murray Grey Association Australia commissioned me to replace a group of ageing WordPress sites that had become hard to maintain and had been compromised in the past. They needed more than a fresh coat of paint. The association wanted one dependable platform that could handle its public website alongside its day-to-day member and registry work without a tangle of separate sites and workarounds.

The main goal was cutting down moving parts so routine administration stayed straightforward and reliable. Bringing the public site, member login, news, breed information, and cattle records into one application and shared data model meant the public face of the association stays directly tied to the official records behind it.

## Opening up the herd book

Digital breed catalogues have usually been easier for big breed societies to justify, since they can afford heavy enterprise software. MGAA wanted to give its members that same utility without taking on enterprise costs or complexity.

The platform now includes a searchable public registry of more than 1,500 Murray Grey cattle. Breeders, prospective members, and commercial producers can filter animals by grade, sex, colour, breeder, and year letter, then click straight through to the details of an individual registration. Behind the public search, the same system handles the practical admin work of registering animals and keeping the herd book up to date.

The real value sits in the data model underneath. Rather than treating each animal as an isolated row, a registration stays linked to its original breeder, its current owner, and its lineage. When cattle change hands, the platform keeps both their provenance and current ownership intact, preserving a reliable record for the breed over time.

## Built for phone reception in the paddock

A lot of the people using MGAA's site are farmers checking a registration from a phone, away from a desk, often on patchy rural reception. Fast page loads and small payloads had to be baked in from day one.

I built the platform with Laravel, Livewire, Tailwind CSS, and PHP, leaning on server-rendered pages and light interactions instead of shipping a heavy client-side JavaScript bundle. That kept hosting and deployment simple, let us ship quickly, and kept pages responsive on phones and slower connections.

The interface follows the same restraint: clear visual hierarchy, generous touch targets, plain wording, and responsive layouts so members can look up an animal or complete an admin task without fighting the screen.

## Where it stands

The platform is live at [murraygreyaa.com.au](https://murraygreyaa.com.au/), giving the association direct control over its website, member access, and breed registry in one place. Projects like this are a good reminder that useful software doesn't need flashy features; keeping the technology modest and dependable makes it much easier for the organisation to focus on its breeders and cattle.
