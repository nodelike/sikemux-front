import type { APIRoute } from "astro";
import { AGENTS, agentPath } from "../lib/agents";
import { COMPARISONS, comparisonPath } from "../lib/comparisons";
import { GUIDES, guidePath } from "../lib/guides";
import { formatIsoDate, getPublishedPosts, postPath } from "../lib/blog";
import { en } from "../i18n/en";
import { APP_STORE_URL, DISCORD_URL, INSTALL_COMMAND, REPO_URL, X_URL } from "../lib/release";

export const GET: APIRoute = async ({ site }) => {
    const base = site ?? new URL("https://sikemux.com");
    const url = (path: string) => new URL(path, base).href;
    const posts = await getPublishedPosts();

    const blogSection =
        posts.length > 0
            ? [
                  "## Engineering Blog",
                  "",
                  ...posts.map(
                      (post) =>
                          `- [${post.data.title}](${url(postPath(post))}) (${formatIsoDate(post.data.publishedAt)}): ${post.data.description}`,
                  ),
                  `- [RSS feed](${url("/rss.xml")})`,
                  `- [Full text corpus (llms-full.txt)](${url("/llms-full.txt")})`,
                  "",
                  "",
              ].join("\n")
            : "";

    const body = `# Sikemux

> One fast workspace for all your projects and AI coding agents. Run Claude Code, Codex, Antigravity, OpenCode, Grok, Hermes, Pi, OMP, Muse, and any custom ACP agent side by side (using your own subscriptions) in a free, MIT-licensed ~30 MB native Rust app for macOS, Windows, and Linux. Built on a thin Rust Agent Kernel: Shared Space CRDT & zero-LLM Markdown memory linting in .sikemux/space/memory/, Signed Rooms with OS-verified caller identity, SHA-256 hash-chained SpecLedger and VerifierReceipts, 26 canonical MCP syscalls (27 with mobile sim), @Chief parallel git worktree orchestration, one-click Chat UI ↔ raw terminal TUI toggle, live cross-agent thread handoff, built-in WebKit browser with signed-in profiles and instant human takeover, live multi-account quota bars, interactive HTML artifacts, MacBook notch island, native iPhone and Android apps, multi-host linking, and native connectors for GitHub, GitLab, Bitbucket, Linear, Jira, Slack, AWS, Cloudflare, Vercel, SigNoz, Rundeck, Databases, and Bruno with production approval gates. Sikemux has no AI of its own and never sends code anywhere except to the agent you choose.

- Download: ${url("/")} (macOS 11 or later on Apple Silicon, ~30 MB; Windows 10 22H2 or later on x64 and arm64, also through Scoop; Linux on x86_64 and arm64 as a .deb or AppImage from GitHub Releases, on Ubuntu 24.04, Debian 13 or newer; headless --host core on any Linux/SSH server)
- Install from a terminal: \`${INSTALL_COMMAND}\`
- Engineering Blog: ${url("/blog")} (RSS: ${url("/rss.xml")})
- GitHub: ${REPO_URL}
- Docs: https://docs.sikemux.com (Full docs corpus: https://docs.sikemux.com/llms-full.txt)
- X: ${X_URL}
- Discord: ${DISCORD_URL}
- iOS App Store: ${APP_STORE_URL}

## Agent Kernel Architecture

- **Shared Space & Model Memory Tree:** Plain Markdown memory under \`.sikemux/space/memory/\` with an \`index.md\` capped at 200 lines and a deterministic zero-LLM linter catching broken links, secret patterns, and git-diff code-anchored staleness, backed by SQLite LWW-CRDT documents, 25 MB content-addressed SHA-256 blobs, and atomic TTL fencing leases.
- **Signed Rooms & Wake Bus:** Multi-agent rooms with OS process-tree caller verification, Hybrid Logical Clock ordering, non-transitive authority, topic spend caps, and an 8-turn automatic loop breaker.
- **SpecLedger & VerifierReceipts:** Append-only SHA-256 hash-chained ledger for rules and decisions with KV-cache-stable prefixes and delta streaming, paired with core-executed unspoofable verification receipts and failed-attempt stepping stones.
- **Capability Sandbox & 26 Canonical MCP Syscalls:** 11 canonical tool families plus standalone primitives (26 syscalls; 27 with mobile \`sim\`), remote MCP manifest SHA-256 pinning against rug pulls, SHA-256 hash-chained chat history logs, Lethal-Trifecta egress taint tracking (\`TaintRegistry\`), compaction-immune approval gates, and direct OS process-tree kill.

## Nightly features

- **Encrypted Vault (Blind-Fill):** AES-256-GCM local encryption + 1Password \`op://\` references. Agents blind-fill logins, 2FA codes, API keys, and payment cards through your approval gate without raw values ever entering model context.
- **Computer Use (\`desktop_drive\`):** On-demand lean Rust helper (0 bytes added to the DMG) providing accessibility-first Computer Use with fail-closed approvals across macOS, Linux, and Windows.

${blogSection}## Guides

${GUIDES.map((guide) => `- [${guide.shortTitle}](${url(guidePath(guide))}): ${guide.description}`).join("\n")}

## Documentation Guides

- [Chats, @Chief & Handoffs](https://docs.sikemux.com/agents/chats)
- [Shared Memory & Playbook](https://docs.sikemux.com/agents/memory)
- [Accounts & Live Quota Limits](https://docs.sikemux.com/agents/accounts)
- [Native Connectors & Approval Gates](https://docs.sikemux.com/agents/connectors)
- [Built-in WebKit Browser & Profiles](https://docs.sikemux.com/browser/desk-tabs)
- [Vault & Interactive Artifacts](https://docs.sikemux.com/browser/agents-and-pages)
- [Phone Apps & Multi-Host Linking](https://docs.sikemux.com/getting-started/phone)

## Agents

${AGENTS.map((agent) => `- [${agent.name}](${url(agentPath(agent))}): ${agent.maker}'s coding agent, run ${agent.chat ? "in a chat or its own terminal UI" : "in a terminal"} inside Sikemux`).join("\n")}
- Plus any custom ACP (Agent Client Protocol) agent.

## Compared

${COMPARISONS.map((comparison) => `- [Sikemux vs ${comparison.name}](${url(comparisonPath(comparison))}): ${comparison.name} is a ${comparison.kind}`).join("\n")}

## Questions

${en.faq.entries.map((entry) => `### ${entry.question}\n\n${entry.answer.replace(/<[^>]+>/g, "")}`).join("\n\n")}

## More

- [Engineering Blog](${url("/blog")}): architecture essays and systems notes
- [Phone app](${url("/phone")}): watch agents and answer them from iPhone (App Store) or Android (Google Play beta)
- [Changelog](${url("/changelog")})
`;
    return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
