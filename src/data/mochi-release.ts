export interface MochiThemePreset {
  id: string;
  name: string;
  badge?: string;
  appearance: "Dark" | "Light";
  fontLabel: string;
  measure: string;
  canvasBg: string;
  sidebarBg: string;
  borderSubtle: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  accentText: string;
  summary: string;
}

export interface MochiMCPToolGroup {
  group: string;
  tools: string[];
  detail: string;
}

export interface MochiMCPCapability {
  label: string;
  title: string;
  detail: string;
}

export interface MochiSyntaxTip {
  token: string;
  previewKind: "checklist" | "callout" | "highlight" | "mermaid";
  previewLabel: string;
  description: string;
}

export interface MochiShortcutItem {
  keys: string[];
  action: string;
}

export interface MochiShortcutGroup {
  title: string;
  note: string;
  items: MochiShortcutItem[];
}

export interface MochiStorageLocation {
  label: string;
  path: string;
  detail: string;
}

export interface MochiAlternateDownload {
  label: string;
  format: string;
  size: string;
  url: string;
}

export interface MochiPlatformDownload {
  id: "macos" | "windows" | "linux";
  name: string;
  shortLabel: string;
  subtitle: string;
  architecture: string;
  requirement: string;
  url: string;
  fileName: string;
  format: string;
  size: string;
  bytes: number;
  sha256: string;
  verifyCommand: string;
  alternates: MochiAlternateDownload[];
}

export interface MochiChangelogRelease {
  version: string;
  date: string;
  dateLabel: string;
  summary: string;
  items: Array<{
    title: string;
    detail: string;
  }>;
}

export const mochiPlatformDownloads: MochiPlatformDownload[] = [
  {
    id: "macos",
    name: "macOS Universal",
    shortLabel: "macOS",
    subtitle: "Apple Silicon & Intel (.dmg)",
    architecture: "Universal (Apple Silicon & Intel)",
    requirement: "macOS 13.1 (Ventura) or later",
    url: "https://mochi.danferg.com/latest/macos",
    fileName: "Mochi_0.2.1_universal.dmg",
    format: ".dmg",
    size: "18.4 MB",
    bytes: 19_244_618,
    sha256: "29e3d5b791fa1e4baf49b9be06471226495e986fd0e180602034098cc32373f3",
    verifyCommand: "shasum -a 256 ~/Downloads/Mochi_0.2.1_universal.dmg",
    alternates: [],
  },
  {
    id: "windows",
    name: "Windows",
    shortLabel: "Windows",
    subtitle: "Windows 10/11 x64 installer",
    architecture: "x64 & ARM64",
    requirement: "Windows 10 or 11",
    url: "https://mochi.danferg.com/latest/windows",
    fileName: "Mochi_0.2.1_x64-setup.exe",
    format: ".exe",
    size: "6.1 MB",
    bytes: 6_392_314,
    sha256: "2d7d1ef98e369e9f7ddc30bb159582b9f92668dcda6f67bfdc671ec1695bc855",
    verifyCommand:
      "Get-FileHash -Algorithm SHA256 $env:USERPROFILE\\Downloads\\Mochi_0.2.1_x64-setup.exe",
    alternates: [
      {
        label: "ARM64 (.exe)",
        format: ".exe",
        size: "5.8 MB",
        url: "https://mochi.danferg.com/latest/windows-arm64",
      },
      {
        label: "x64 (.msi)",
        format: ".msi",
        size: "7.9 MB",
        url: "https://mochi.danferg.com/downloads/v0.2.1/Mochi_0.2.1_x64_en-US.msi",
      },
    ],
  },
  {
    id: "linux",
    name: "Linux",
    shortLabel: "Linux",
    subtitle: "x86_64 AppImage, .deb & .rpm",
    architecture: "x86_64 & ARM64",
    requirement: "Modern 64-bit Linux",
    url: "https://mochi.danferg.com/latest/linux",
    fileName: "Mochi_0.2.1_amd64.AppImage",
    format: ".AppImage",
    size: "83.9 MB",
    bytes: 87_927_288,
    sha256: "67878465a88aa82f3305e89ea93fd7606e5e682be8cf73ef959fd97ec897a8e7",
    verifyCommand: "sha256sum ~/Downloads/Mochi_0.2.1_amd64.AppImage",
    alternates: [
      {
        label: "ARM64 (.AppImage)",
        format: ".AppImage",
        size: "81.8 MB",
        url: "https://mochi.danferg.com/latest/linux-arm64",
      },
      {
        label: "x64 (.deb)",
        format: ".deb",
        size: "9.1 MB",
        url: "https://mochi.danferg.com/downloads/v0.2.1/Mochi_0.2.1_amd64.deb",
      },
      {
        label: "x64 (.rpm)",
        format: ".rpm",
        size: "9.1 MB",
        url: "https://mochi.danferg.com/downloads/v0.2.1/Mochi-0.2.1-1.x86_64.rpm",
      },
    ],
  },
];

export const mochiRelease = {
  name: "Mochi",
  version: "0.2.1",
  releaseDate: "2026-12-04",
  releaseDateLabel: "4 December 2026",
  downloadsUrl: "https://mochi.danferg.com/",
  checksumsUrl: "https://mochi.danferg.com/latest/checksums",
  downloadUrl: "https://mochi.danferg.com/latest/macos",
  downloadFileName: "Mochi_0.2.1_universal.dmg",
  downloadSize: "18.4 MB",
  downloadBytes: 19_244_618,
  sha256: "29e3d5b791fa1e4baf49b9be06471226495e986fd0e180602034098cc32373f3",
  quarantineCommand: "xattr -cr /Applications/Mochi.app",
  linuxAppImageCommand:
    "chmod +x Mochi_0.2.1_amd64.AppImage && ./Mochi_0.2.1_amd64.AppImage",
  checksumCommand: "shasum -a 256 ~/Downloads/Mochi_0.2.1_universal.dmg",
  architecture: "macOS Universal, Windows (x64/ARM64), Linux (x86_64/ARM64)",
  macosRequirement: "macOS 13.1 (Ventura) or later",
  price: "Free",
  signingStatus: "Signed releases · Automatic updates via Tauri",
  bundledMcpPath: "/Applications/Mochi.app/Contents/MacOS/mochi-mcp",
  dbPath: "~/Library/Application Support/dev.danielferguson.mochi/mochi.db",
  platforms: mochiPlatformDownloads,
} as const;

export const mochiMcpConfigSnippet = JSON.stringify(
  {
    mcpServers: {
      mochi: {
        command: mochiRelease.bundledMcpPath,
        env: {
          MOCHI_DB_PATH:
            "/Users/<you>/Library/Application Support/dev.danielferguson.mochi/mochi.db",
        },
      },
    },
  },
  null,
  2,
);

export const mochiAtAGlance = [
  {
    value: "3 platforms",
    title: "macOS, Windows & Linux",
    detail:
      "Signed Tauri v2 builds with Universal macOS (.dmg), Windows (.exe/.msi), Linux (.AppImage/.deb/.rpm), and automatic updates.",
  },
  {
    value: "10 tools",
    title: "Rust MCP server",
    detail:
      "Official rmcp stdio server bundled on macOS and published as standalone binaries for macOS, Windows, and Linux.",
  },
  {
    value: "3 states",
    title: "Tactile checklists",
    detail:
      "To do, In progress (420 ms hold, Shift+Space, or [/]), and done, round-tripped in Markdown.",
  },
  {
    value: "4 presets",
    title: "Live OKLCH themes",
    detail:
      "Obsidian Dark, Warm Paper, Sepia Editorial, and Nordic Slate, with live token editing and JSON export.",
  },
];

export const mochiThemes: MochiThemePreset[] = [
  {
    id: "graphite-ink",
    name: "Obsidian Dark",
    badge: "Default",
    appearance: "Dark",
    fontLabel: "SF Pro · 15 px",
    measure: "70 ch",
    canvasBg: "oklch(0.185 0.004 260)",
    sidebarBg: "oklch(0.215 0.005 260)",
    borderSubtle: "oklch(0.275 0.005 260)",
    textPrimary: "oklch(0.945 0.004 260)",
    textSecondary: "oklch(0.76 0.006 260)",
    accent: "oklch(0.76 0.145 78)",
    accentText: "oklch(0.17 0.008 75)",
    summary: "Deep neutral slate canvas with warm amber accents and dark frosted sidebar vibrancy.",
  },
  {
    id: "warm-paper",
    name: "Warm Paper",
    appearance: "Light",
    fontLabel: "SF Pro · 15 px",
    measure: "70 ch",
    canvasBg: "oklch(0.988 0.003 85)",
    sidebarBg: "oklch(0.955 0.005 85)",
    borderSubtle: "oklch(0.895 0.006 85)",
    textPrimary: "oklch(0.19 0.008 260)",
    textSecondary: "oklch(0.42 0.008 260)",
    accent: "oklch(0.62 0.15 72)",
    accentText: "oklch(0.985 0.004 85)",
    summary: "Soft off-white paper canvas with high-contrast ink and light macOS vibrancy.",
  },
  {
    id: "sepia-editorial",
    name: "Sepia Editorial",
    appearance: "Light",
    fontLabel: "New York Serif · 16 px",
    measure: "68 ch",
    canvasBg: "oklch(0.962 0.016 78)",
    sidebarBg: "oklch(0.932 0.02 76)",
    borderSubtle: "oklch(0.875 0.02 74)",
    textPrimary: "oklch(0.24 0.024 55)",
    textSecondary: "oklch(0.45 0.024 55)",
    accent: "oklch(0.58 0.15 42)",
    accentText: "oklch(0.97 0.012 78)",
    summary: "Long-form reading palette pairing warm parchment tones with New York serif copy.",
  },
  {
    id: "nordic-slate",
    name: "Nordic Slate",
    appearance: "Dark",
    fontLabel: "SF Pro · 15 px",
    measure: "70 ch",
    canvasBg: "oklch(0.22 0.014 248)",
    sidebarBg: "oklch(0.185 0.014 248)",
    borderSubtle: "oklch(0.30 0.014 248)",
    textPrimary: "oklch(0.925 0.01 245)",
    textSecondary: "oklch(0.74 0.014 245)",
    accent: "oklch(0.72 0.125 232)",
    accentText: "oklch(0.18 0.015 248)",
    summary: "Cool blue-grey dark surface with sky accents and low-glare contrast for night sessions.",
  },
];

export const mochiMcpCapabilities: MochiMCPCapability[] = [
  {
    label: "Shared Rust crate",
    title: "One SQLite core for app and MCP",
    detail:
      "Both the Tauri desktop app and mochi-mcp link crates/mochi-core over SQLite WAL mode with a 5-second busy timeout, so reads and writes work even when Mochi is closed.",
  },
  {
    label: "Live reload watcher",
    title: "External AI edits appear automatically",
    detail:
      "Every write increments a change_seq counter in SQLite. The desktop shell polls every 1.5 seconds and refreshes the workspace cleanly whenever an MCP client saves a note.",
  },
  {
    label: "FTS5 + #tag search",
    title: "Ranked full-text retrieval over stdio",
    detail:
      "search_notes runs BM25-ranked SQLite FTS5 queries weighted 2:1 for note titles over body text, combined with optional #tag and vault filtering.",
  },
  {
    label: "Soft-delete guardrail",
    title: "Safe deletes and copyable config",
    detail:
      "delete_note only moves notes into Trash rather than purging rows, and Settings → Local MCP Server prints the exact binary and database paths ready to paste into your client.",
  },
];

export const mochiMcpToolGroups: MochiMCPToolGroup[] = [
  {
    group: "Vaults and folders",
    tools: ["list_vaults", "list_folders", "create_folder"],
    detail: "Inspect local and cloud vaults, browse nested folder trees, and create folders with optional emoji icons.",
  },
  {
    group: "Search and reading",
    tools: ["list_notes", "search_notes", "read_note"],
    detail: "List notes by vault or folder, run BM25 FTS5 and #tag searches, and fetch full Markdown bodies plus metadata.",
  },
  {
    group: "Writing and triage",
    tools: ["create_note", "update_note", "append_to_note", "delete_note"],
    detail: "Create structured notes, update content, tags, folder placement, or pins, append snippets, or soft-delete to Trash.",
  },
];

export const mochiSyntaxTips: MochiSyntaxTip[] = [
  {
    token: "- [/] In progress task",
    previewKind: "checklist",
    previewLabel: "In progress",
    description:
      "Three-state checklists round-trip cleanly as - [ ], - [/], and - [x]. Hold any checkbox for 420 ms, press Shift+Space, or type [/] directly.",
  },
  {
    token: "> [!callout:cobalt] or [!NOTE]",
    previewKind: "callout",
    previewLabel: "8 callout colours",
    description:
      "Supports Mochi's eight colour callouts (amber, cobalt, emerald, teal, violet, rose, orange, slate) alongside standard GitHub alert syntax.",
  },
  {
    token: "==highlighted text==",
    previewKind: "highlight",
    previewLabel: "Lossless marks",
    description:
      "Custom Markdown tokenisers preserve multi-colour highlights, subscript, superscript, and non-left text alignment across saves.",
  },
  {
    token: "```mermaid",
    previewKind: "mermaid",
    previewLabel: "Live SVG preview",
    description:
      "Renders diagrams inline with strict security mode, re-theming colours automatically from your active OKLCH theme palette.",
  },
];

export const mochiShortcutGroups: MochiShortcutGroup[] = [
  {
    title: "Workspace and navigation",
    note: "Jumping across notes and layout modes",
    items: [
      { keys: ["⌘", "N"], action: "Create a new note" },
      { keys: ["⇧", "⌘", "N"], action: "Create a new folder" },
      { keys: ["⌘", "K"], action: "Search notes (FTS5 full-text and #tag filter)" },
      { keys: ["⌘", "R"], action: "Open recent notes switcher" },
      { keys: ["⌘", "1", "to", "9"], action: "Quick switch favourites, then top sidebar notes" },
      { keys: ["⇧", "⌘", "[", "/", "]"], action: "Switch to previous or next note" },
      { keys: ["⌘", "\\"], action: "Toggle frosted sidebar" },
      { keys: ["⇧", "⌘", "F"], action: "Toggle Focus Mode" },
    ],
  },
  {
    title: "Editor and formatting",
    note: "Writing Markdown without reaching for menus",
    items: [
      { keys: ["/"], action: "Open Slash Command menu (Mermaid, tables, images)" },
      { keys: ["⇧", "⌘", "T"], action: "Toggle formatting toolbar" },
      { keys: ["⌘", "F"], action: "Floating find and replace inside current note" },
      { keys: ["⌘", "G", "/", "⇧", "⌘", "G"], action: "Next or previous find match" },
      { keys: ["⌘", "Click"], action: "Open link in default browser" },
      { keys: ["Tab", "/", "⇧", "Tab"], action: "Indent or outdent lists, tasks, and code" },
      { keys: ["Hold", "checkbox"], action: "Mark checklist item In progress (420 ms haptic ramp)" },
      { keys: ["⇧", "Space"], action: "Toggle focused checklist item In progress" },
    ],
  },
];

export const mochiStorageLocations: MochiStorageLocation[] = [
  {
    label: "Local SQLite database",
    path: "~/Library/Application Support/dev.danielferguson.mochi/mochi.db",
    detail:
      "WAL-mode SQLite database holding local vaults, folders, notes, tags, custom themes, FTS5 search index, and sync outbox (on Windows: %APPDATA%\\dev.danielferguson.mochi\\mochi.db; on Linux: ~/.local/share/dev.danielferguson.mochi/mochi.db).",
  },
  {
    label: "Rust MCP server (mochi-mcp)",
    path: "/Applications/Mochi.app/Contents/MacOS/mochi-mcp",
    detail:
      "Standalone rmcp stdio binary bundled inside Mochi.app on macOS and published as standalone archives for macOS, Windows, and Linux on mochi.danferg.com.",
  },
  {
    label: "Legacy database migration",
    path: "~/Library/Application Support/dev.danielferguson.slick-notes/slick-notes.db",
    detail:
      "Automatically copied into mochi.db via SQLite VACUUM INTO on first launch if an earlier Slick Notes database exists, leaving the original untouched.",
  },
  {
    label: "Local preferences",
    path: "WebView localStorage (mochi:* keys)",
    detail:
      "Active theme ID, Trackpad Haptics toggle, formatting toolbar visibility, and note sort mode.",
  },
];

export const mochiChangelogReleases: MochiChangelogRelease[] = [
  {
    version: "0.2.1",
    date: "2026-12-04",
    dateLabel: "4 December 2026",
    summary:
      "Expands Mochi from Apple Silicon macOS-only to Universal macOS, Windows, and Linux desktop builds with signed releases and automatic Tauri updates hosted at mochi.danferg.com.",
    items: [
      {
        title: "Cross-platform desktop builds (macOS Universal, Windows & Linux)",
        detail:
          "Added Universal macOS (.dmg for Apple Silicon and Intel), Windows 10/11 (x64 and ARM64 .exe and .msi installers), and Linux (x86_64 and ARM64 .AppImage, .deb, and .rpm packages).",
      },
      {
        title: "Signed releases and automatic updates via Tauri",
        detail:
          "Published signed release artifacts with built-in Tauri updater support and a central SHA256SUMS.txt manifest at mochi.danferg.com.",
      },
      {
        title: "Standalone cross-platform mochi-mcp archives",
        detail:
          "Published standalone mochi-mcp stdio server binaries for Universal macOS, Windows (x64 and ARM64), and Linux (x86_64 and ARM64) alongside each desktop release.",
      },
    ],
  },
  {
    version: "0.1.0",
    date: "2026-12-03",
    dateLabel: "3 December 2026",
    summary:
      "First public Apple Silicon macOS release bundling the Tauri v2 desktop app and the mochi-mcp Rust stdio server.",
    items: [
      {
        title: "Local-first SQLite + FTS5 core with legacy migration",
        detail:
          "Shared crates/mochi-core database in WAL mode with BM25-ranked full-text search, #tag filtering, persistent manual/date/alphabetical note sorting, and zero-data-loss VACUUM INTO migration from earlier Slick Notes databases.",
      },
      {
        title: "Native macOS shell, frosted vibrancy, and Force Touch haptics",
        detail:
          "Two-pane editorial layout with NSVisualEffectMaterial::Sidebar vibrancy synced to light and dark themes, custom context menus across notes, folders, checklists, tables, and code blocks, Cmd+1 to Cmd+9 quick switching, and AppKit NSHapticFeedbackManager trackpad haptics.",
      },
      {
        title: "Tiptap v3 Markdown editor with 3-state checklists and live Mermaid",
        detail:
          "Lossless Markdown round-tripping for multi-colour highlights, 8-colour callouts, GitHub alerts, alignment, and 3-state checklists (- [ ], - [/], - [x]), plus inline theme-aware Mermaid diagrams, screenshot paste/compression, slash commands, and floating Cmd+F search.",
      },
      {
        title: "Theme Studio with live OKLCH previews",
        detail:
          "Four built-in OKLCH presets (Obsidian Dark, Warm Paper, Sepia Editorial, Nordic Slate), live token and typography previews with CSS.supports guards, reset/revert handling, and JSON export/import.",
      },
      {
        title: "Bundled Rust MCP server (mochi-mcp)",
        detail:
          "Ten stdio tools over rmcp backed by the local SQLite database, auto-detected inside Mochi.app/Contents/MacOS/mochi-mcp with live 1.5-second change detection back into the open desktop app.",
      },
      {
        title: "Optional Supabase cloud sync, Yjs collaboration, and OTP sharing",
        detail:
          "Google, GitHub, and Microsoft PKCE SSO via loopback OAuth and mochi:// deep links, outbox sync for Cloud Vaults, private-channel Yjs live collaboration, SHA-256 hashed time-limited OTP invites (SN-XXXX-XXXX), and hardened Postgres Row-Level Security.",
      },
    ],
  },
];
