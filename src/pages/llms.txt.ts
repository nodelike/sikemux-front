import type { APIRoute } from "astro";
import { AGENTS, agentPath } from "../lib/agents";
import { COMPARISONS, comparisonPath } from "../lib/comparisons";
import { en } from "../i18n/en";
import { APP_STORE_URL, DISCORD_URL, INSTALL_COMMAND, REPO_URL, X_URL } from "../lib/release";

export const GET: APIRoute = ({ site }) => {
    const url = (path: string) => new URL(path, site).href;
    const body = `# Sikemux

> One fast workspace for all your projects and AI coding agents. Run Claude Code, Codex, Antigravity, OpenCode, Grok, Hermes, Pi, OMP, Muse, and any custom ACP agent side by side — using your own subscriptions — in a free, MIT-licensed ~30 MB native Rust app for macOS, Windows, and Linux. Includes @Chief parallel git worktree orchestration, harness-agnostic Playbook memory (shared Rules, Decisions, and Knowledge surviving compaction and handoffs), one-click Chat UI ↔ raw terminal TUI toggle, live cross-agent thread handoff, a built-in WebKit browser with signed-in profiles and instant human takeover, live multi-account quota bars, interactive HTML artifacts, MacBook notch island, native iPhone and Android apps, multi-host linking, and native connectors for GitHub, GitLab, Bitbucket, Linear, Jira, Slack, AWS, Cloudflare, Vercel, SigNoz, Rundeck, Databases, and Bruno with production approval gates. Sikemux has no AI of its own and never sends code anywhere except to the agent you choose.

- Download: ${url("/")} (macOS 11 or later on Apple Silicon, ~30 MB; Windows 10 22H2 or later on x64 and arm64, also through Scoop; Linux on x86_64 and arm64 as a .deb or AppImage from GitHub Releases, on Ubuntu 24.04, Debian 13 or newer; headless --host core on any Linux/SSH server)
- Install from a terminal: \`${INSTALL_COMMAND}\`
- GitHub: ${REPO_URL}
- Docs: https://docs.sikemux.com
- X: ${X_URL}
- Discord: ${DISCORD_URL}
- iOS App Store: ${APP_STORE_URL}

## Nightly features

- **Playbook Dreaming:** Idle background deduplication, code-anchored staleness retirement, and contradiction checks for agent notes with a full undo log — never touching your own rules.
- **Encrypted Vault (Blind-Fill):** AES-256-GCM local encryption + 1Password \`op://\` references. Agents blind-fill logins, 2FA codes, API keys, and payment cards through your approval gate without raw values ever entering model context.
- **Computer Use (\`desktop_drive\`):** On-demand lean Rust helper (0 bytes added to the DMG) providing accessibility-first Computer Use with fail-closed approvals across macOS, Linux, and Windows.

## Agents

${AGENTS.map((agent) => `- [${agent.name}](${url(agentPath(agent))}): ${agent.maker}'s coding agent, run ${agent.chat ? "in a chat or its own terminal UI" : "in a terminal"} inside Sikemux`).join("\n")}
- Plus any custom ACP (Agent Client Protocol) agent.

## Compared

${COMPARISONS.map((comparison) => `- [Sikemux vs ${comparison.name}](${url(comparisonPath(comparison))}): ${comparison.name} is a ${comparison.kind}`).join("\n")}

## Questions

${en.faq.entries.map((entry) => `### ${entry.question}\n\n${entry.answer.replace(/<[^>]+>/g, "")}`).join("\n\n")}

## More

- [Phone app](${url("/phone")}): watch agents and answer them from iPhone (App Store) or Android (Google Play beta)
- [Changelog](${url("/changelog")})
`;
    return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
