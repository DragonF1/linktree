import aiUsageBarIcon from "./assets/ai-usage-bar.png";

export interface LinkItem {
  label: string;
  url: string;
  description?: string;
  icon?: string;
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
    "software developer making discord bots, mods, and web apps. i also help run and moderate a few big gaming communities. here's where all my projects and links live.",
  yearsActive: 4,
};

// ── Link sections ─────────────────────────────
export const sections: Section[] = [
  {
    id: "discord-servers",
    heading: "Discord Servers",
    links: [
      {
        label: "TexDex",
        url: "https://discord.gg/R8NhzF2JgT",
        icon: "https://cdn.discordapp.com/icons/878684571972009984/b34a8733a4c76fd14b43e2697fb845cf.webp?size=1024",
        description: "Minecraft texture pack creating & searching tool",
      },
      {
        label: "Aura",
        url: "https://discord.gg/jvPqweaeC2",
        icon: "https://cdn.discordapp.com/icons/1033792063591944232/705108d38c8a6462d559d07d125aae37.webp?size=1024",
        description: "Custom Hypixel proxy server for displaying statistics and QOL features",
      },
    ],
  },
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
        icon: "https://cdn.discordapp.com/attachments/1092081566655725650/1508742832813506632/T_Mono_NoBG.png?ex=6a344f82&is=6a32fe02&hm=3b972c5f2218672fde5e421343e2054b840d531355dabb5975dadac45202b59c&",
        description: "A Hytale username searching tool & tracker",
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
        label: "Aura Autoclicker",
        url: "https://github.com/DragonF1/aura-autoclicker",
        description: "Native macOS auto clicker built with SwiftUI and AppKit",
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
export const lastUpdated = "September 2026";
