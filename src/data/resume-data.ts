import type { ResumeData, Shot } from "@/types";
import { socialMedia } from "./social-media";

/** A screenshot from /public/portfolio. Most are 1600x1000 captures. */
const shot = (name: string, caption: string, width = 1600, height = 1000): Shot => ({
  src: `/portfolio/${name}.webp`,
  width,
  height,
  caption,
});

export const RESUME_DATA: ResumeData = {
  name: "Rafa Al Razzak",
  role: "Design & Full-stack Engineer",
  location: "Bogor, Indonesia",
  about:
    "I design and build web products end to end, from the interface to the infrastructure it runs on. Mostly TypeScript, React, and Go.",
  email: "me@rafaar.com",
  social: socialMedia,
  elsewhere: [
    {
      name: "Message",
      url: "https://l.rin.ci/msg",
      icon: "messages",
      note: "Say something anonymously",
    },
    // {
    //   name: "Songs",
    //   url: "https://l.kta.blue/songs",
    //   icon: "music",
    //   note: "What I have on repeat",
    // },
  ],
  work: [
    {
      company: "ngonlenin",
      role: "CTO & Full-stack Engineer",
      mode: "Remote",
      url: "https://ngonlenin.id",
      logo: "/ngonlenin.png",
      startDate: "2026-08-01",
      end: "Present",
      description:
        "Commerce platform for Indonesian small businesses: online storefront, QR table ordering, and live cashier and kitchen queues in the browser. I lead engineering and build the product end to end.",
      tags: ["Next.js", "Postgres", "Realtime", "Payments"],
    },
    {
      company: "Mulfu",
      role: "Full-stack Engineer & DevOps",
      mode: "Remote",
      url: "https://mulfu.co",
      logo: "/mulfu.png",
      startDate: "2026-08-01",
      end: "Present",
      description:
        "Plagiarism and AI-detection service for Indonesian students, priced below Turnitin, with paraphrasing and document repair. I build the app and run the Kubernetes cluster behind its queued checks.",
      tags: ["Next.js", "Bun", "Kubernetes", "Terraform"],
    },
    {
      company: "Tako",
      role: "Full-stack Engineer",
      mode: "Remote",
      url: "https://tako.id",
      logo: "/tako.png",
      startDate: "2023-06-01",
      end: "Present",
      description:
        "Creator gifting platform for Indonesian streamers, where a viewer's paid gift shows up on stream within seconds. I work on the API and web app. Past 10,000 users and 2,500 creators.",
      tags: ["Next.js", "Postgres", "Realtime", "Payments"],
    },
  ],
  projects: [
    {
      title: "Rinci Gate",
      description:
        "One window for every VPN on a Windows PC: Cloudflare WARP, WireGuard, Tailscale, and Windows' own. Connect, switch account, and see where traffic leaves. A native app in one file under 1 MB.",
      tagline: "Drives WARP, WireGuard, Tailscale, and Windows VPNs from one file under 1 MB.",
      url: "https://gate.rin.ci",
      thumbnail: "/portfolio/gate-cover.webp",
      tags: ["Rust", "Win32", "Direct2D"],
      kind: "VPN switcher · Windows app",
      story:
        "Gate does not replace the VPN apps on a PC. It drives the ones already installed, through their own command lines and Windows services, and lists every WARP organization, WireGuard tunnel, Tailscale account, and Windows VPN entry with its state. It keeps no keys or passwords, sends no telemetry, and depends only on Microsoft's windows-rs crates.",
      shots: [
        shot("gate-1", "Every profile in one list, with the security checks beside it", 1600, 1091),
        shot(
          "gate-2",
          "Speed now and over the last two minutes, for each connected VPN",
          1600,
          1091,
        ),
        shot(
          "gate-3",
          "Traffic going around the VPN is flagged, and a failed switch says why",
          880,
          600,
        ),
        shot("gate-4", "Before a WireGuard tunnel is added, what its file sets up", 660, 564),
      ],
    },
    {
      title: "Ryu",
      description:
        "Spending tracker for logging transactions, setting budgets, and seeing where the money goes. Runs on the web, iPhone, and Android, built on Rinci UI.",
      tagline: "Transactions, budgets, and split bills on the web, iPhone, and Android.",
      url: "https://ryu.rin.ci",
      thumbnail: "/portfolio/ryu-cover.webp",
      tags: ["TanStack", "Expo", "Cloudflare"],
      kind: "Spending tracker · Web, iPhone, Android",
      story:
        "A ledger meant to stay quiet. Type an amount and Ryu suggests the category; budgets run monthly, yearly, or per category; a bill splits equally, by percentage, or by amount. Paid plans add receipt scanning, a month-end forecast, and QRIS payments for shops.",
      shots: [
        shot("ryu-1", "The month on one page: spending, income, accounts, and the forecast"),
        shot("ryu-2", "Insights: spending pace against last month, and the split by category"),
        shot("ryu-3", "The ledger, with a shared dinner bill split item by item"),
        shot("ryu-4", "Budgets as envelopes: two close to the limit, one over"),
        shot("ryu-5", "The web app at phone width"),
      ],
    },
    {
      title: "Waktu Sholat",
      description:
        "Offline Android prayer-times app matching the Kemenag schedule, with a Qibla compass and five home-screen widgets. Under 300 KB, no ads, no tracking.",
      tagline: "Offline prayer times for Android that match the Kemenag schedule.",
      url: "https://waktu-sholat.rafaar.com",
      thumbnail: "/portfolio/waktu-cover.webp",
      tags: ["Kotlin", "Android", "Astro"],
      kind: "Prayer times · Android app",
      story:
        "Prayer times are calculated on the phone with the Kemenag method, including the rounding and safety minutes the official schedule uses, and tested to match it to the minute. About 490 Indonesian cities and more than 3,000 world cities are stored on the device, so it works without internet. No ads, no account, no tracking.",
      shots: [
        shot("waktu-1", "Today's schedule in light and dark, and the Qibla compass"),
        shot("waktu-2", "Two of the five home-screen widgets", 720, 562),
      ],
    },
    {
      title: "Rinci Link",
      description:
        "Link shortener with custom domains and click analytics. Part of the RINCI suite, alongside Rinci Hub, Rinci Secrets, and Rinci UI.",
      tagline: "For teams, with tags, QR codes, and clicks by country, device, and referrer.",
      url: "https://link.rin.ci",
      thumbnail: "/portfolio/link-cover.webp",
      tags: ["Astro", "React"],
      kind: "Link shortener · Web app",
      story:
        "Short links a team can own: custom domains, QR codes, tags, and click analytics by country, device, and referrer. A link can open straight away, or first show the visitor where it leads and ask them to confirm.",
      shots: [
        shot("link-1", "Project overview: clicks and visitors over 30 days, recent and top links"),
        shot("link-2", "Every link with its destination, tags, and click count"),
        shot("link-3", "Clicks by country, operating system, and referrer"),
        shot("link-4", "Creating a link: destination, slug, how it opens, and a cover image"),
        shot("link-5", "The overview, one link's analytics, and the links list on a phone"),
      ],
    },
    {
      title: "Rinci Secrets",
      description:
        "CLI that pulls secrets from 11 managers, including Infisical, Doppler, Vault, and 1Password, and runs your command with them. Nothing touches disk.",
      tagline: "Pulls from 11 managers and runs your command. Nothing touches disk.",
      url: "https://secrets.rin.ci",
      thumbnail: "/portfolio/secrets-cover.webp",
      tags: ["TypeScript", "Bun", "CLI"],
      kind: "Secrets CLI · npm package",
      story:
        "One config file names where the secrets live. rsec pulls them from Infisical, Doppler, Vault, AWS, Google Cloud, Azure, 1Password, Bitwarden, SOPS, or any CLI, then starts your command with them in its environment. No runtime dependencies, nothing written to disk, on Bun or Node 20.10 and newer.",
      shots: [
        shot("secrets-1", "The same command, without rsec and with it", 1600, 760),
        shot("secrets-2", "Key names from each source, never the values"),
        shot("secrets-3", "Setup per manager, with the config the CLI writes"),
      ],
    },
    {
      title: "Rinci Hub",
      description:
        "Self-hostable, multi-tenant API for sending email, calling AI models, and running workflows through one key. Jobs are queued and tried on each provider in priority order, with a dashboard for usage and logs.",
      tagline: "One API key for email, AI models, and workflows, metered per tenant.",
      url: "https://in.rin.ci",
      thumbnail: "/portfolio/hub-cover.webp",
      tags: ["Bun", "Elysia", "BullMQ"],
      kind: "Email, AI and workflow API · Self-hostable",
      story:
        "One API key for sending email, calling AI models, and running multi-step workflows. A request returns once its job is queued; a worker then tries each provider in priority order until one accepts, and records every send, call, and step. Each team gets its own tenant, with its own keys, limits, and usage. Open source under AGPL-3.0.",
      shots: [
        shot("hub-1", "Usage by channel over 30 days, for one tenant"),
        shot("hub-2", "Email events: sent and failed, with a resend button on the failures"),
        shot("hub-3", "A template with its variables and the rendered preview"),
        shot("hub-4", "A workflow run step by step, with the step that failed"),
        shot("hub-5", "Usage and email events on a phone"),
      ],
    },
    {
      title: "Rinci UI",
      description:
        "Accessible, themeable UI components for React, Solid, Vue, and Svelte, styled with Tailwind CSS. The base for my other projects.",
      tagline: "Accessible components with one theme for React, Solid, Vue, and Svelte.",
      url: "https://ui.rin.ci",
      thumbnail: "/portfolio/ui-cover.webp",
      tags: ["React", "Solid", "Vue", "Svelte", "Tailwind CSS"],
      kind: "Component library · React, Solid, Vue, Svelte",
      story:
        "One set of accessible components and one theme, with a thin adapter for each framework. Components are plain imports from @rinci/ui, with no generated wrapper layer, and a local MCP server gives a coding agent the real component API.",
      shots: [
        shot("ui-1", "Stats overview block: KPI cards above a revenue chart", 1458, 1278),
        shot("ui-2", "Analytics panel block: an area chart and a donut", 1458, 1104),
        shot("ui-3", "Transactions list block, with search", 1458, 1250),
        shot("ui-4", "Pick colours and radius, then copy the CSS"),
      ],
    },
    {
      title: "NFCC",
      description:
        "Site for the Nurul Fikri Cybersecurity Community: offensive security workshops, CTFs, and boot-to-root sessions.",
      tagline: "Site of a campus cybersecurity community: workshops, CTFs, and write-ups.",
      url: "https://nfcc.my.id",
      thumbnail: "/portfolio/nfcc-cover.webp",
      kind: "Community site",
      story:
        "Home of the cybersecurity community at STT Terpadu Nurul Fikri: what it teaches, how to join, a gallery of past sessions, and a blog of write-ups from its workshops and CTFs.",
      shots: [
        shot("nfcc-1", "The home page"),
        shot("nfcc-2", "Write-ups and field notes from members"),
        shot("nfcc-3", "Gallery of workshops and challenges"),
      ],
    },
    {
      title: "Forum GenRe Bogor",
      description: "Official website for Forum GenRe Kabupaten Bogor.",
      tagline: "Official site of a youth forum in Bogor, with its programs and events.",
      url: "https://genre.kita.blue",
      thumbnail: "/portfolio/genre-cover.webp",
      hideInPrint: true,
      kind: "Organisation site",
      story:
        "Official site of Forum Generasi Berencana Kabupaten Bogor, a youth forum for ages 10 to 24. It covers the forum's programs, news, and an events agenda, and takes new member registrations online.",
      shots: [
        shot("genre-1", "The home page"),
        shot("genre-2", "The four programs"),
        shot("genre-3", "Events agenda with search and filters"),
      ],
    },
    {
      title: "OSIS SMK Al-Asiyah",
      description: "Official website for the student council of SMK Al-Asiyah.",
      tagline: "Student council site with suggestions, voting, and a school radio page.",
      url: "https://osis.kita.blue",
      thumbnail: "/portfolio/osis-cover.webp",
      hideInPrint: true,
      kind: "School site",
      story:
        "Site for the student council of SMK Al-Asiyah in Bogor. Students can send the council suggestions, vote in its election, and search for songs on Radio Matick, the school radio page.",
      shots: [
        shot("osis-1", "Radio Matick, with song search and a Spotify playlist"),
        shot("osis-2", "The suggestion form"),
      ],
    },
    {
      title: "MPK SMK Al-Asiyah",
      description: "Dashboard for the student representative council of SMK Al-Asiyah.",
      tagline: "Dashboard for a school's student representative council.",
      url: "https://mpk.kita.blue",
      thumbnail: "https://mpk.kita.blue/assets/thumbnail-mpkj.png",
      hideInPrint: true,
      kind: "School dashboard",
    },
  ],
  education: [
    {
      school: "Sekolah Tinggi Teknologi Terpadu Nurul Fikri",
      degree: "Bachelor's degree (S1), Informatics Engineering",
      grade: "GPA 3.97 / 4.00",
      start: "2024",
      end: "2028",
    },
    {
      school: "SMK Al-Asiyah",
      degree: "Vocational High School (SMK), Computer and Network Engineering",
      start: "2021",
      end: "2024",
    },
  ],
  stack: [
    {
      group: "Languages",
      items: ["TypeScript", "JavaScript", "Go", "Kotlin", "Rust", "Python", "SQL"],
    },
    {
      group: "Frontend",
      items: ["React", "Next.js", "SolidJS", "Astro", "TanStack", "React Aria", "Tailwind CSS"],
    },
    {
      group: "Backend",
      items: [
        "Bun",
        "Elysia",
        "Node.js",
        "Postgres",
        "Drizzle",
        "Redis",
        "BullMQ",
        "RabbitMQ",
        "Better Auth",
      ],
    },
    { group: "Mobile & Desktop", items: ["Android", "Jetpack Compose", "Tauri"] },
    { group: "DevOps", items: ["Kubernetes", "Terraform", "Docker", "ArgoCD", "Flux"] },
    { group: "Cloud", items: ["AWS", "Google Cloud", "Cloudflare", "DigitalOcean", "Upstash"] },
    { group: "Testing", items: ["Playwright", "Testing Library"] },
    { group: "Design", items: ["Figma", "Adobe CC"] },
  ],
} as const;
