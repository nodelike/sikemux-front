export interface ComparisonFact {
    label: string;
    sikemux: string;
    them: string;
    liveSize?: boolean;
}

export interface Comparison {
    slug: string;
    name: string;
    kind: string;
    what: string;
    difference: string;
    pickThem: string[];
    pickSikemux: string[];
    bytes?: number;
    checked?: string;
    measuredAs?: string;
    facts?: ComparisonFact[];
    verifiedProof?: string[];
}

const LIMITS = "You want each plan's limit in view, and a chat that carries on in Codex when Claude runs out.";

export const COMPARISONS: Comparison[] = [
    {
        slug: "t3code",
        name: "T3 Code",
        kind: "agent chat app",
        what: "T3 Code is a free, MIT-licensed app for driving Claude Code, Codex, OpenCode, Cursor, Grok and other agents from one place, on Mac, Windows and Linux, with a phone app that reaches your computer.",
        difference:
            "Both run the agent CLIs on the plans you already pay for. T3 Code is an Electron chat front end for them. Sikemux is a signed and notarized native Rust app drawn on the GPU with GPUI (about 33 MB on macOS vs T3 Code's 195.4 MB Apple Silicon installer), putting each chat in its project alongside the code editor, terminals, Git review, a WebKit browser tab per agent, 13 native service connectors, and live mid-chat handoffs across harnesses.",
        pickThem: ["You want Cursor's agent in the same list.", "You want a large community."],
        pickSikemux: [
            "You want a ~33 MB native Rust and GPUI app that stays responsive with many agents streaming at once.",
            LIMITS,
            "You want native iPhone (Live Activities) and Android (Live Updates and HyperIsland) apps with a swipeable Ask decision deck and encrypted live browser tab takeover.",
            "You want the editor, Git diff review, a WebKit browser per agent, and 13 connectors on the same project.",
        ],
        bytes: 195_374_334,
        checked: "13 November 2026",
        facts: [
            {
                label: "Apple Silicon DMG",
                sikemux: "signed and notarized native GPUI DMG",
                them: "195.4 MB installer (checked 13 Nov 2026)",
                liveSize: true,
            },
            {
                label: "Desktop architecture",
                sikemux: "Native Rust, GPUI, OS WebKit (no bundled Chromium)",
                them: "Electron desktop app",
            },
            {
                label: "License",
                sikemux: "MIT open source, free on your own hosts",
                them: "MIT open source",
            },
            {
                label: "Workspace scope",
                sikemux: "Chats, code editor, Git review, per-agent WebKit browser, iOS Simulator, 13 connectors",
                them: "Agent chat front end (includes Cursor agent)",
            },
        ],
        verifiedProof: [
            "Signed and notarized Apple Silicon macOS DMG (~33 MB), 29.3 MB Windows x64 installer, and 37.7 MB Linux amd64 .deb (v0.6.4).",
            "Native iPhone (App Store, iOS 17+, Live Activities, Dynamic Island) and Android (Google Play beta, Android 16 Live Updates and Xiaomi HyperIsland) companion apps with swipeable Ask decision deck and full-screen encrypted live browser tab takeover over E2EE iroh QUIC.",
            "Live mid-chat cross-harness handoff across Claude Code, Codex, Antigravity (Gemini), OpenCode, and any ACP agent with deterministic window-relative context selection (16K to 64K tokens) plus resumable Batons.",
            "Parallel APFS copy-on-write git worktrees orchestrated by @Chief (~2 s / ~103 MB warm start), Shared Space CRDT with zero-LLM Markdown memory linting, and E2EE P2P multi-host / Team org sync (Nightly).",
        ],
    },
    {
        slug: "orca",
        name: "Orca",
        kind: "agent development environment",
        what: "Orca, from Stably, is a free, MIT-licensed app for running a fleet of coding agents such as Claude Code and Codex on your own subscriptions, each in its own Git worktree, with a browser, an iOS Simulator and a phone app beside them. It runs on Apple Silicon and Intel Macs, Windows and Linux.",
        difference:
            "Orca and Sikemux cover much of the same ground: many agents on your own plans, a browser and an iOS Simulator for them, and a phone app. Orca focuses on worktrees and a catalog of 35+ agents across both Intel and Apple Silicon Macs. Sikemux is a signed and notarized native Rust and GPUI app (about 33 MB vs Orca's 282.2 MB Apple Silicon installer), built around one persistent agent kernel where @Chief coordinates parallel APFS copy-on-write worktrees, live mid-chat cross-harness handoffs, and 13 native service connectors.",
        pickThem: [
            "You need an Intel Mac.",
            "You want an agent Sikemux doesn't run; Orca lists more than 35.",
            "You want each task in its own worktree by default.",
        ],
        pickSikemux: [
            "You want a ~33 MB native Rust and GPUI app instead of a 282.2 MB download, staying fast with dozens of streaming agents.",
            LIMITS,
            "You want live mid-chat handoffs and resumable Batons across Claude Code, Gemini (Antigravity), Codex, and OpenCode.",
            "You want native iPhone (Live Activities) and Android (Live Updates and HyperIsland) apps with encrypted live browser tab takeover, plus GitHub, GitLab, Bitbucket, Linear, Jira, AWS, Cloudflare, Vercel, SigNoz, Rundeck, and database connectors on the same project.",
        ],
        bytes: 282_164_836,
        checked: "13 November 2026",
        facts: [
            {
                label: "Apple Silicon DMG",
                sikemux: "signed and notarized native GPUI DMG",
                them: "282.2 MB installer (checked 13 Nov 2026)",
                liveSize: true,
            },
            {
                label: "Mac support",
                sikemux: "Apple Silicon (macOS 11+), native Rust + GPUI + OS WebKit",
                them: "Apple Silicon and Intel Macs",
            },
            {
                label: "License",
                sikemux: "MIT open source, free on your own hosts",
                them: "MIT open source",
            },
            {
                label: "Orchestration & handoff",
                sikemux: "@Chief parallel CoW worktrees, linear landing queue, live mid-chat cross-harness handoffs and Batons",
                them: "Worktree-per-task runner listing 35+ coding agents",
            },
        ],
        verifiedProof: [
            "Over 8x smaller Apple Silicon download: live ~33 MB signed and notarized native GPUI DMG vs Orca's 282.2 MB Apple Silicon installer (checked 13 November 2026).",
            "Native iPhone (App Store, Live Activities, Dynamic Island) and Android (Google Play beta, Android 16 Live Updates and Xiaomi HyperIsland) apps with swipeable Ask decision deck, 0.8s Hold-to-confirm on risky actions, and encrypted live browser tab takeover over E2EE iroh QUIC.",
            "Live mid-chat cross-harness handoff across Claude Code, Codex, Antigravity (Gemini), OpenCode, and any ACP agent, plus resumable Batons that move uncommitted edits and task context across accounts or linked hosts.",
            "Thin Rust agent kernel: 26 canonical MCP syscalls (1,164-token gateway), Shared Space CRDT with zero-LLM .sikemux/space/memory/ linting under 10 ms, APFS copy-on-write worktrees warmed in ~2 s and ~103 MB, and E2EE P2P multi-host / Team org coordination (Nightly).",
        ],
    },
    {
        slug: "conductor",
        name: "Conductor",
        kind: "parallel agent runner",
        what: "Conductor is a Mac app that runs several Claude Code and Codex agents in parallel, each in its own Git worktree, with a diff to review for each, and Conductor Cloud for agents on hosted machines. It joined Meta on 4 November 2026, and on 12 November said it will keep developing the app, with sign-ups open again.",
        difference:
            "Conductor is built around running many agents side by side and reviewing their diffs. Sikemux is independent and built around the project: one window with the agents, the editor, Git, a browser for each agent and your CI, issues and logs on the same folder. It has no hosted cloud; any computer on your account, or an SSH box you turn into one, runs the agents instead.",
        pickThem: ["You want to fan one task out to many agents and pick the best result.", "You want agents on hosted cloud machines.", "Your workspaces are already there and they work for you."],
        pickSikemux: ["You want an independent, MIT-licensed app on machines you own.", "You want agents to test in their own browser tab or iOS Simulator.", LIMITS],
    },
    {
        slug: "paradev",
        name: "Paradev",
        kind: "parallel agent runner",
        what: "Paradev, called Superset until 26 October 2026, runs many coding agents at once on your own subscriptions, each task in its own Git worktree and branch, and lets you review and merge what they produce. It is free for one person on local workspaces; remote access, automations and its phone app are in Pro at $20 a month, and cloud hours in Team.",
        difference:
            "Paradev is built around the agents. Sikemux is built around the project: agents share one window with the editor, Git, a real browser and your GitHub, GitLab, Bitbucket, Jira, database, AWS, Rundeck, SigNoz and Bruno views, all on the same folder.",
        pickThem: ["You want to run a crowd of agents in parallel and merge the best results.", "Worktree-per-task is the way you want to work.", "You want hosted cloud machines for a team."],
        pickSikemux: ["You want the phone app and your other computers free, not in a paid plan.", "You want agents to test in their own browser tab or iOS Simulator.", "You want a small app: Sikemux is a fraction of Paradev's download."],
        bytes: 250_250_275,
        checked: "13 November 2026",
    },
    {
        slug: "herdr",
        name: "herdr",
        kind: "agent multiplexer",
        what: "herdr is an open-source agent multiplexer that lives in your terminal. Agents run in panes that keep going after you close the window, it shows at a glance which of them need you, and one command installs it on a server over SSH. A desktop app and a phone app sit on top.",
        difference:
            "herdr keeps the agents in terminals and stays out of the way. Sikemux reads each agent's session as a chat you can steer, with the editor, Git review and a browser for each agent on the same project, and shows which agent needs you in the window, over the MacBook notch and on your phone.",
        pickThem: ["You live in the terminal and want your agents there, the way tmux works.", "You want the thinnest layer over your agents' own CLIs."],
        pickSikemux: ["You want agents' work as chats with diffs, not terminal scrollback.", "You want the editor, Git, CI and a browser for each agent in one window.", LIMITS],
    },
    {
        slug: "paseo",
        name: "Paseo",
        kind: "desktop and phone agent app",
        what: "Paseo orchestrates several coding agents from desktop and mobile. It began as a push-to-talk voice remote for Claude Code, is built by one maintainer, and publishes its source on GitHub under its own licence.",
        difference:
            "Paseo is built for reaching your agents from anywhere, by phone and by voice. Sikemux is built around the project at your desk: chats beside the editor, terminals, Git and a browser for each agent, with the phone and the notch for answering them when you're away.",
        pickThem: ["You mostly talk to your agents by voice or from your phone."],
        pickSikemux: ["You want an app under the MIT licence.", "You want the editor, Git review and a browser for each agent at your desk.", LIMITS],
    },
    {
        slug: "cmux",
        name: "cmux",
        kind: "terminal for agents",
        what: "cmux is a native macOS terminal built on Ghostty's engine for running many coding agent sessions, with a sidebar of workspaces and notifications when an agent needs you.",
        difference:
            "cmux is a terminal made for juggling many sessions. Sikemux is an IDE: chats you can read and steer, a code editor, Git review, a browser for each agent and your CI, issues and logs, on one project.",
        pickThem: ["You live in the terminal and want the agents there too.", "You want the lightest possible layer over your shell."],
        pickSikemux: [
            "You want agents' work as chats with diffs, not raw terminal output.",
            "You want the editor, Git and your deploy tools in the same window.",
            "You want to answer your agents from your phone or the notch.",
        ],
    },
    {
        slug: "cursor",
        name: "Cursor",
        kind: "AI code editor",
        what: "Cursor is an AI code editor built on VS Code. It comes with its own agent, its own models and its own subscription, and it is at its best while you write code by hand with AI completing it.",
        difference:
            "Sikemux has no AI of its own. It runs the coding agents you already pay for, such as Claude Code and Codex, and builds the window around them: each agent gets its own browser tab, an iOS Simulator and your Git, CI, issues and logs on the same project.",
        pickThem: ["You write most of the code yourself and want AI completions as you type.", "You want one subscription that bundles the editor and the models."],
        pickSikemux: [
            "Claude Code or Codex does most of the typing, and you want to watch, steer and review it.",
            "You want to keep your Claude or ChatGPT plan instead of paying for another one.",
            "You want agents to test your app in a real browser or iOS Simulator before you look.",
        ],
        bytes: 302_990_563,
        checked: "13 November 2026",
    },
    {
        slug: "zed",
        name: "Zed",
        kind: "code editor",
        what: "Zed is a fast, native code editor written in Rust, with an agent panel and support for external agents. It is built first for writing code by hand.",
        difference:
            "Sikemux assumes the agents do most of the typing. It runs several of them on one repo, each with its own chat, browser tab and terminals, and keeps the editor, Git and your deploy tools a key away.",
        pickThem: ["You mostly write code by hand and want the best editor for it.", "You pair with other people in the editor in real time."],
        pickSikemux: [
            "You spend your day giving tasks to Claude Code or Codex and reviewing what comes back.",
            "You want several agents on one project without juggling terminal windows.",
            "You want your CI, issues, logs and deploys next to the code the agent is changing.",
        ],
        bytes: 88_653_699,
        checked: "13 November 2026",
    },
    {
        slug: "warp",
        name: "Warp",
        kind: "AI terminal",
        what: "Warp is a terminal with AI agents built in. Its agents run in the terminal, with Warp's own models and plans.",
        difference:
            "Sikemux is a whole IDE around the agents you already use: chats with Claude Code, Codex and others, a code editor, Git review, a browser per agent and terminals that keep running after you quit.",
        pickThem: ["You want a terminal first, with AI help on commands.", "You want Warp's own agent and models."],
        pickSikemux: [
            "You want the agent's work as a chat you can read, steer and review, not only a terminal scroll.",
            "You want to keep your Claude or ChatGPT plan.",
            "You want the editor, Git and a browser on the same project as the agent.",
        ],
        bytes: 334_774_677,
        checked: "27 September 2026",
    },
];

export const comparisonPath = (comparison: Comparison) => `/vs/${comparison.slug}`;
