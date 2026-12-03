export interface FaqEntry {
    question: string;
    answer: string;
    open?: boolean;
}

export type FeatureId =
    | "chief"
    | "memory"
    | "tui"
    | "handoff"
    | "limits"
    | "browser"
    | "vault"
    | "artifacts"
    | "notch"
    | "phone"
    | "connectors";

export interface FeatureRowCopy {
    id: FeatureId;
    toc: string;
    title: string;
    line: string;
    alt: string;
    docs: string;
    raw?: boolean;
    nightly?: boolean;
}

export interface AlsoCellCopy {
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
            "Run Claude Code, Codex, Antigravity, and more side by side — using your own subscriptions, with one shared memory, a built-in browser, MacBook notch island, and native phone apps.",
        featureList: [
            "Runs Claude Code, Codex, Antigravity, OpenCode, Grok, Hermes, Pi, OMP and Muse with your own plan, plus any ACP agent",
            "Parallel git worktrees orchestrated by @Chief, with instant Chat UI to raw TUI toggle and live cross-agent handoff",
            "Harness-agnostic Playbook memory: Rules, Decisions, and Knowledge shared across every agent and surviving compaction",
            "Built-in WebKit browser beside every chat with signed-in profiles and instant human takeover",
            "Local AES-256-GCM Vault with zero-exposure blind-fill and 1Password op:// references (nightly builds)",
            "MacBook notch island, native iPhone and Android apps, and end-to-end encrypted multi-host linking",
            "~30 MB native Rust GPU-drawn workspace with live multi-account quota bars, 13 native connectors, and interactive artifacts",
            "On-demand accessibility-first Computer Use and zero-LLM Markdown memory linting in .sikemux/space/memory/",
        ],
        shareAlt:
            "Sikemux: one fast workspace for all your projects and AI coding agents. The New Chat canvas and composer in the center, Projects and Hosts on the left, and @Chief orchestrating parallel agents in the right rail.",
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
        blog: "Blog",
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
        sub: "Run Claude Code, Codex, Antigravity, and more side by side — using your own subscriptions, with one shared memory, a built-in browser, MacBook notch island, and native phone apps.",
        star: "Star on GitHub",
        copyLabel: "Copy install command",
        trust: ["~30 MB native Rust", "Your own subscriptions", "Free & MIT open-source", "macOS · Windows · Linux"],
        alt: "The Sikemux window: the GPU cymatics New Chat canvas and composer in the center, multi-host Projects and Hosts on the left, and @Chief orchestrating parallel agents with live quota bars in the right rail",
    },
    agents: {
        eyebrow: "NO AI OF ITS OWN · IT RUNS YOURS",
        heading: "Every agent you already pay for.",
        body: "Install any agent CLI and sign in as usual. Sikemux detects it automatically and runs it over its native protocol on your existing subscription — or free models via OpenCode and any custom ACP agent. Zero markup, zero seat tax.",
        any: "+ Any ACP agent",
        caption: ["Native drivers", "stream-json", "app-server", "ACP", "Zero model resale"],
    },
    features: {
        eyebrow: "FEATURES · ALL IN ONE WINDOW",
        heading: "Everything your agents need to ship.",
        body: "Sikemux has no AI of its own. It gives the agents you already run a chief to split work across worktrees, one durable memory, a real browser, your services, and a line straight to your notch or phone.",
        docsLabel: "Docs",
        nightly: "Nightly",
        items: [
            {
                id: "chief",
                toc: "@Chief & worktrees",
                title: '<span class="at">@Chief</span> &amp; parallel worktrees',
                line: "Give <code>@Chief</code> a goal and it fans tasks across Claude, Codex, and Gemini workers — each in an isolated git worktree with its own branch and ports.",
                alt: "@Chief splitting checkout fixes across Claude, Codex, and Gemini workers in isolated git worktrees beside the live agent tree",
                docs: "agents/chats#chief",
            },
            {
                id: "memory",
                toc: "One memory, every agent",
                title: "One memory, every agent",
                raw: true,
                line: 'Rules, Decisions, and Knowledge live in one Playbook and plain Markdown tree under <code>.sikemux/space/memory/</code> shared across Claude Code, Codex, Antigravity, and OpenCode — synced across hosts, re-injected after compaction and handoffs, and checked by a deterministic zero-LLM linter.',
                alt: "The Playbook Rules view showing personal and project rules shared across every agent harness",
                docs: "agents/memory",
            },
            {
                id: "tui",
                toc: "Chat UI or raw terminal",
                title: "Chat UI or raw terminal",
                line: "Flip any Claude Code or Codex session between Sikemux's structured chat and the agent's own native terminal TUI in one click — unsent draft and full history intact.",
                alt: "The same @Wren session shown in Sikemux Chat UI and raw Claude Code terminal TUI",
                docs: "agents/chats#gui-and-tui",
            },
            {
                id: "handoff",
                toc: "Hand off a live thread",
                title: "Hand off a live thread",
                line: "Hit a rate limit mid-fix or want a second model's read? Hand that single live thread from Claude to Gemini, Codex, or OpenCode and keep going with full context.",
                alt: "A live chat thread showing a Context handoff divider from claude-opus-5-5 to Gemini 4 Neon",
                docs: "agents/chats#handing-a-chat-to-another-agent",
            },
            {
                id: "limits",
                toc: "Accounts & live limits",
                title: "All accounts &amp; live limits",
                line: "Watch live 5-hour session and weekly quota bars across every Personal, Work, and Team account — Claude, Codex, Antigravity, and more — and shift work before hitting a wall.",
                alt: "Live session and weekly quota bars across Personal, Work, and Team Claude accounts, Codex Pro, and Antigravity",
                docs: "agents/accounts#limits",
            },
            {
                id: "browser",
                toc: "Browser & profiles",
                title: "Built-in browser &amp; profiles",
                line: "Every agent gets a real WebKit browser beside its chat, with separate signed-in profiles for Work, Personal, and QA. Click in anytime to take over immediately.",
                alt: "Built-in WebKit browser beside @Wren chat with the Browser Profiles switcher showing Default, Work, Personal, and Staging QA",
                docs: "browser/desk-tabs#browser-profiles",
            },
            {
                id: "vault",
                toc: "Encrypted vault",
                title: "Encrypted vault",
                nightly: true,
                line: "Store logins, 2FA codes, API keys, cards, and 1Password <code>op://</code> references encrypted locally with AES-256-GCM. Agents blind-fill forms through your approval gate without ever reading raw secrets.",
                alt: "Encrypted Vault listing 1Password references, sealed AWS deploy keys, and masked logins for blind autofill",
                docs: "browser/agents-and-pages#the-vault",
            },
            {
                id: "artifacts",
                toc: "Interactive artifacts",
                title: "Interactive artifacts",
                line: "Agents build live HTML dashboards, latency charts, diagrams, and interactive UI mockups in a tab beside the chat — inspect real data, pin what matters, or share with a link.",
                alt: "Interactive checkout latency dashboard artifact open in a tab beside @Wren chat",
                docs: "browser/agents-and-pages#artifacts",
            },
            {
                id: "notch",
                toc: "MacBook notch island",
                title: "MacBook notch island",
                line: "Live agent status and pending approvals sit over your MacBook notch above any app. Allow a command or answer a question without switching windows.",
                alt: "MacBook notch island showing @Otter requesting permission for a command in the macOS menu bar",
                docs: "agents/chats#when-the-agent-asks-you-something",
            },
            {
                id: "phone",
                toc: "Phone apps & hosts",
                title: "Phone apps &amp; multi-host",
                line: "Link your Mac, Linux servers, and SSH hosts into one end-to-end encrypted workspace. Get pinged on native iPhone and Android apps and answer asks from anywhere.",
                alt: "Native iPhone app showing pending asks for MacBook Pro over a workspace with linked Mac and Linux hosts",
                docs: "getting-started/phone",
            },
            {
                id: "connectors",
                toc: "Connectors & gates",
                title: "Connectors &amp; production gates",
                line: "Native tools for GitHub, GitLab, Bitbucket, Linear, Jira, Slack, AWS, Cloudflare, Vercel, SigNoz, Rundeck, and your databases — on your own sign-in, with explicit approval gates before any production write.",
                alt: "Connected services paired with a live production deployment approval gate",
                docs: "agents/connectors",
            },
        ] as FeatureRowCopy[],
        also: [
            {
                title: "Mentions",
                body: "<code>@agent</code>, <code>#issue</code>, <code>!PR</code>, and <code>+file</code> point any chat straight at the right context.",
            },
            {
                title: "A real workbench",
                body: "Native code editor, terminals, Git diffs, project search, and 450+ themes — without leaving the window.",
            },
            {
                title: "Nothing stops when you quit",
                body: "Agents, terminals, and dev processes stay alive in the background core and return right where you left them.",
            },
            {
                title: "Computer Use",
                nightly: true,
                body: "On-demand Rust helper (<code>desktop_drive</code>) lets agents drive desktop apps through accessibility, behind fail-closed approvals.",
            },
        ] as AlsoCellCopy[],
    },
    speed: {
        eyebrow: "ENGINEERED IN RUST · GPUI",
        heading: "~30 MB native Rust. Everything else is an Electron browser in a box.",
        body: "Drawn directly on the GPU with GPUI and using your OS's own WebKit — never bundling Chromium. Typing, scrolling, and Git diffs stay instant with twenty agents streaming at once.",
        benchLabel: "Installer sizes on Apple Silicon",
        benchNote: "Apple Silicon installer sizes, checked 13 Nov 2026",
        metrics: [
            { value: "~30 MB", label: "full desktop app" },
            { value: "10×", label: "smaller than Cursor" },
            { value: "$0", label: "free & MIT forever" },
        ],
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
        codeSigning: "Code signing policy",
        signLead: "Free code signing provided by",
        signMid: ", certificate by",
        signEnd: ".",
    },
    faq: {
        heading: "Honest FAQ",
        entries: [
            {
                question: "What is Sikemux, in one sentence?",
                answer: "A free, MIT-licensed native Rust desktop workspace where all your AI coding agents — Claude Code, Codex, Antigravity, and more — run side by side on your own subscriptions, with one shared memory, a built-in browser, MacBook notch island, and native phone apps.",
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
                answer: "Stable releases ship every verified workspace feature, including cross-harness Playbook Rules, Decisions, Knowledge, and the deterministic zero-LLM Markdown memory linter. Opting into Nightly builds gives early access to the AES-256-GCM <strong>Vault</strong> (blind-fill + 1Password <code>op://</code>) and on-demand native <strong>Computer Use (<code>desktop_drive</code>)</strong>.",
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
        themes: "Theme editor",
        brand: "Brand",
        privacy: "Privacy",
        terms: "Terms",
        refunds: "Refunds",
        codeSigning: "Code signing policy",
        contact: "Contact",
        free: "Free & MIT",
    },
};

export type Copy = typeof en;
