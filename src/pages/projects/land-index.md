---
layout: ../../layouts/ProjectLayout.astro
title: Land Index
seoTitle: "Innovative Land Index: GovHack agricultural land map"
description: A GovHack geospatial prototype combining soil, rainfall, water, and proximity data to make agricultural land value visible in planning decisions.
tags:
  - Geospatial data
  - Civic technology
  - Land-use planning
featured: false
period: "2019"
status: GovHack proof of concept
role: Team CeRDIfy / software & data
externalUrl: https://innovative-land-index.vercel.app/
externalLabel: Open interactive prototype
imageKey: land-index
imageAlt: "Innovative Land Index prototype explaining its soil, rainfall and distance-based index, above a map colouring the index with planning-zone overlays."
canonicalUrl: /projects/land-index
publishedDate: "2022-08-31"
updatedDate: "2026-07-10"
---

## The planning gap we wanted to show

When regional cities expand, urban development often pushes straight into the productive farmland around their edges. A parcel's market price reflects what it's worth to develop, while saying very little about the soil quality, rainfall, water capacity, and proximity that make it valuable for growing food.

At GovHack 2019, our team (Team CeRDIfy) built the Innovative Land Index to test a straightforward question: could public datasets reveal where urban growth would carry a higher hidden cost to agriculture? We focused the pilot on roughly 12,200 square kilometres around Ballarat, an area with varied soils and farming uses right next to rapid population growth and urban sprawl.

## Turning point queries into a map layer

The biggest technical hurdle was the Agriculture Victoria Soils API. It returned soil attributes for a single coordinate at a time, whereas we needed a continuous map layer we could compare against rainfall, urban centres, and planning zones.

To bridge that gap, we generated a one-kilometre grid across the study area, queried the API at every point, pulled the outputs into QGIS, and interpolated them into raster layers. The model combined six variables:

- organic carbon;
- electrical conductivity and salinity;
- available water capacity;
- variance from an agriculturally useful soil pH;
- average annual rainfall; and
- distance to the nearest major urban centre, as a rough proxy for food miles.

Because each dataset used different units, we normalised the layers before combining them. Traits linked to stronger agricultural productivity (organic carbon, water capacity, and rainfall) pushed the score up, while salinity and greater distance from distribution centres pulled it down. Rather than putting a dollar figure on land, the output gave a comparable index showing where multiple farming advantages overlapped.

## Making the index easy to inspect

Instead of stopping at a static report, we published the output as an interactive Leaflet map. Anyone can inspect the colour-coded index alongside simplified planning boundaries for agricultural, rural-living, conservation, urban, and infrastructure zones.

Putting those two layers together made the trade-offs concrete for different readers. Planners can see where proposed growth zones overlap with stronger agricultural pockets; farmers and rural decision-makers can compare location against productive traits; local communities have something more grounded than a zone line when debating sprawl and food security; and environmental specialists can spot where a fuller model would need to layer in water, habitat, and ecological constraints.

## Where the prototype stops

We were deliberate about framing the Innovative Land Index as a proof of concept, not a planning tool. Because the source API didn't expose native raster data, interpolating one-kilometre point queries reduced both resolution and certainty. The first model also weighted every variable equally, whereas a real planning instrument would need domain experts, peer review, sensitivity testing, and clear governance.

Working on it was a useful early lesson in public-interest data work. Drawing a coloured map is the easy part; the real work is explaining how those numbers were built and being upfront about what a prototype can and can't prove.
