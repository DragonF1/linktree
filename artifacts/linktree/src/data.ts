import aiUsageBarIcon from "./assets/ai-usage-bar.png";
import auraAutoclickerIcon from "./assets/aura-autoclicker.png";
import bambubarIcon from "./assets/bambubar.png";
import deciIcon from "./assets/deci.png";
import gifRecordIcon from "./assets/gif-record.png";
import jotIcon from "./assets/jot.png";
import kazyTransportIcon from "./assets/kazy-transport.svg";
import repoShelfIcon from "./assets/repo-shelf.png";
import traceIcon from "./assets/trace.png";
import utilityBarIcon from "./assets/utility-bar.png";

export interface LinkItem {
  label: string;
  url: string;
  description?: string;
  icon?: string;
  details?: string;
}

export interface Section {
  id: string;
  heading: string;
  links: LinkItem[];
  icon?: string;
}

export interface ModServer {
  name: string;
  role: string;
  members: string;
  inviteUrl: string;
  iconUrl?: string;
  accentColor: string;
  since?: string;
}

// ── Profile ──────────────────────────────────
export const profile = {
  displayName: "Dragon 🐉",
  name: "@dragonf1",
  userIcon:
    "https://cdn.discordapp.com/avatars/1005896490138484917/a_2acaf963885de681774f2441e39be9bf.webp?size=1024&animated=true",
  tagline:
    "software developer building macOS apps, discord bots, and web apps. i also do commissioned websites and help run a few large gaming communities. here's where all my projects and links live.",
  yearsActive: 4,
};

// ── Link sections ─────────────────────────────
export const sections: Section[] = [
  {
    id: "bots",
    heading: "Discord Bots",
    links: [
      {
        label: "TexDex",
        url: "https://discord.com/oauth2/authorize?client_id=1166499953749803059",
        icon: "https://cdn.discordapp.com/icons/878684571972009984/b34a8733a4c76fd14b43e2697fb845cf.webp?size=1024",
        description: "The main bot used for the TexDex server",
      },
      {
        label: "TexDex AI",
        url: "",
        icon: "https://cdn.discordapp.com/icons/878684571972009984/b34a8733a4c76fd14b43e2697fb845cf.webp?size=1024",
        description: "Used for finding texture packs using AI",
      },
      {
        label: "TexDex Support",
        url: "",
        icon: "https://cdn.discordapp.com/icons/878684571972009984/b34a8733a4c76fd14b43e2697fb845cf.webp?size=1024",
        description: "Used for supporting TexDex powered by AI",
      },
      {
        label: "HyClash",
        url: "",
        icon: "https://cdn.discordapp.com/icons/1440126767166656578/e34fe696e983fd4d5cb8f3bbe803adc3.webp?size=1024",
        description: "The main bot used in the HyClash server",
      },
      {
        label: "ReRouted",
        url: "",
        icon: "https://cdn.discordapp.com/icons/1288325153289408634/83dffd5f9c676cc1c4707f75840c9bbc.webp?size=1024",
        description: "The main bot used in the ReRouted server",
      },
      {
        label: "Trace",
        url: "https://discord.com/oauth2/authorize?client_id=1465236186623639594",
        icon: traceIcon,
        description: "A Hytale username searching tool & tracker",
      },
    ],
  },
  {
    id: "private-projects",
    heading: "Private Projects",
    links: [
      {
        label: "Jot",
        url: "",
        icon: jotIcon,
        description: "Native macOS notes app",
        details:
          "A native macOS notes app built for fast, keyboard-first writing and organizing local notes.",
      },
      {
        label: "Repo Shelf",
        url: "",
        icon: repoShelfIcon,
        description: "Personal local GitHub UI living in the macOS menu bar",
        details:
          "A lightweight macOS menu bar utility for browsing local git repositories, checking branch status, and jumping straight into projects.",
      },
      {
        label: "Utility Bar",
        url: "",
        icon: utilityBarIcon,
        description: "Native macOS menu bar system monitor for Apple Silicon",
        details:
          "A native Apple Silicon menu bar monitor showing live CPU, memory, and system metrics at a glance.",
      },
      {
        label: "GIF Record",
        url: "",
        icon: gifRecordIcon,
        description: "macOS menu bar screen recorder for GIF, MP4, and MOV",
        details:
          "A minimal macOS menu bar screen recorder that captures any region of the screen and exports to GIF, MP4, or MOV.",
      },
      {
        label: "Deci Audio",
        url: "",
        icon: deciIcon,
        description: "macOS per-app & Chrome tab volume mixer, 10-band EQ, and multi-device audio routing",
        details:
          "A native macOS menu bar audio engine with per-app volume, up to 4x gain boost, 10-band EQ, ISO 226 loudness compensation, multi-device output, DDC monitor volume, and a Chrome extension for per-tab audio control.",
      },
      {
        label: "Deci Music",
        url: "",
        icon: deciIcon,
        description: "Native macOS menu bar YouTube Music client with DJ mixing, auto-mix, and offline downloads",
        details:
          "A full native macOS menu bar YouTube Music player featuring auto-mixing and a full suite of DJ-style manual mixing controls, plus library & queue management, autoplay radio, offline downloads, automatic Genre EQ curves, global hotkeys, and session resume.",
      },
      {
        label: "BambuBar",
        url: "",
        icon: bambubarIcon,
        description: "macOS menu bar app for monitoring live Bambu Lab 3D prints across all printers",
        details:
          "A macOS menu bar companion for Bambu Lab 3D printers that displays live print progress, temperatures, and status.",
      },
      {
        label: "Aura Autoclicker",
        url: "",
        icon: auraAutoclickerIcon,
        description: "Native macOS auto clicker built with SwiftUI and AppKit",
        details:
          "A native macOS auto clicker built with SwiftUI and AppKit.",
      },
    ],
  },
  {
    id: "other",
    heading: "Other",
    links: [
      {
        label: "Aura",
        url: "https://discord.gg/jvPqweaeC2",
        icon: "https://cdn.discordapp.com/icons/1033792063591944232/705108d38c8a6462d559d07d125aae37.webp?size=1024",
        description: "Custom Hypixel proxy server for displaying statistics and QOL features",
      },
      {
        label: "Bedwars Achivements Mod",
        url: "",
        description: "Adds custom achivements to Bedwars (ded project lowkey)",
      },
      {
        label: "AI Usage Bar",
        url: "https://github.com/DragonF1/AIUsageBar",
        icon: aiUsageBarIcon,
        description: "macOS menu bar app for Claude Code and Antigravity usage and cost",
      },
      {
        label: "My Discord Bots",
        url: "https://github.com/DragonF1/my-discord-bots",
        description: "Collection of Discord bots I've built",
      },
    ],
  },
  {
    id: "websites",
    heading: "Websites",
    links: [
      {
        label: "TexDex",
        url: "https://texdex.net",
        icon: "https://cdn.discordapp.com/icons/878684571972009984/b34a8733a4c76fd14b43e2697fb845cf.webp?size=1024",
        description: "The website for TexDex",
      },
      {
        label: "Aura",
        url: "https://aura-1d9.pages.dev/",
        icon: "https://cdn.discordapp.com/icons/1033792063591944232/705108d38c8a6462d559d07d125aae37.webp?size=1024",
        description: "The website for Aura",
      },
      {
        label: "Kazy Home Services",
        url: "https://kazyhomeservices.com/",
        icon: kazyTransportIcon,
        description: "Commissioned website for Kazy Home Services",
      },
      {
        label: "Kazy Transport Services",
        url: "https://kazytransportservices.com/",
        icon: kazyTransportIcon,
        description: "Commissioned website for Kazy Transport Services",
      },
      {
        label: "Portfolio",
        url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        icon: "",
        description: "My professional portfolio....... maybe ;)",
      },
    ],
  },
  {
    id: "socials",
    heading: "Socials",
    links: [
      {
        label: "Youtube",
        url: "https://www.youtube.com/@DragonF1",
        icon: "https://cdn.discordapp.com/emojis/1110175669750607902.webp?size=96",
        description: "My youtube channel",
      },
      {
        label: "Twitch",
        url: "https://www.twitch.tv/dragonf1live",
        icon: "https://cdn.discordapp.com/emojis/1327692533597343754.webp?size=96",
        description: "My twitch channel",
      },
    ],
  },
];

// ── Moderator experience ──────────────────────
export const modServers: ModServer[] = [
  {
    name: "Lunar Client",
    role: "Staff",
    members: "1.2m+",
    inviteUrl: "https://discord.gg/lunarclient",
    accentColor: "#1D0334",
    iconUrl:
      "https://cdn.discordapp.com/icons/555932873798975568/a_19519026d0d1e8f09b3841e13fd3c6ed.webp?size=1024&animated=true",
    since: "March, 2025",
  },
  {
    name: "Badlion Client",
    role: "Sr. Tech Support",
    members: "90k+",
    inviteUrl: "https://discord.gg/badlion",
    accentColor: "#37B4D7",
    iconUrl:
      "https://cdn.discordapp.com/icons/147213712871129088/a_248b697fa6f8675d507c18b7ffd79aa2.webp?size=1024&animated=true",
    since: "May, 2023",
  },
  {
    name: "HyClash",
    role: "Administrator",
    members: "4k+",
    inviteUrl: "https://discord.gg/hyclash",
    accentColor: "#E1BE7D",
    iconUrl:
      "https://cdn.discordapp.com/icons/1440126767166656578/e34fe696e983fd4d5cb8f3bbe803adc3.webp?size=1024",
    since: "December, 2025",
  },
  {
    name: "ReRouted",
    role: "Administrator",
    members: "1k+",
    inviteUrl: "https://discord.gg/GGEmHuwest",
    accentColor: "#3E69C2",
    iconUrl:
      "https://cdn.discordapp.com/icons/1288325153289408634/83dffd5f9c676cc1c4707f75840c9bbc.webp?size=1024",
    since: "Feburary, 2024",
  },
];

// ── Footer ────────────────────────────────────
export const lastUpdated = "November 2026";
