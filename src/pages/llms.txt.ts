import type { APIRoute } from "astro";
import { AGENTS, agentPath } from "../lib/agents";
import { COMPARISONS, comparisonPath } from "../lib/comparisons";
import { en } from "../i18n/en";
import { APP_STORE_URL, DISCORD_URL, INSTALL_COMMAND, REPO_URL, X_URL } from "../lib/release";

export const GET: APIRoute = ({ site }) => {
    const url = (path: string) => new URL(path, site).href;
    const body = `# Sikemux

> Own your software factory. Agents build and ship. You make the calls. Sikemux is open-source agentic infrastructure: a free, MIT-licensed native app for Mac, Windows and Linux. It runs the coding agents you already use (Claude Code, Codex, Antigravity, OpenCode, Hermes, Grok, OMP and Pi), signed in with your own plan, in one window with a code editor, terminals, Git review, a real browser tab for each agent, an iOS Simulator, and your GitHub, GitLab, Bitbucket, Jira, database, AWS, Rundeck, SigNoz and Bruno views. Sikemux has no AI of its own and never sends code anywhere except to the agent you choose.

- Download: ${url("/")} (macOS 11 or later on Apple Silicon, about 30 MB; Windows 10 22H2 or later on x64 and arm64, also through Scoop; Linux on x86_64 and arm64 as a .deb or AppImage from GitHub Releases, on Ubuntu 24.04, Debian 13 or newer)
- Install from a terminal: \`${INSTALL_COMMAND}\`
- GitHub: ${REPO_URL}
- Docs: https://docs.sikemux.com
- X: ${X_URL}
- Discord: ${DISCORD_URL}
- iOS App Store: ${APP_STORE_URL}

## Vault

In nightly builds for now: the Vault keeps your details, logins, API keys, 2FA seeds, cards and documents encrypted on your computer, and fills them into web pages without the agent seeing the values.

## Agents

${AGENTS.map((agent) => `- [${agent.name}](${url(agentPath(agent))}): ${agent.maker}'s coding agent, run ${agent.chat ? "in a chat or its own terminal UI" : "in a terminal"} inside Sikemux`).join("\n")}

## Compared

${COMPARISONS.map((comparison) => `- [Sikemux vs ${comparison.name}](${url(comparisonPath(comparison))}): ${comparison.name} is a ${comparison.kind}`).join("\n")}

## Questions

${en.faq.entries.map((entry) => `### ${entry.question}\n\n${entry.answer.replace(/<[^>]+>/g, "")}`).join("\n\n")}

## More

- [Phone app](${url("/phone")}): watch agents and answer them from iPhone (App Store) or Android (in testing)
- [Changelog](${url("/changelog")})
`;
    return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
