export interface ProjectJourneyDestination {
  title: string;
  href: `/projects/${string}`;
  description: string;
}

const projectJourney: Record<string, ProjectJourneyDestination> = {
  "/projects/communitilabs": {
    title: "Cadence",
    href: "/projects/cadence",
    description:
      "A free, local-first MacBook notch teleprompter with on-device voice tracking and a Notes-style workspace.",
  },
  "/projects/cadence": {
    title: "Cadence iOS",
    href: "/projects/cadence-ios",
    description:
      "The companion iPhone camera teleprompter, with Smart Contrast and two-way Mac sync.",
  },
  "/projects/cadence-ios": {
    title: "Mochi",
    href: "/projects/mochi",
    description:
      "A free, local-first Markdown and Mermaid notes app for macOS, Windows, and Linux with SQLite FTS5 search, a Rust MCP server, and optional cloud sync.",
  },
  "/projects/mochi": {
    title: "Judgement Required",
    href: "/projects/judgement-required",
    description:
      "Practical AI courses for people deciding what they can rely on from Copilot, ChatGPT, or Claude at work.",
  },
  "/projects/judgement-required": {
    title: "Do They Represent Me?",
    href: "/projects/do-they-represent-me",
    description:
      "A 2026 Victorian state election quiz used by hundreds of voters to compare their views with how parties and local MPs actually voted.",
  },
  "/projects/do-they-represent-me": {
    title: "Slipspire",
    href: "/projects/slipspire",
    description:
      "An ice-sliding puzzle game I made for my wife, first in Godot and then as a native iPhone app.",
  },
  "/projects/slipspire": {
    title: "Roomful",
    href: "/projects/roomful",
    description:
      "Sixteen party games for up to 24 friends, built because I only had five whiteboards.",
  },
  "/projects/roomful": {
    title: "Hakea Fire",
    href: "/projects/hakea-fire",
    description:
      "An off-grid 12V bushfire sprinkler controller in R&D in Snake Valley, retrofitting existing rural tanks and fire pumps.",
  },
  "/projects/hakea-fire": {
    title: "Helping Group",
    href: "/projects/helping-group",
    description:
      "The charity founded during the 2020 bushfires to build digital tools for communities in emergencies.",
  },
  "/projects/helping-group": {
    title: "Guardian",
    href: "/projects/guardian",
    description:
      "A local-first COVID exposure-warning prototype that kept location history on-device.",
  },
  "/projects/guardian": {
    title: "Land Index",
    href: "/projects/land-index",
    description:
      "A GovHack geospatial prototype combining soil, rainfall, and water data to map agricultural land value.",
  },
  "/projects/land-index": {
    title: "Murray Grey Aus",
    href: "/projects/murray-grey-association-australia",
    description:
      "A custom website and searchable herd book replacing a fragile WordPress setup.",
  },
  "/projects/murray-grey-association-australia": {
    title: "StudList",
    href: "/projects/studlist",
    description:
      "A free Australian cattle marketplace for livestock, genetics, equipment, hay, and rural services.",
  },
  "/projects/studlist": {
    title: "Ferguson Livestock",
    href: "/projects/ferguson-livestock",
    description:
      "Our family Murray Grey cattle stud and farm-direct beef business in Snake Valley, Victoria.",
  },
  "/projects/ferguson-livestock": {
    title: "AutoFarm",
    href: "/projects/autofarm",
    description:
      "An unreleased Rust and Bevy farming game where you learn the work by hand before automating it.",
  },
  "/projects/autofarm": {
    title: "WaitAMinute",
    href: "/projects/waitaminute",
    description:
      "A Chrome extension that adds a deliberate pause before opening distracting websites.",
  },
  "/projects/waitaminute": {
    title: "TellTail",
    href: "/projects/telltail",
    description:
      "An early pet well-being concept built around clear evidence and safety checks for dog owners.",
  },
  "/projects/telltail": {
    title: "Airproxy",
    href: "/projects/airproxy",
    description:
      "An edge cache and proxy built to make Airtable safer and faster as a production backend.",
  },
  "/projects/airproxy": {
    title: "Balance Board",
    href: "/projects/balance-board",
    description:
      "A Year 12 systems-engineering prototype pairing force sensors, custom electronics, and Raspberry Pi software.",
  },
  "/projects/balance-board": {
    title: "Communiti Labs",
    href: "/projects/communitilabs",
    description:
      "Three years building community-feedback analysis tools for councils, and why we eventually wound the company down.",
  },
};

const fallbackDestination: ProjectJourneyDestination = {
  title: "Communiti Labs",
  href: "/projects/communitilabs",
  description:
    "Three years building community-feedback analysis tools for councils, and why we eventually wound the company down.",
};

export function getNextProject(
  canonicalUrl: string,
): ProjectJourneyDestination {
  return projectJourney[canonicalUrl.replace(/\/$/, "")] ?? fallbackDestination;
}
