export interface FaqEntry {
    question: string;
    answer: string;
    open?: boolean;
}

export interface TabCopy {
    label: string;
    nightly?: boolean;
    caption: string;
}

export interface PointCopy {
    title: string;
    nightly?: boolean;
    body: string;
}

export const en = {
    root: "/",
    lang: "en",
    langName: "English",
    home: {
        title: "Sikemux · One fast workspace for all your projects and AI coding agents",
        description:
            "Run Claude Code, Codex, Antigravity, and more side by side — using your own subscriptions, with a built-in browser, MacBook notch island, and native phone apps.",
        featureList: [
            "Runs Claude Code, Codex, Antigravity, OpenCode, Grok, Hermes, Pi, OMP and Muse with your own plan, plus any ACP agent",
            "Parallel git worktrees orchestrated by @Chief, with instant Chat UI to raw TUI toggle and cross-agent handoff",
            "Built-in WebKit browser beside every chat with signed-in profiles and instant human takeover",
            "Local AES-256-GCM Vault with zero-exposure blind-fill and 1Password op:// references (nightly builds)",
            "MacBook notch island, native iPhone and Android apps, and end-to-end encrypted multi-host linking",
            "~30 MB native Rust GPU-drawn workspace with live multi-account quota bars and 13 native connectors",
            "Interactive HTML artifacts and on-demand accessibility-first Computer Use (nightly builds)",
        ],
        shareAlt:
            "Sikemux: one fast workspace for all your projects and AI coding agents. @Wren working beside its live WebKit browser tab with @Chief orchestrating parallel workers in the right rail.",
        operatingSystem: "macOS 11 or later, Linux, Windows 10 or later",
    },
    nav: {
        home: "Sikemux home",
        main: "Primary",
        features: "Features",
        agents: "Agents",
        mods: "Mods",
        docs: "Docs",
        compare: "Compare",
        changelog: "Changelog",
        theme: "Switch between light and dark",
        download: "Download",
        menu: "Menu",
        languages: "Language",
    },
    download: {
        mac: "Download for Mac",
        windows: "Download for Windows",
        linux: "Download for Linux",
        iphone: "Download on the App Store",
        android: "Get the Android app",
    },
    hero: {
        pillMeta: "MIT Open Source · Native Rust",
        h1Lead: "One fast workspace for all your projects and ",
        h1Highlight: "AI coding agents.",
        sub: "Run Claude Code, Codex, Antigravity, and more side by side — using your own subscriptions, with a built-in browser, MacBook notch island, and native phone apps.",
        star: "Star on GitHub",
        copyLabel: "Copy install command",
        trust: ["~30 MB native Rust", "Your own subscriptions", "Free & MIT open-source", "macOS · Windows · Linux"],
        alt: "The Sikemux window: @Wren, an Antigravity agent on Gemini 4 Neon, fixing cart totals with its tool calls and diff open beside the live cart page in its browser tab, and @Chief with its workers in the right rail",
    },
    agents: {
        eyebrow: "NO AI OF ITS OWN · IT RUNS YOURS",
        heading: "Every agent you already pay for.",
        body: "Install any agent CLI the usual way and sign in. Sikemux detects it automatically and runs it on its native protocol with your existing subscription — or free models via OpenCode and any custom ACP agent. Zero markup, zero extra seat tax.",
        any: "+ Any ACP agent",
        caption: ["Native drivers", "stream-json", "app-server", "ACP", "Zero model resale"],
    },
    work: {
        eyebrow: "ORCHESTRATION & PROJECTS",
        heading: 'One <span class="at">@Chief</span>. Parallel git worktrees. Zero tab chaos.',
        body: "Give <code>@Chief</code> a goal and watch it split work across Claude Code, Codex, and Antigravity workers — each in its own isolated git worktree with its own ports and branch. Track every agent's status in one live rail tree, jump into any chat, flip to raw terminal TUI, or hand off mid-thread when a quota runs low.",
        tabsLabel: "Workspace views",
        tabs: [
            {
                label: "<code>@Chief</code> &amp; Worktrees",
                caption: "<code>@Chief</code> fans tasks across Claude, Codex, and Gemini workers in isolated git worktrees, then lands each branch once CI passes.",
            },
            {
                label: "Chat UI ↔ Raw Terminal",
                caption: "Flip any Claude Code or Codex session between Sikemux's structured Chat UI and its raw native TUI in one click — unsent drafts and full history stay intact.",
            },
            {
                label: "Cross-Agent Handoff",
                caption: "Hit a rate limit mid-fix or want a second model's review? Hand off a live thread from Claude to Gemini, Codex, or OpenCode with full context preserved.",
            },
        ] as TabCopy[],
        pills: [
            "<code>@agent</code> · <code>#issue</code> · <code>!PR</code> · <code>+file</code> mentions",
            "Built-in code editor &amp; Git diffs",
            "450+ themes",
        ],
    },
    browser: {
        eyebrow: "BROWSER & ZERO-TRUST SECRETS",
        heading: "A real browser beside every chat. Secrets the agent never sees.",
        body: "Every agent gets a native WebKit browser tab right next to its thread — with separate signed-in profiles for Work, Personal, and QA. Agents drive pages in parallel, inspect console and network logs, and step back the moment you click in to take over. Pair it with the local AES-256-GCM <strong>Vault</strong> so agents blind-fill logins, 2FA codes, API keys, cards, and 1Password <code>op://</code> references through your approval gate without ever reading raw values.",
        tabsLabel: "Browser and vault",
        nightly: "Nightly",
        tabs: [
            {
                label: "Built-in Browser &amp; Profiles",
                caption: "<code>@Wren</code> on Gemini 4 Neon, its tool calls and diff open, beside the staging cart it drives in its own WebKit tab.",
            },
            {
                label: "Encrypted Vault (Blind-Fill)",
                nightly: true,
                caption: "The local AES-256-GCM Vault: secrets, payment cards and 1Password <code>op://</code> references, filled through your approval gate.",
            },
        ] as TabCopy[],
        points: [
            {
                title: "Signed-in profiles",
                body: "Stay logged in across Work, Personal, and QA without re-authenticating every run.",
            },
            {
                title: "Live human takeover",
                body: "Click or type in any agent's tab — it pauses immediately and yields control.",
            },
            {
                title: "Zero-exposure blind-fill",
                nightly: true,
                body: "AES-256-GCM local encryption + 1Password <code>op://</code> support; values are injected directly into the page, never exposed to model context.",
            },
        ] as PointCopy[],
    },
    pocket: {
        eyebrow: "DESK, NOTCH & POCKET",
        heading: "Approve from the notch. Ship from your phone. Link every host.",
        body: "A live island over your MacBook notch tracks active agents and surfaces permission asks over any app — approve a command or answer a question without switching windows. Step away from your desk and native iPhone and Android apps keep you connected across your Mac, Linux servers, and SSH hosts over end-to-end encryption. Close the app anytime: the background core keeps every terminal and agent running.",
        shots: [
            {
                title: "MacBook Notch Island",
                alt: "@Otter asking for permission inside the MacBook notch island",
            },
            {
                title: "Native Phone & Multi-Host",
                alt: "The iPhone app listing pending asks for MacBook Pro, with linked hosts in the rail",
            },
        ],
        avail: [
            { title: "MacBook Notch Island", body: "Built into macOS app" },
            { title: "iPhone App", body: "Live on the App Store (iOS 17+)" },
            { title: "Android App", body: "Native Kotlin + Compose (Google Play Beta)" },
            { title: "Headless Hosts", body: "One-line <code>--host</code> core install on any Linux or SSH server" },
        ],
    },
    speed: {
        eyebrow: "ENGINEERED IN RUST · GPUI",
        heading: "~30 MB native Rust. Everything else is an Electron browser in a box.",
        body: "Drawn directly on the GPU with GPUI and using the OS's own WebKit — never bundling Chromium. Typing, scrolling, and git diffs stay instantaneous even with twenty agents streaming at once.",
        benchLabel: "Installer sizes on Apple Silicon",
        benchNote: "Apple Silicon installer sizes, checked 13 Nov 2026",
        metrics: [
            { value: "~30 MB", label: "full desktop app" },
            { value: "10×", label: "smaller than Cursor" },
            { value: "$0", label: "free & MIT forever" },
        ],
        tabsLabel: "Workbench",
        tabs: [
            {
                label: "All Accounts &amp; Live Limits",
                caption: "Monitor live 5-hour session and weekly quota bars across every Personal, Work, and Team account (Claude, Codex, Antigravity) — and shift work before you hit a wall.",
            },
            {
                label: "Connectors &amp; Production Gates",
                caption: "Native tools for GitHub, GitLab, Bitbucket, Linear, Jira, Slack, AWS, Cloudflare, Vercel, SigNoz, Rundeck, and your databases — using your own sign-in, with explicit approval gates before any production write.",
            },
            {
                label: "Interactive Artifacts &amp; Computer Use",
                caption: 'Agents render live HTML latency dashboards, architecture diagrams, and interactive UI mockups in a tab you can pin or share. In <em class="nightly-inline">Nightly builds</em>, our on-demand lean Rust helper (<code>desktop_drive</code>, 0 bytes added to the DMG) adds accessibility-first Computer Use with fail-closed approvals across macOS, Linux, and Windows.',
            },
        ] as TabCopy[],
    },
    get: {
        eyebrow: "GET SIKEMUX",
        heading: "Install in ten seconds. No account required.",
        body: "Free and MIT-licensed on your own host. Sign in only if you want to pair your phone or link remote hosts.",
        terminalTitle: "install",
        comments: {
            brew: "# macOS (Homebrew)",
            curl: "# macOS or Linux",
            scoop: "# Windows (Scoop)",
            host: "# Headless Linux / SSH host (core only)",
        },
        needs: {
            macOS: "Apple Silicon · macOS 11+",
            linux: "x86_64 & arm64 · Ubuntu 24.04 / Debian 13+",
            windows: "x64 & arm64 · Windows 10 22H2+",
            iPhone: "iOS 17+",
            android: "Beta",
        },
        appStore: "App Store",
        joinTest: "Join Google Play test",
        whatsNew: "What's new",
        everyRelease: "Every release",
    },
    faq: {
        heading: "Honest FAQ",
        entries: [
            {
                question: "What is Sikemux, in one sentence?",
                answer: "A free, MIT-licensed native Rust desktop workspace where all your AI coding agents — Claude Code, Codex, Antigravity, and more — run side by side on your own subscriptions, with a built-in browser, MacBook notch island, and native phone apps.",
            },
            {
                question: "Which coding agents does it work with?",
                answer: '<a href="/agents/claude-code">Claude Code</a>, <a href="/agents/codex">Codex</a>, <a href="/agents/antigravity">Antigravity</a>, <a href="/agents/opencode">OpenCode</a>, <a href="/agents/grok">Grok</a>, <a href="/agents/hermes">Hermes</a>, <a href="/agents/pi">Pi</a>, <a href="/agents/omp">OMP</a>, and <a href="/agents/muse">Muse</a> — plus any custom ACP (Agent Client Protocol) agent. Install an agent the usual way and sign in; Sikemux finds it and runs it natively on your own plan.',
            },
            {
                question: "Does Sikemux send my code to its own AI or proxy my keys?",
                answer: "No. Sikemux has no AI of its own and never resells tokens. Your code goes straight from your host to the agent provider you chose, using your own subscription or API key.",
            },
            {
                question: "Is it free? How does Sikemux stay alive?",
                answer: "Yes. Sikemux is free and MIT-licensed, and needs no account on your own host. Nothing is for sale today. When paid plans open later, they will only cover things that cost us money to run — hosted agent hosts (<strong>Shed</strong>) and <strong>Team</strong> org features. Everything you run on your own hosts stays free and MIT forever.",
                open: true,
            },
            {
                question: "What platforms are supported?",
                answer: 'Apple Silicon Macs (macOS 11+), Windows 10 22H2+ (x64 and arm64), Linux (x86_64 and arm64 via <code>.deb</code>, Arch, AppImage; headless <code>--host</code> core on any server), iPhone (live on the App Store), and Android (native beta in Google Play testing).',
            },
            {
                question: "What is in Nightly builds vs Stable?",
                answer: "Stable releases ship every verified workspace feature. Opting into Nightly builds gives early access to the AES-256-GCM <strong>Vault</strong> (blind-fill + 1Password <code>op://</code>) and on-demand native <strong>Computer Use (<code>desktop_drive</code>)</strong>.",
            },
        ] as FaqEntry[],
    },
    close: {
        heading: "Bring your agents. Keep your plans.",
        sub: "One ~30 MB native Rust workspace across macOS, Windows, Linux, and your phone.",
        docs: "Read the Docs",
        star: "Star on GitHub",
    },
    footer: {
        tagline: "One fast workspace for all your projects and AI coding agents.",
        productOf: "Sikemux is a product of Nodelike",
        product: "Product",
        help: "Resources",
        company: "Legal & Company",
        phone: "Phone app",
        brand: "Brand",
        privacy: "Privacy",
        terms: "Terms",
        refunds: "Refunds",
        contact: "Contact",
        free: "Free & MIT",
    },
};

export type Copy = typeof en;
