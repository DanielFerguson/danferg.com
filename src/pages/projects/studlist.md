---
layout: ../../layouts/ProjectLayout.astro
title: StudList
seoTitle: "StudList: a free Australian cattle marketplace"
description: A free Australian cattle marketplace for advertising livestock, genetics, equipment, hay, and services without the fees of larger platforms.
tags:
  - Agricultural technology
  - Marketplace
  - Product engineering
featured: false
period: "2026"
status: Active marketplace
role: Co-creator / product / engineering
imageKey: studlist
imageAlt: "StudList homepage inviting sellers to list steers, studs, genetics, equipment and services, with six categories and free listing highlighted."
canonicalUrl: /projects/studlist
publishedDate: "2026-07-11"
---

## Why we built it

StudList grew out of a straightforward frustration my wife and I kept running into: cattle breeders, hay producers, genetics suppliers, equipment makers, and rural service providers shouldn't need a big marketing budget just to be found.

The Australian cattle industry already has established sales channels, though many online platforms charge listing fees, transaction cuts, or campaign packages geared toward large operations and major sales. Those numbers can stack up for a big annual bull sale. They make much less sense for a small stud with a couple of animals, a local fitter or photographer, or someone with a piece of gear sitting idle in the shed.

We built StudList as a practical alternative: a free Australian marketplace where sellers can list across every category without paying a fee, and buyers can reach them directly.

## Six categories tailored to cattle

Keeping listings free shaped the whole product from the start. A seller creates an account, enters the details buyers actually look for, publishes straight away, and handles enquiries directly. StudList behaves closer to a well-organised noticeboard than a broker or auction house.

Cattle-related ads carry details that general classifieds sites miss. Buyers want to know about breed, colour, age, sire, dam, registration, location, storage, condition, or how stock has been prepared, without forcing sellers through an endless form. We structured StudList around six connected categories: steers for commercial cattle and direct sales; stud stock with breeding, identification, and registration details; genetics, including semen and where it's stored; equipment used for showing and cattle work; industry services like fitters, photographers, and livestock transporters; and hay with the agricultural details a standard listing form wouldn't capture.

Each category gets its own tailored listing form, while public search pulls everything back together with filters for type, breed, location, price, and recency. Browsing doesn't require an account, and the layouts are built for phones because plenty of listings start with a quick photo taken in the paddock. Clear specs and visible contact details let buyers decide whether to pick up the phone, without StudList pretending to guarantee a deal it isn't part of.

## How it's built

My wife and I worked through the proposition, categories, and community angle together, and I handled the architecture, listing flows, search, user accounts, admin tools, responsive design, and deployment.

Under the hood, it's a conventional Laravel and Tailwind CSS application with server-rendered public pages so browsing stays fast and direct. It includes category-specific create and edit flows, image uploads, authentication, seller dashboards, policy-based ownership controls, searchable listings, and a Filament admin panel for managing the site. Choosing a familiar stack kept the focus on getting the domain details right instead of wrestling with tooling.

## The harder part of a marketplace

Getting the software live is only the start with a marketplace. Making listings free removes the cost barrier, though it doesn't solve marketplace gravity on its own: sellers want to know buyers are looking before they spend time listing, and buyers need enough relevant stock and gear on the site to make checking back a habit.

Building StudList with my wife has been rewarding because it sits squarely inside an industry we're part of ourselves. The work now is the steady, unglamorous job of earning trust, bringing in solid listings, and making good cattle, feed, genetics, equipment, and skilled people easier to find.
