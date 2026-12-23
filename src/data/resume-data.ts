import type { ResumeData } from "@/types";
import { socialMedia } from "./social-media";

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
      url: "https://gate.rin.ci",
      thumbnail: "https://gate.rin.ci/og.png",
      tags: ["Rust", "Win32", "Direct2D"],
    },
    {
      title: "Ryu",
      description:
        "Spending tracker for logging transactions, setting budgets, and seeing where the money goes. Runs on the web and desktop, built on Rinci UI.",
      url: "https://ryu.rin.ci",
      thumbnail: "https://ryu.rin.ci/og.jpg",
      tags: ["TanStack", "Tauri", "Cloudflare"],
    },
    {
      title: "Waktu Sholat",
      description:
        "Offline Android prayer-times app matching the Kemenag schedule, with a Qibla compass and five home-screen widgets. Under 300 KB, no ads, no tracking.",
      url: "https://waktu-sholat.rafaar.com",
      thumbnail: "https://waktu-sholat.rafaar.com/og-image.png",
      tags: ["Kotlin", "Android", "Astro"],
    },
    {
      title: "Rinci Link",
      description:
        "Link shortener with custom domains and click analytics. Part of the RINCI suite, alongside Rinci Hub, Rinci Secrets, and Rinci UI.",
      url: "https://link.rin.ci",
      thumbnail: "https://link.rin.ci/og.png?v=2",
      tags: ["Astro", "React"],
    },
    {
      title: "Rinci Secrets",
      description:
        "CLI that pulls secrets from 11 managers, including Infisical, Doppler, Vault, and 1Password, and runs your command with them. Nothing touches disk.",
      url: "https://secrets.rin.ci",
      thumbnail: "https://secrets.rin.ci/og/index.png",
      tags: ["TypeScript", "Bun", "CLI"],
    },
    {
      title: "Rinci Hub",
      description:
        "Transactional email API for RINCI apps. Each request is queued and sent through SMTP, Zoho, or Resend in a set order, with a dashboard for usage and logs.",
      url: "https://in.rin.ci",
      thumbnail: "https://in.rin.ci/og.png",
      tags: ["Bun", "Elysia", "BullMQ"],
    },
    {
      title: "Rinci UI",
      description:
        "Accessible, themeable UI components for React, Solid, Vue, and Svelte, styled with Tailwind CSS. The base for my other projects.",
      url: "https://ui.rin.ci",
      thumbnail: "https://ui.rin.ci/og.png",
      tags: ["React", "Solid", "Vue", "Svelte", "Tailwind CSS"],
    },
    {
      title: "Events Platform",
      description:
        "Multi-tenant platform for creating, managing, and attending events, with ticketing built in.",
      url: "https://events.kita.blue",
      thumbnail: "https://events.kita.blue/og.png",
      tags: ["Next.js"],
    },
    {
      title: "NFCC",
      description:
        "Site for the Nurul Fikri Cybersecurity Community: offensive security workshops, CTFs, and boot-to-root sessions.",
      url: "https://nfcc.my.id",
      thumbnail: "https://nfcc.my.id/hero.webp",
    },
    {
      title: "Forum GenRe Bogor",
      description: "Official website for Forum GenRe Kabupaten Bogor.",
      url: "https://genre.kita.blue",
      thumbnail: "https://genre.kita.blue/og.png",
      hideInPrint: true,
    },
    {
      title: "OSIS SMK Al-Asiyah",
      description: "Official website for the student council of SMK Al-Asiyah.",
      url: "https://osis.kita.blue",
      thumbnail: "https://osis.kita.blue/assets/site/thumbnail-osis.png",
      hideInPrint: true,
    },
    {
      title: "MPK SMK Al-Asiyah",
      description: "Dashboard for the student representative council of SMK Al-Asiyah.",
      url: "https://mpk.kita.blue",
      thumbnail: "https://mpk.kita.blue/assets/thumbnail-mpkj.png",
      hideInPrint: true,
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
