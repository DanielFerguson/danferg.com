---
layout: ../../layouts/ProjectLayout.astro
title: Mates Motivate
seoTitle: "Mates Motivate: a social accountability goal app"
description: A social accountability MVP for setting a goal, building a visible check-in streak, and inviting trusted friends to encourage the work.
tags:
  - Behaviour design
  - Social product
  - Full-stack software
featured: false
visible: false
period: "2022"
status: Archived MVP
role: Founder / product / engineering
externalUrl: https://github.com/DanielFerguson/matesmotivate.com
externalLabel: View source
imageKey: mates-motivate
imageAlt: "Mates Motivate landing page, “Achieve your goals, celebrate success”, saying your mates are the best motivator, beside a person cheering above clouds."
canonicalUrl: /projects/mates-motivate
publishedDate: "2022-08-31"
updatedDate: "2026-07-10"
---

## Why I built it

Most goal trackers assume you're doing it solo: pick a target, watch a streak counter, and hope push notifications keep you moving. In my own experience, fitness goals, creative projects, and the challenge of building twelve startups in twelve months all got noticeably easier once I'd told someone I trusted what I planned to do.

Mates Motivate tested a straightforward idea: accountability works better when it comes from a friend who cares about you than from an app nagging for attention.

## Keeping the loop small

I kept the MVP down to the bare minimum. You wrote down the behaviour or outcome you wanted to stick to, picked a daily, weekly, fortnightly, or monthly check-in cadence and duration, and invited one or more mates to share responsibility for it. Each time you completed the work, you ticked off a check-in marker to build a visible track record, while your mates could encourage you when momentum dipped and celebrate when you hit the finish.

The trickiest design balance was deciding how much a mate should see and do. Too little involvement and the social side turns decorative; too much and encouragement starts feeling like surveillance. Invited mates could view the goal, check the progress record, and send encouragement, while the owner stayed in full control and could add or remove anyone. Finishing a check-in triggered a small burst of celebration rather than a public leaderboard, keeping the app focused on support and follow-through.

## How the MVP was built

Before spending time on visual polish, I mocked up a [deliberately plain prototype](/newsletters/2022-05-30-observer-mates-motivate-and-a-bit-of-burnout) so the UI and domain model evolved together. That surfaced the core relationships early: users own goals, mates share responsibility, check-ins build the history, and each piece of encouragement ties to a specific person, goal, and day.

The working app used Laravel for the backend and domain model, React and Inertia for the frontend, Tailwind for styling, and Laravel Socialite for the initial Twitter-based login and invite flow. It covered goal creation and editing, configurable streaks, friend invitations, check-ins, encouragement, progress history, and completion feedback.

## Where it ended up

Mates Motivate is now an archived MVP. Keeping scope tiny made it easy to test the real question: whether bringing an existing friendship into a goal actually improved follow-through, rather than polishing streaks and confetti for their own sake.

It also highlighted the risk of tying a social product too tightly to someone else's platform. Leaning on Twitter handles made inviting friends quick to ship, yet it left a core workflow dependent on a network I didn't control. The durable piece was the accountability relationship itself, regardless of which provider helped invite a mate.
