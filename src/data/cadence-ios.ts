export interface IOSStudioSpecGroup {
  label: string;
  title: string;
  items: string[];
}

export interface IOSSyncChannel {
  name: string;
  transport: string;
  availability: string;
  detail: string;
}

export interface IOSDemoMoment {
  id: "studio" | "outdoors" | "landscape";
  label: string;
  caption: string;
  orientation: "portrait" | "landscape";
  darkInk: boolean;
}

export interface IOSDemoToken {
  text: string;
  kind: "word" | "cue";
  sentenceStart?: boolean;
  cueTitle?: string;
}

export const cadenceIOSMoments: IOSDemoMoment[] = [
  {
    id: "studio",
    label: "Studio",
    caption:
      "Pure Lens mode hides the chrome while you roll. Tap the shutter to pause, or swipe right on the script to rewind.",
    orientation: "portrait",
    darkInk: false,
  },
  {
    id: "outdoors",
    label: "Outdoors",
    caption:
      "Smart Contrast samples the bright sky behind the card and flips automatically to dark charcoal ink.",
    orientation: "portrait",
    darkInk: true,
  },
  {
    id: "landscape",
    label: "Landscape",
    caption:
      "Rotate your iPhone and the script hugs the camera lens while controls shift to the opposite Pro Rail.",
    orientation: "landscape",
    darkInk: false,
  },
];

export const cadenceIOSDemoScript: IOSDemoToken[] = [
  { text: "Step", kind: "word", sentenceStart: true, cueTitle: "1 · Eye line" },
  { text: "away", kind: "word" },
  { text: "from", kind: "word" },
  { text: "your", kind: "word" },
  { text: "desk", kind: "word" },
  { text: "and", kind: "word" },
  { text: "the", kind: "word" },
  { text: "script", kind: "word" },
  { text: "hugs", kind: "word" },
  { text: "the", kind: "word" },
  { text: "iPhone", kind: "word" },
  { text: "lens.", kind: "word" },
  { text: "pause", kind: "cue" },
  { text: "Speak", kind: "word", sentenceStart: true, cueTitle: "1 · Eye line" },
  { text: "faster", kind: "word" },
  { text: "or", kind: "word" },
  { text: "stop", kind: "word" },
  { text: "to", kind: "word" },
  { text: "improvise,", kind: "word" },
  { text: "and", kind: "word" },
  { text: "on-device", kind: "word" },
  { text: "speech", kind: "word" },
  { text: "tracking", kind: "word" },
  { text: "waits", kind: "word" },
  { text: "for", kind: "word" },
  { text: "you.", kind: "word" },
  { text: "smile", kind: "cue" },
  { text: "If", kind: "word", sentenceStart: true, cueTitle: "2 · Mid-take recovery" },
  { text: "you", kind: "word" },
  { text: "flub", kind: "word" },
  { text: "a", kind: "word" },
  { text: "line,", kind: "word" },
  { text: "swipe", kind: "word" },
  { text: "right", kind: "word" },
  { text: "to", kind: "word" },
  { text: "rewind", kind: "word" },
  { text: "one", kind: "word" },
  { text: "sentence", kind: "word" },
  { text: "and", kind: "word" },
  { text: "keep", kind: "word" },
  { text: "the", kind: "word" },
  { text: "take", kind: "word" },
  { text: "rolling.", kind: "word" },
];

export const cadenceIOSAtAGlance = [
  {
    value: "4K 60",
    title: "Creator Pro capture",
    detail: "1080p or 4K at 24/25/30/50/60 fps in HEVC or H.264, with 10-bit HDR and bounded 3-frame encoder backpressure.",
  },
  {
    value: "0 MB",
    title: "Ready offline out of the box",
    detail: "Defaults to Apple's built-in SpeechAnalyzer, with optional Parakeet EOU and Moonshine v2 downloads in Settings.",
  },
  {
    value: "16×8",
    title: "Smart Contrast grid",
    detail: "Live Y-plane luminance sampling behind the text card with 0.62 / 0.44 hysteresis and zero flicker.",
  },
  {
    value: "5-tier",
    title: "Verification gate",
    detail: "Automated AVAssetWriter, spoken-WAV speech, live sync round-trip, and iOS Xcode unit + UI test suites.",
  },
];

export const cadenceIOSStudioGroups: IOSStudioSpecGroup[] = [
  {
    label: "Prompter & eye line",
    title: "Anchored directly under the lens",
    items: [
      "78% narrow default column centred right beneath the Dynamic Island or notch in portrait",
      "Automatic landscape flip: text hugs the camera edge while controls move to an opposite Pro Rail",
      "Pure Lens recording mode: collapses footer into a 3 pt hairline progress bar with a crimson tally glow",
      "Swipe right across the script to rewind cleanly to the start of the previous sentence without stopping the camera",
    ],
  },
  {
    label: "Smart Contrast & speech",
    title: "Legible video and route-safe tracking",
    items: [
      "Samples a 16×8 grid directly from the camera CVPixelBuffer Y-plane (8-bit SDR or 10-bit HLG HDR) in CadenceMedia",
      "Dual-threshold hysteresis (0.62 to dark ink, 0.44 to light ink) with 2-sample confirmation and adaptive scrim",
      "Defaults to zero-download Apple SpeechAnalyzer, with one-tap downloads for Parakeet Realtime EOU (ANE) and Moonshine v2",
      "Single monotonic audio frame counter keeps SpeechAnalyzer stable across AirPods HFP (16 kHz) and built-in mic (48 kHz) switches",
    ],
  },
  {
    label: "Camera & audio",
    title: "Hardened on real iPhone hardware",
    items: [
      "CadenceMedia SampleBufferVideoRecorder validates AVAssetWriter output settings and caps in-flight 4K frames at 3",
      "25 fps and 50 fps presets alongside 24/30/60 fps to prevent 50 Hz indoor lighting flicker in Australia",
      "Tap-to-focus, long-press AE/AF lock, manual EV bias (-2.0 to +2.0 EV), and manual Kelvin (2500–8500K) + tint",
      "Lock-guarded startup avoids MainActor/sessionQueue deadlocks, paired with directional cardioid mic beamforming and clipping LED",
    ],
  },
  {
    label: "Takes & reliability",
    title: "Safe footage and end-to-end checks",
    items: [
      "Two-step Apple Photos save writes the video asset first (even under Add-Only permission), then links it into the Cadence album",
      "Crash-safe PendingTakes recovery catches interrupted recordings on relaunch",
      "Post-take review bar with one-tap AirDrop/Share and Delete & Retake from the top or current cue",
      "5-stage pre-release verification gate covers AVAssetWriter capture, spoken-WAV alignment, sync round-trips, and iOS UI flows",
    ],
  },
];

export const cadenceIOSSyncChannels: IOSSyncChannel[] = [
  {
    name: "Local Wi-Fi Sync (Bonjour)",
    transport: "_cadence-sync._tcp · 6-digit single-use pairing code",
    availability: "Works offline on any build with zero cloud account",
    detail:
      "Discovers Cadence on your Mac over local Wi-Fi, pairs with a 2-minute code (rate-limited after 5 failed tries), and merges scripts, folders, and 30-day deletion tombstones deterministically.",
  },
  {
    name: "iCloud CloudKit Sync",
    transport: "Private database · CadenceLibraryZone (CKServerChangeToken)",
    availability: "TestFlight & provisioned Apple Developer builds",
    detail:
      "Incremental two-way sync across Wi-Fi and cellular, including scripts drafted via MCP on Mac. Verifies CloudKit entitlements upfront so unprovisioned builds stay safely offline.",
  },
];
