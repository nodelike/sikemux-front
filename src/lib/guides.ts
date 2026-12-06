import type { FeatureId, FaqEntry } from "../i18n/en";

export interface GuideMetric {
    value: string;
    label: string;
    detail: string;
    liveSize?: boolean;
}

export interface GuideVisualRow {
    id: FeatureId;
    title: string;
    body: string;
    alt: string;
    docsHref: string;
    docsLabel: string;
    nightly?: boolean;
}

export interface GuideTable {
    heading: string;
    intro: string;
    headers: [string, string, string];
    rows: Array<[string, string, string]>;
}

export interface GuideSection {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
}

export interface GuideRelatedLink {
    label: string;
    title: string;
    href: string;
}

export interface GuidePageData {
    slug: string;
    shortTitle: string;
    pill: string;
    title: string;
    seoTitle: string;
    titleHighlight: string;
    description: string;
    keywords: string[];
    heroLede: string;
    metrics: [GuideMetric, GuideMetric, GuideMetric];
    visuals: GuideVisualRow[];
    table: GuideTable;
    sections: GuideSection[];
    faq: FaqEntry[];
    related: GuideRelatedLink[];
    ctaHeading: string;
    ctaBody: string;
}

export const GUIDES: GuidePageData[] = [
    {
        slug: "claude-code-gui",
        shortTitle: "Claude Code GUI",
        pill: "Native Rust · GPUI · Mac, Linux & Windows",
        title: "A native Claude Code GUI you actually own.",
        seoTitle: "Claude Code GUI for Mac, Linux & Windows · Native 33 MB Rust Workspace",
        titleHighlight: "you actually own.",
        description:
            "Run Claude Code, Codex, Antigravity (Gemini), and OpenCode in a ~33 MB native Rust GPUI desktop workspace with a multi-agent board, real diff review, persistent terminals, and a built-in WebKit browser.",
        keywords: [
            "Claude Code GUI",
            "Claude Code desktop app",
            "Claude Code macOS GUI",
            "Claude Code Linux GUI",
            "Claude Code Windows GUI",
            "native Rust AI coding IDE",
        ],
        heroLede:
            "Sikemux wraps the real claude CLI on your existing Claude subscription or API key inside a ~33 MB native Rust and GPUI workspace. Switch any session between structured chat and raw terminal TUI in one click, review Git diffs beside the conversation, and give every agent its own WebKit browser tab.",
        metrics: [
            {
                value: "~33 MB",
                label: "Signed macOS DMG",
                detail: "Native Rust + GPUI + OS WebKit. No Electron or bundled Chromium.",
                liveSize: true,
            },
            {
                value: "1-click",
                label: "Chat UI to raw TUI",
                detail: "Flip Claude Code or Codex between GUI and terminal with drafts intact.",
            },
            {
                value: "$0",
                label: "MIT open source",
                detail: "Bring your own subscriptions. Zero token markup or seat tax.",
            },
        ],
        visuals: [
            {
                id: "tui",
                title: "Structured chat when you want it, raw claude TUI when you need it",
                body: "Sikemux speaks Claude Code's native stream-json control protocol directly to the claude binary on your machine. Read streaming tool calls, thinking, and diffs in a clean chat, or flip the same session into Claude's native terminal TUI in one click without losing history or unsent drafts.",
                alt: "The same Claude Code session shown in Sikemux structured Chat UI and raw terminal TUI",
                docsHref: "https://docs.sikemux.com/each-agent/claude-code",
                docsLabel: "Claude Code setup docs",
            },
            {
                id: "browser",
                title: "A real WebKit browser and iOS Simulator right on the desk",
                body: "Every agent gets its own native WebKit browser tab with isolated signed-in profiles for Work, Personal, and QA. Agents inspect console and network logs, drive your local dev server, and test iPhone builds in a live Simulator, while you can click in and take over at any moment.",
                alt: "Built-in WebKit browser beside an agent chat with signed-in browser profiles",
                docsHref: "https://docs.sikemux.com/browser/desk-tabs",
                docsLabel: "Built-in browser docs",
            },
            {
                id: "connectors",
                title: "Real Git diff review and 13 native service connectors",
                body: "Inspect every file an agent changed before committing, review pull requests, CI runs, issues, logs, and databases across GitHub, GitLab, Bitbucket, Linear, Jira, Slack, AWS, Cloudflare, Vercel, SigNoz, Rundeck, and Bruno, with explicit approval gates before any production write.",
                alt: "Connected engineering services paired with a production deployment approval gate",
                docsHref: "https://docs.sikemux.com/agents/connectors",
                docsLabel: "Connectors and gates docs",
            },
        ],
        table: {
            heading: "Built for speed under real agent load",
            intro: "Instead of wrapping Chromium in Electron, Sikemux renders directly on the GPU with GPUI and runs a long-lived Rust daemon (sikemux-core) that keeps your terminals and agents alive even if you quit the window.",
            headers: ["Capability", "How Sikemux ships it", "Verified proof"],
            rows: [
                [
                    "Desktop binary footprint",
                    "Native Rust + GPUI + OS WebKit on macOS, Linux, and Windows",
                    "~33 MB signed macOS DMG, 29.3 MB Windows x64 exe, 37.7 MB Linux amd64 .deb (v0.6.4)",
                ],
                [
                    "Supported harnesses",
                    "Claude Code, Codex, Antigravity (Gemini), OpenCode, Grok, Hermes, Pi, OMP, Muse, plus any ACP agent",
                    "Native stream-json, app-server, RPC, and ACP drivers using your own plans",
                ],
                [
                    "Accounts and quotas",
                    "Multiple Personal, Work, and Team accounts side by side per agent",
                    "Live 5-hour session and 7-day quota bars in the side rail with failover",
                ],
                [
                    "Background persistence",
                    "sikemux-core daemon owns PTYs, chat logs, and dev processes",
                    "Quit or update the UI without killing running agents or terminals",
                ],
                [
                    "Multi-agent board",
                    "Live rail tree, @Chief delegation, isolated git worktrees, and MacBook notch island",
                    "Approve commands or answer questions without switching windows",
                ],
            ],
        },
        sections: [
            {
                heading: "Why a dedicated GUI beats juggling terminal panes",
                paragraphs: [
                    "Running one Claude Code session in a terminal tab works fine until you have four tasks running across two repos, a dev server streaming logs, a PR diff to audit, and a second Claude account nearing its weekly limit. Raw scrollback hides which agent is blocked on a permission prompt and forces you to rebuild context every time you switch panes.",
                    "Sikemux keeps one window per project: your code editor, project search, Git diff review, persistent terminals, browser desk, and every agent chat live side by side. Mentions like @agent, #issue, !PR, and +file wire context straight into the composer, and the MacBook notch island surfaces pending approvals above any app.",
                ],
                bullets: [
                    "Zero credential resale: Sikemux detects your installed claude, codex, antigravity, and opencode binaries and runs them directly with your existing sign-in.",
                    "Keep Personal and Work Claude accounts isolated in separate CLAUDE_CONFIG_DIR folders and watch remaining limits across both.",
                    "Move any chat mid-task to Gemini, Codex, or OpenCode without copy-pasting transcripts, or monitor and approve runs from your phone.",
                ],
            },
        ],
        faq: [
            {
                question: "Does Sikemux work with my existing Claude Pro, Max, or Anthropic API plan?",
                answer: "Yes. Sikemux runs the official claude CLI installed on your computer using your own login. Sikemux has no AI of its own, never proxies your prompts, and never charges a markup on tokens.",
                open: true,
            },
            {
                question: "Which operating systems does the Claude Code GUI support?",
                answer: "Apple Silicon Macs (macOS 11 or later via signed and notarized DMG or Homebrew), Windows 10 22H2+ (x64 and arm64 via installer or Scoop), and Linux (x86_64 and arm64 via .deb, Arch package, or AppImage, plus a headless --host core for SSH servers).",
            },
            {
                question: "Can I still use Claude Code's native slash commands and terminal UI?",
                answer: "Yes. You can switch any live session between Sikemux's structured Chat UI and Claude's raw terminal TUI in one click, keeping your full conversation history and unsent draft.",
            },
            {
                question: "How is Sikemux different from Electron-based agent apps?",
                answer: "Sikemux is written in Rust, drawn on the GPU with GPUI, and uses your OS WebKit instead of bundling Chromium. The signed Apple Silicon installer is about 33 MB compared to 195 MB to 303 MB for Electron-based coding apps, and typing and scrolling stay responsive with dozens of streaming agents.",
            },
        ],
        related: [
            { label: "Guide", title: "Control Claude Code from your phone →", href: "/control-claude-code-from-phone" },
            { label: "Guide", title: "Hand off live chats across Claude, Gemini & Codex →", href: "/cross-agent-handoff" },
            { label: "Compare", title: "Sikemux vs T3 Code (33 MB vs 195.4 MB) →", href: "/vs/t3code" },
            { label: "Engineering", title: "Why We Built a Bare-Minimum Agent Kernel →", href: "/blog/bare-minimum-agent-kernel" },
        ],
        ctaHeading: "Run Claude Code in a ~33 MB native Rust workspace.",
        ctaBody: "Free and MIT-licensed on macOS, Linux, and Windows. Install in ten seconds with no account required.",
    },
    {
        slug: "control-claude-code-from-phone",
        shortTitle: "Phone remote control",
        pill: "Native iOS & Android · E2EE QUIC",
        title: "Control Claude Code from your phone.",
        seoTitle: "Control Claude Code from Your Phone · Native iOS & Android Remote",
        titleHighlight: "from your phone.",
        description:
            "Monitor and steer Claude Code, Codex, and Gemini from native iPhone and Android apps over end-to-end encrypted QUIC, with a swipeable Ask decision deck, Live Activities, HyperIsland, and live browser tab takeover.",
        keywords: [
            "control Claude Code from phone",
            "Claude Code iPhone app",
            "Claude Code Android app",
            "remote AI coding agent monitor",
            "approve coding agents from mobile",
        ],
        heroLede:
            "Step away from your desk without pausing your agents. Native iPhone and Android apps connect directly to your Mac and Linux hosts over end-to-end encrypted iroh QUIC relays so you can approve asks, watch Live Activities or HyperIsland, and take over an agent's live browser tab right from your pocket.",
        metrics: [
            {
                value: "E2EE",
                label: "iroh QUIC transport",
                detail: "Direct encrypted host-to-phone link. Sikemux servers cannot read your chats.",
            },
            {
                value: "0.8 s",
                label: "Hold to confirm",
                detail: "Swipe to approve safe asks; risky money, access, or prod gates require a deliberate hold.",
            },
            {
                value: "Live",
                label: "Browser takeover",
                detail: "Open an agent's live WebKit tab full screen on your phone, tap, type, and hand it back.",
            },
        ],
        visuals: [
            {
                id: "phone",
                title: "Swipeable Ask deck built for fast, safe decisions",
                body: "Every blocked agent across your Mac and Linux hosts lands in one focused Ask deck. Swipe right to approve with the agent's recommended pick, swipe left to defer for later, or hit Undo within 3 seconds. Any ask touching money, access, or production blocks swipes and requires a 0.8-second Hold to confirm.",
                alt: "Native iPhone app showing pending Asks across linked Mac and Linux hosts",
                docsHref: "https://docs.sikemux.com/getting-started/phone",
                docsLabel: "Phone app guide",
            },
            {
                id: "notch",
                title: "Live Activities on iPhone, Live Updates & HyperIsland on Android",
                body: "Keep progress visible without opening the app. iPhone shows a Live Activity per host on the lock screen and Dynamic Island plus Needs you and Limits home screen widgets. Android 16 and Xiaomi HyperIsland render status-bar Live Updates with agent @names, progress bars, and a direct Review ask button.",
                alt: "Live agent status and permission approvals across desktop notch and mobile",
                docsHref: "https://docs.sikemux.com/getting-started/phone#at-a-glance",
                docsLabel: "Live Activities and HyperIsland docs",
            },
            {
                id: "browser",
                title: "Take over a live desktop browser tab from your phone",
                body: "When an agent hits a login screen, OAuth prompt, or visual check in its desktop WebKit tab, its Ask card streams the encrypted live view to your phone. Tap Take over live to click, scroll, pinch-zoom, and type with full keyboard keys, then tap Done, hand back to resume the agent.",
                alt: "Agent browser tab beside chat ready for live human takeover",
                docsHref: "https://docs.sikemux.com/getting-started/phone#asks-and-how-agents-stand",
                docsLabel: "Live browser takeover docs",
            },
        ],
        table: {
            heading: "What ships on iPhone and Android today",
            intro: "Both mobile clients are thin native apps speaking sikemux-wire directly to your host's sikemux-core daemon. No chat history or credentials sit in plaintext on relay servers.",
            headers: ["Feature", "iPhone (App Store)", "Android (Google Play beta)"],
            rows: [
                [
                    "Availability",
                    "Live on the Apple App Store (iOS 17+)",
                    "Native Android app in Google Play testing beta",
                ],
                [
                    "Lock-screen and bar status",
                    "Live Activities per host + Dynamic Island",
                    "Ongoing notification + Android 16 Live Updates and Xiaomi HyperIsland",
                ],
                [
                    "Home screen widgets",
                    "Needs you widget and multi-account Limits widget",
                    "Limits widget listing every account window",
                ],
                [
                    "Ask decision deck",
                    "Swipe right Approve, swipe left Later, 3 s Undo, 0.8 s Hold to confirm",
                    "Same Ask deck, Undo, Hold to confirm, plus notification actions",
                ],
                [
                    "Privacy and lock",
                    "Optional Face ID / Touch ID lock hides agent names and tasks while locked",
                    "Optional biometric / passcode lock hides details until unlocked",
                ],
            ],
        },
        sections: [
            {
                heading: "Start chats, switch hosts, and inspect artifacts from anywhere",
                paragraphs: [
                    "Your phone is not a read-only viewer. Open the sidebar to browse every project across your linked Mac and Linux hosts, spin up a new chat on any branch with the Worktree switch enabled, check Usage & Limits across all your Claude, Codex, and Antigravity accounts, or inspect interactive HTML artifacts agents generated for review.",
                    "Pairing takes under a minute: sign in on your computer and phone with the same Sikemux account, or enable Require approval for new devices on sensitive hosts so every new phone waits for explicit approval and can be restricted to Watch only or Full access.",
                ],
                bullets: [
                    "Short app switches never drop the connection, and messages typed while reconnecting queue automatically.",
                    "Chats whose agents are sleeping open immediately from saved history and persist across app updates.",
                    "Install on iPhone straight from the App Store, or join the Android beta from the Phone page.",
                ],
            },
        ],
        faq: [
            {
                question: "How is my connection between phone and computer encrypted?",
                answer: "Your phone connects to each host's sikemux-core daemon over end-to-end encrypted iroh QUIC connections. Notifications, Live Activity updates, and live browser tab frames are sealed so Sikemux servers cannot read your chats or code.",
                open: true,
            },
            {
                question: "Can I approve or reject dangerous commands safely on mobile?",
                answer: "Yes. Routine picks support swipe-right Approve with a 3-second Undo window. Any ask involving money, credentials, access, or production writes disables swipe approval and requires holding the confirmation button for 0.8 seconds.",
            },
            {
                question: "Does the phone app work with headless Linux servers as well as a Mac?",
                answer: "Yes. Install the headless core on any Linux or SSH server with curl -fsSL https://sikemux.com/install | sh -s -- --host and sign it in with sikemux login. Your phone shows every linked Mac and Linux host in one unified workspace.",
            },
            {
                question: "Is the phone app behind a paid subscription?",
                answer: "No. Both the iPhone and Android companion apps and linking your own computers are free.",
            },
        ],
        related: [
            { label: "Install", title: "Get Sikemux on iPhone & Android →", href: "/phone" },
            { label: "Guide", title: "Native Claude Code GUI for Mac, Linux & Windows →", href: "/claude-code-gui" },
            { label: "Compare", title: "Sikemux vs Orca (binary size & mobile proof) →", href: "/vs/orca" },
            { label: "Engineering", title: "Why We Built a Bare-Minimum Agent Kernel →", href: "/blog/bare-minimum-agent-kernel" },
        ],
        ctaHeading: "Keep shipping after you leave your desk.",
        ctaBody: "Pair your Mac or Linux host with the native iPhone or Android app over end-to-end encrypted QUIC.",
    },
    {
        slug: "cross-agent-handoff",
        shortTitle: "Cross-agent handoff",
        pill: "Claude · Gemini · Codex · OpenCode",
        title: "Switch AI coding agents mid-chat without losing context.",
        seoTitle: "Cross-Agent Handoff · Switch Between Claude Code, Gemini, Codex & OpenCode",
        titleHighlight: "without losing context.",
        description:
            "Move a live coding thread between Claude Opus, Gemini 4 Neon (Antigravity), Codex, and OpenCode without LLM summarization, plus snapshot and resume full worktrees with Batons.",
        keywords: [
            "cross-agent handoff",
            "switch Claude Code to Codex mid-chat",
            "Claude Code rate limit failover",
            "hand off chat Claude to Gemini",
            "resumable AI agent baton",
        ],
        heroLede:
            "Hit a Claude rate limit mid-refactor or want a second model's audit on the exact same bug? Because sikemux-core owns the canonical folded transcript, you can switch harnesses in the composer and keep working in one continuous thread, or snapshot the entire checkout into a resumable Baton.",
        metrics: [
            {
                value: "0",
                label: "LLM summary tokens",
                detail: "Deterministic context selection built directly from the canonical thread log.",
            },
            {
                value: "16K-64K",
                label: "Window-relative budget",
                detail: "Automatically scales to 8% of the target model's effective context window.",
            },
            {
                value: "1-click",
                label: "Resumable Batons",
                detail: "Move staged, unstaged, and untracked edits plus task context to another account or host.",
            },
        ],
        visuals: [
            {
                id: "handoff",
                title: "One continuous thread across Claude, Gemini, Codex, and OpenCode",
                body: "Pick another harness in the model picker whenever a chat is idle. Sikemux starts a fresh vendor session behind the scenes, previews the exact handoff payload and token count above your composer, and keeps both models inside one unbroken conversation.",
                alt: "A live chat thread showing a Context handoff divider from Claude to Gemini",
                docsHref: "https://docs.sikemux.com/agents/worktrees-and-handoffs#live-cross-harness-handoffs",
                docsLabel: "Cross-harness handoff docs",
            },
            {
                id: "limits",
                title: "Live quota bars and one-click failover before you hit a wall",
                body: "Track 5-hour session and 7-day usage bars across every Personal, Work, and Team account for Claude Code, Codex, and Antigravity. When an account hits its cap, the limit banner right under the chat offers Hand off baton so you can pick up immediately on another account or harness.",
                alt: "Live session and weekly quota bars across multiple Claude, Codex, and Antigravity accounts",
                docsHref: "https://docs.sikemux.com/agents/accounts#limits",
                docsLabel: "Accounts and live limits docs",
            },
            {
                id: "memory",
                title: "Shared Playbook rules and decisions follow every handoff",
                body: "Project rules, recent architectural decisions, and plain Markdown knowledge under .sikemux/space/memory/ belong to the project, not to a single CLI. Whether Claude starts the feature and Gemini writes the property tests, every agent reads the same ground truth.",
                alt: "Playbook Rules view shared across every agent harness",
                docsHref: "https://docs.sikemux.com/agents/memory",
                docsLabel: "Shared memory docs",
            },
        ],
        table: {
            heading: "Exactly what crosses over in a deterministic handoff",
            intro: "Instead of burning tokens on lossy LLM summaries, sikemux-core selects structured slices of the folded transcript inside an 8% target-window budget (clamped 16,000 to 64,000 tokens). Reasoning traces, raw tool blobs, and binary attachments stay out, while the new agent can read full prior history through Sikemux tools anytime.",
            headers: ["Handoff slice", "Selection rule", "Budget cap"],
            rows: [
                [
                    "First user request",
                    "Always preserved verbatim so the original goal never drifts",
                    "Up to 12% of budget (8K to 24K chars)",
                ],
                [
                    "Latest exchanges",
                    "Word-for-word recent user and assistant turns until budget fills",
                    "Single turn capped at 9% (6K to 18K chars)",
                ],
                [
                    "Recent commands",
                    "Up to 20 shell commands with exit outcomes",
                    "200 chars each (6% of budget)",
                ],
                [
                    "Touched files",
                    "Up to 40 modified file paths from the thread",
                    "3% of budget",
                ],
                [
                    "Decisions and rules",
                    "Up to 40 project decisions (last 14 days) plus active rules",
                    "10% decisions + 6% rules",
                ],
            ],
        },
        sections: [
            {
                heading: "Resumable Batons: snapshot code, edits, and proof in one click",
                paragraphs: [
                    "Sometimes you need to move more than a chat transcript. A Sikemux Baton captures a complete snapshot of an agent's workspace: its checkout including staged, unstaged, and untracked edits, plus the task, its deterministic handoff payload, and verification proof, with secrets automatically stripped out. Creating a Baton leaves your Git branches untouched.",
                    "Saved Batons collect under Batons in the agents rail showing who created them, how long ago, and how many files they hold. Pick up any Baton in a fresh git worktree locally, on another Claude or Codex account, on a different model, or on a linked Linux or Mac host.",
                ],
                bullets: [
                    "Switch back cleanly: Sikemux keeps the previous harness's vendor resume_id (RanOn), so returning to the original agent resumes its native session without re-sending a handoff.",
                    "Branch any conversation with /fork to test two models or approaches side by side from the exact same context.",
                    "Idle prompt-cache-boundary compaction tracks provider cache expiry windows so returning to a long chat avoids unnecessary cold misses.",
                ],
            },
        ],
        faq: [
            {
                question: "Does cross-agent handoff use an LLM to summarize my chat?",
                answer: "No. sikemux-core builds the handoff deterministically from its folded transcript with zero LLM summarization calls, and previews the exact token estimate above your composer before you send.",
                open: true,
            },
            {
                question: "Which agents can hand off to each other?",
                answer: "Any chat-capable harness in Sikemux: Claude Code, Codex, Antigravity (Gemini), OpenCode, Hermes, Pi, OMP, Grok, Muse, and custom ACP agents.",
            },
            {
                question: "What happens if I switch from Claude to Gemini and then back to Claude?",
                answer: "Sikemux retains the original harness's resume_id (RanOn). If you switch back before the new harness runs, or resume the prior vendor session, you keep continuity without redundant handoff prompts.",
            },
            {
                question: "How is a Baton different from a git stash or branch push?",
                answer: "A Baton bundles staged, unstaged, and untracked file changes together with the task, deterministic handoff context, and proof (minus secrets), without mutating your Git branches. You can resume it in one click on another account, model, fresh worktree, or linked host.",
            },
        ],
        related: [
            { label: "Guide", title: "Parallel multi-agent workspaces with @Chief →", href: "/multi-agent-workspace" },
            { label: "Guide", title: "Native Claude Code GUI for Mac, Linux & Windows →", href: "/claude-code-gui" },
            { label: "Compare", title: "Sikemux vs T3 Code (verified comparison) →", href: "/vs/t3code" },
            { label: "Engineering", title: "Why We Built a Bare-Minimum Agent Kernel →", href: "/blog/bare-minimum-agent-kernel" },
        ],
        ctaHeading: "Never lose momentum to a rate limit again.",
        ctaBody: "Hand off live threads across Claude Code, Gemini, Codex, and OpenCode inside one MIT-licensed Rust workspace.",
    },
    {
        slug: "multi-agent-workspace",
        shortTitle: "Multi-agent workspace",
        pill: "@Chief · Warm CoW Worktrees · Agent Kernel",
        title: "One multi-agent workspace built on OS physics.",
        seoTitle: "Multi-Agent Coding Workspace · Parallel Git Worktrees & @Chief Orchestration",
        titleHighlight: "built on OS physics.",
        description:
            "Run parallel coding agents in APFS copy-on-write git worktrees under @Chief with dedicated ports, line-owned linear landing, shared Markdown memory, Signed Rooms, and real-render verification.",
        keywords: [
            "multi-agent coding workspace",
            "parallel coding agents git worktrees",
            "APFS copy-on-write git worktrees",
            "multi-agent orchestrator Claude Code Codex",
            "AI agent kernel",
        ],
        heroLede:
            "Running multiple coding agents in one folder breaks on clobbered diffs, port collisions, and cold rebuilds. Sikemux puts deterministic OS primitives in a thin Rust agent kernel: @Chief fans tasks across warm-cloned git worktrees, enforces line-level commit ownership, verifies builds in a linear landing queue, and gives every worker a real browser to prove its work.",
        metrics: [
            {
                value: "~2 s",
                label: "Warm CoW worktree",
                detail: "42.3 GB isolated checkout warms in ~103 MB (99.96% disk saved on 40.8 GB Rust cache).",
            },
            {
                value: "1,164 tok",
                label: "MCP gateway turn-1",
                detail: "26 canonical syscalls behind guide + call: 97.9% leaner than Anthropic's 55K baseline.",
            },
            {
                value: "<10 ms",
                label: "0-token memory lint",
                detail: "Deterministic checks for broken links, leaked secrets, and git-diff staleness.",
            },
        ],
        visuals: [
            {
                id: "chief",
                title: "@Chief splits goals across isolated git worktrees with dedicated ports",
                body: "Brief @Chief once and let it fan work across Claude, Codex, and Gemini workers, each in its own branch and warm APFS copy-on-write worktree with 10 dedicated persistent ports (21000 to 30999). Track every worker in one live rail tree or jump into any chat at any time.",
                alt: "@Chief orchestrating Claude, Codex, and Gemini workers in isolated git worktrees",
                docsHref: "https://docs.sikemux.com/agents/worktrees-and-handoffs",
                docsLabel: "Worktrees and landing docs",
            },
            {
                id: "memory",
                title: "Shared Space CRDT, SpecLedger, and zero-LLM Markdown memory",
                body: "Every agent reads and updates the same plain Markdown memory tree under .sikemux/space/memory/ (index.md capped at 200 lines) backed by SQLite LWW-CRDT documents, 25 MB SHA-256 blobs, and atomic TTL fencing leases. A deterministic linter catches staleness and leaked keys in under 10 ms with zero LLM spend.",
                alt: "Playbook Rules and shared memory across multiple coding agents",
                docsHref: "https://docs.sikemux.com/agents/agent-kernel",
                docsLabel: "Agent kernel architecture docs",
            },
            {
                id: "browser",
                title: "Real-render verification before anything reaches your review",
                body: "Every worker can boot its checkout's dev server on its own ports, open a real WebKit tab or live iOS Simulator beside its chat, click through flows, inspect console and network errors, and attach visual artifacts and signed VerifierReceipts to its work.",
                alt: "Real WebKit browser beside an agent chat verifying live UI changes",
                docsHref: "https://docs.sikemux.com/browser/vault-and-automation",
                docsLabel: "Browser and simulator verification docs",
            },
        ],
        table: {
            heading: "Measured kernel primitives vs. heuristic frameworks",
            intro: "Every figure below was measured on Apple Silicon (macOS APFS, tiktoken o200k_base) against our live Rust repository and published in our engineering benchmark post.",
            headers: ["Subsystem", "Kernel primitive in sikemux-core", "Measured result"],
            rows: [
                [
                    "Worktree warm start",
                    "APFS copy-on-write clone of target + lockfile-matched node_modules",
                    "~2 s wall time and ~103 MB delta for a 42.3 GB checkout (99.96% disk saved)",
                ],
                [
                    "Line-owned commits",
                    "Per-agent edit journal + atomic linear landing queue with bisection",
                    "Zero merge commits; breaking worker isolated automatically without touching user edits",
                ],
                [
                    "Tool context budget",
                    "26 canonical MCP syscalls behind lazy guide + call gateway",
                    "1,164 tokens on turn 1 (97.9% leaner than Anthropic's 55K baseline)",
                ],
                [
                    "Shared coordination",
                    "Signed Rooms (OS process-tree caller ID, HLC ordering, 8-turn breaker)",
                    "Zero spoofed human identity; Team org E2EE P2P multi-host sync available on Nightly",
                ],
                [
                    "Verification & trust",
                    "SHA-256 hash-chained SpecLedger, VerifierReceipts, and host-side blind-fill Vault",
                    "0 plaintext secret bytes in transcripts; KV-cache-stable rule prefixes",
                ],
            ],
        },
        sections: [
            {
                heading: "Scale across your own machines and Team peers over E2EE P2P",
                paragraphs: [
                    "When one laptop runs out of RAM or cores, link a spare Mac or headless Linux server to your account over end-to-end encrypted iroh QUIC relays. Spawn workers directly on remote hosts with the same worktree isolation, memory-aware Cargo and Gradle build queues, and shared kache/sccache caches.",
                    "On the Nightly channel, org-scoped Shared Space and Team E2EE peer-to-peer agent coordination extend the same signed rooms and worktree discipline across teammates' machines without routing source code through a central cloud runner.",
                ],
                bullets: [
                    "setup_check validates your sikemux.json by booting two fresh worktrees simultaneously, verifying every port-bound task, and confirming clean teardown.",
                    "Idle worktree build caches reclaim automatically if free disk dips below 15 GB, and untouched worktrees prune after 3 days while preserving branches.",
                    "Orchestration playbooks live in editable Markdown skills (sikemux-chief and sikemux-workflows) instead of hardcoded Rust prompts.",
                ],
            },
        ],
        faq: [
            {
                question: "How do parallel agents avoid stepping on each other's Git edits?",
                answer: "Each worker runs in an isolated git worktree (checkout: \"own\") and commits through git_commit, which stages only the exact file ranges that agent edited and replays commits linearly onto the base branch with batch verification and automatic bisection.",
                open: true,
            },
            {
                question: "Why don't parallel worktrees fill my disk or trigger cold Rust rebuilds?",
                answer: "On macOS APFS, Sikemux copy-on-write clones Cargo's target directory and lockfile-matched node_modules while preserving modification times. A 42.3 GB Rust workspace warms in about 2 seconds and ~103 MB of physical disk, and idle caches prune automatically.",
            },
            {
                question: "How do agents verify UI changes instead of just guessing?",
                answer: "Each checkout gets 10 dedicated ports (21000 to 30999) plus its own real WebKit browser tab and optional live iOS Simulator. Agents click, type, inspect console and network errors, and produce core-signed VerifierReceipts.",
            },
            {
                question: "Can agents talk to teammates' agents across machines?",
                answer: "Multi-host linking over end-to-end encrypted iroh QUIC relays ships in Stable for your own Mac and Linux hosts. Org-scoped Shared Space and Team E2EE P2P agent-to-agent coordination are available on Nightly builds.",
            },
        ],
        related: [
            { label: "Engineering", title: "Why We Built a Bare-Minimum Agent Kernel →", href: "/blog/bare-minimum-agent-kernel" },
            { label: "Guide", title: "Hand off live threads across Claude, Gemini & Codex →", href: "/cross-agent-handoff" },
            { label: "Compare", title: "Sikemux vs Orca (worktrees, size & kernel proof) →", href: "/vs/orca" },
            { label: "Guide", title: "Control parallel agents from iPhone & Android →", href: "/control-claude-code-from-phone" },
        ],
        ctaHeading: "Run a parallel fleet on one thin Rust kernel.",
        ctaBody: "Free and MIT open source on macOS, Linux, and Windows. Warm worktrees, line-owned commits, and real browser verification out of the box.",
    },
];

export const guidePath = (guide: Pick<GuidePageData, "slug">) => `/${guide.slug}`;

export const guideBySlug = (slug: string): GuidePageData => {
    const found = GUIDES.find((guide) => guide.slug === slug);
    if (!found) throw new Error(`Unknown guide slug: ${slug}`);
    return found;
};
