export type ProjectLink = {
  label: string
  href: string
}

export type Project = {
  index: string
  title: string
  description: string
  highlights: string[]
  tags: string[]
  architecture?: string[]
  href?: string
  org: "amazingfly" | "OperationAzura"
  media: "music-carousel" | "storybook" | "little-queen" | "hellfire" | "gourdon" | "none"
  extraLinks?: ProjectLink[]
}

export const FEATURED: Project[] = [
  {
    index: "01 — Play it",
    title: "Little Queen — Prism Hall",
    description: "A playable generative-media game produced across multiple AI pipelines — SDXL/FLUX images, LTX-Video, Stable Audio 3, Piper narration, and Qwen/Gemma model review, assembled under human curation with quality gates.",
    highlights: ["Playable right here — click the panel, no install.", "Multiple AI pipelines coordinated into one shipped, public artifact.", "Model review stages plus human-curated assembly, not one-shot generation."],
    tags: ["Generative Media", "SDXL / FLUX", "LTX-Video", "Stable Audio 3", "Piper TTS"],
    architecture: ["Story", "Images", "Video", "Audio", "Narration", "Review", "Game"],
    href: "https://amazingfly.github.io/little-queen-prism-hall/",
    org: "amazingfly",
    media: "little-queen",
  },
  {
    index: "02 — Reinforcement Learning",
    title: "Rainbow Hellfire — Training an AI to Play Diablo",
    description: "A DevilutionX Hellfire fork where a 30.4M-parameter policy/value network learns to play the game itself, trained with custom Vulkan code on consumer hardware.",
    highlights: ["Behavioral cloning from a 1,000-seed scripted-teacher corpus, then advantage-weighted regression and clipped PPO.", "Custom Vulkan dense forward/backward and Adam updates — no PyTorch in the main training loop.", "32 parallel headless game workers; held-out-seed and paired evaluation against the scripted anchor."],
    tags: ["Reinforcement Learning", "PPO", "Vulkan", "C++", "Python", "30M Parameters"],
    architecture: ["Game State", "Encoder", "Policy / Value Net", "Actions", "Reward", "PPO Update"],
    org: "amazingfly",
    media: "hellfire",
  },
  {
  {
    index: "03 — Shipped, Real Users",
    title: "Gourdon & Santa — Talking AI Props",
    description: "A conversational prop that listens, thinks with a local LLM, and talks back out loud in character — Gourdon the Halloween pumpkin, and a Santa Claus mode for Christmas. Used with real audiences at a birthday party and Halloween.",
    highlights: ["Halloween pipeline: Piper TTS run through a voice-changer effects chain for the monster voice.", "Santa pipeline: a better voice model with no effects needed — same brain, two voices.", "Runs locally; speech in, character reply out, in real time."],
    tags: ["Local LLM", "Piper TTS", "Voice Effects", "Speech", "Embedded / Prop"],
    architecture: ["Microphone", "Speech In", "Local LLM", "Voice Pipeline", "Speaker"],
    org: "amazingfly",
    media: "gourdon",
  },
    index: "04",
    title: "Generative Media Pipeline",
    description:
      "A resumable coordinator that runs Stable Audio 3, image generation, LTX music videos, and publishing as checked-off stages — with hashed outputs, environment provenance, and quality-ranked shorts.",
    highlights: [
      "Plan, doctor, and run stages in order without shell interpolation; resume after interruption from atomic checkpoints.",
      "Coordinates four component repos (SA3, images, LTX, storybook) from one workspace config.",
      "Selects V3 shorts from assembled music videos and hands off to an optional YouTube / Shorts / Facebook uploader.",
    ],
    tags: ["Python", "uv", "LTX-Video", "SA3", "Colab", "FFmpeg", "Provenance"],
    architecture: ["SA3 audio", "Image gen", "LTX video", "Short picker", "Publish"],
    href: "https://github.com/amazingfly/media-pipeline",
    org: "amazingfly",
    media: "music-carousel",
    extraLinks: [
      { label: "ltx-video", href: "https://github.com/amazingfly/ltx-video" },
      { label: "sa3", href: "https://github.com/amazingfly/sa3" },
      { label: "images", href: "https://github.com/amazingfly/images" },
    ],
  },
  {
    index: "05",
    title: "Storybook Pipeline",
    description:
      "Turns structured stories into illustrated, reviewed, narrated videos — compilation, scene contracts, Qwen/Gemma review, Piper narration, and final assembly on top of the shared image backends.",
    highlights: [
      "Stable entry point for Colab or local Q8 generation, with hashed catalog assets and scene-level LoRA selection.",
      "Human-curated assembly path for accepted illustrations plus generated narration.",
      "Shares image rendering, LoRA training, and accessory validation with the images repository rather than duplicating models.",
    ],
    tags: ["Python", "Qwen 3.5", "SDXL", "FLUX", "Piper TTS", "Colab"],
    architecture: ["Story JSON", "Compile", "Image backends", "Review", "Narrate", "Assemble"],
    href: "https://github.com/amazingfly/storybook-pipeline",
    org: "amazingfly",
    media: "storybook",
  },
  {
    index: "06",
    title: "clScan",
    description:
      "A local job-search workbench that collects Craigslist listings, triages them with rules plus a local LLM, and turns the result into a shortlist you can read, listen to, and sort yourself.",
    highlights: [
      "Collection and assessment run concurrently; software-related keywords jump the queue so useful results appear before the full search finishes.",
      "Scores with llama.cpp or Ollama, preserves prompts/timing, and never sends applications — reply addresses stay in the browser when enabled.",
      "Hell yes / maybe / bad-result judgments persist in SQLite and drop that listing from every profile so replacements can surface.",
    ],
    tags: ["Python", "FastAPI", "llama.cpp", "Ollama", "SQLite", "Piper", "Accessibility"],
    architecture: ["Collect", "Dedupe / rules", "Local LLM", "Shortlist UI", "Human sort"],
    href: "https://github.com/OperationAzura/clScan",
    org: "OperationAzura",
    media: "none",
  },
  {
    index: "07",
    title: "Darklands Accessibility",
    description:
      "An open-source toolkit for the 1992 DOS RPG Darklands: native emulator access, OCR-driven speech, and assisted world-map and quest navigation — without shipping the proprietary game.",
    highlights: [
      "DOSBox Staging fork exposes a loopback framebuffer plus memory, keyboard, and mouse APIs independent of desktop focus.",
      "darktext speaks story text and rapidly updated highlighted menu choices through OCR and Piper.",
      "darklands-coords announces save coordinates, calibrates live RAM, and offers verified assisted navigation to quests or rewards.",
    ],
    tags: ["Python", "OCR", "Piper TTS", "DOSBox", "Assistive tech"],
    architecture: ["DOSBox Staging", "Framebuffer / RAM", "OCR speech", "Coords / quests"],
    href: "https://github.com/OperationAzura/darklands-accessibility",
    org: "OperationAzura",
    media: "none",
    extraLinks: [
      { label: "darktext", href: "https://github.com/OperationAzura/darktext" },
      { label: "darklands-coords", href: "https://github.com/OperationAzura/darklands-coords" },
    ],
  },
]

export const STACK = [
  {
    name: "ltx-video",
    href: "https://github.com/amazingfly/ltx-video",
    org: "amazingfly" as const,
    blurb: "Resumable LTX music videos from stills and audio, vision prompts, motion checks, and quality-ranked shorts.",
    tags: ["Python", "LTX", "Gemma", "FFmpeg"],
  },
  {
    name: "sa3",
    href: "https://github.com/amazingfly/sa3",
    org: "amazingfly" as const,
    blurb: "Stable Audio 3 generation, Colab Medium queues, LoRA training, and a local music library UI.",
    tags: ["Python", "Stable Audio 3", "Gradio"],
  },
  {
    name: "images",
    href: "https://github.com/amazingfly/images",
    org: "amazingfly" as const,
    blurb: "SD 1.5 / SDXL generation, Little Queen LoRA training, FLUX ZeroGPU experiments, and reusable validators.",
    tags: ["PyTorch", "SDXL", "FLUX", "LoRA"],
  },
  {
    name: "qwenVoiceOvers",
    href: "https://github.com/amazingfly/qwenVoiceOvers",
    org: "amazingfly" as const,
    blurb: "Qwen voice-design batches for storybook characters — seeded takes, casting lines, and a gendered sample library.",
    tags: ["Python", "Qwen TTS", "Voice design"],
  },
]
