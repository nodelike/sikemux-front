import type { Copy } from "./en";

export const zh: Copy = {
    root: "/zh",
    lang: "zh-CN",
    langName: "中文",
    home: {
        title: "Sikemux · 为你的所有项目与 AI 编程智能体打造的极速工作区",
        description:
            "用你自己的订阅并排运行 Claude Code、Codex、Antigravity 等编程智能体，内置原生浏览器、MacBook 刘海岛和手机应用。",
        featureList: [
            "用你自己的订阅运行 Claude Code、Codex、Antigravity、OpenCode、Grok、Hermes、Pi、OMP、Muse 以及任意 ACP 智能体",
            "@Chief 编排并行 Git worktree，支持 Chat UI 与原生终端 TUI 一键切换和跨智能体交接",
            "每个对话旁都配有内置 WebKit 浏览器、独立登录配置文件与实时人工接管",
            "本地 AES-256-GCM 保险库：零暴露盲填与 1Password op:// 引用（Nightly 构建）",
            "MacBook 刘海岛、原生 iPhone / Android 应用与端到端加密多主机互联",
            "约 30 MB 原生 Rust GPU 界面，实时监控多账号额度，内置 13 款常用工具连接器",
            "交互式 HTML 产物与按需无障碍优先的 Computer Use（Nightly 构建）",
        ],
        shareAlt:
            "Sikemux：为你的所有项目与 AI 编程智能体打造的极速工作区。@Wren 在右侧实时 WebKit 浏览器旁修复购物车问题，@Chief 在边栏编排多个智能体。",
        operatingSystem: "macOS 11 及以上，Linux，Windows 10 及以上",
    },
    nav: {
        home: "Sikemux 首页",
        main: "主导航",
        features: "功能",
        agents: "智能体",
        mods: "模组",
        docs: "文档",
        compare: "对比",
        changelog: "更新日志",
        theme: "切换浅色与深色",
        download: "下载",
        menu: "菜单",
        languages: "语言",
    },
    download: {
        mac: "下载 Mac 版",
        windows: "下载 Windows 版",
        linux: "下载 Linux 版",
        iphone: "从 App Store 下载",
        android: "获取 Android 应用",
    },
    hero: {
        pillMeta: "MIT 开源 · 原生 Rust",
        h1Lead: "为你的所有项目与",
        h1Highlight: "AI 编程智能体打造的极速工作区。",
        sub: "用你自己的订阅并排运行 Claude Code、Codex、Antigravity 等智能体，内置原生浏览器、MacBook 刘海岛与原生手机应用。",
        star: "在 GitHub 点 Star",
        copyLabel: "复制安装命令",
        trust: ["约 30 MB 原生 Rust", "使用你自己的订阅", "免费且 MIT 开源", "macOS · Windows · Linux"],
        alt: "Sikemux 窗口：Antigravity 智能体 @Wren 正在修复购物车金额计算，工具调用与代码差异在左侧展开，中间是它的实时浏览器标签页，右侧是 @Chief 及其并行工作节点",
    },
    agents: {
        eyebrow: "它自己没有 AI · 它运行你的",
        heading: "运行你已经在付费的每一个智能体。",
        body: "像往常一样安装智能体 CLI 并登录。Sikemux 会自动发现它，并用你已有的订阅按原生协议运行——也可以通过 OpenCode 使用免费模型，或接入任意自定义 ACP 智能体。零加价，零额外席位税。",
        any: "+ 任意 ACP 智能体",
        caption: ["原生驱动", "stream-json", "app-server", "ACP", "零模型转售"],
    },
    work: {
        eyebrow: "编排与项目",
        heading: '一位 <span class="at">@Chief</span>。并行 Git worktree。告别标签页混乱。',
        body: "把目标交给 <code>@Chief</code>，看它将任务拆分给 Claude Code、Codex 和 Antigravity 节点——每个都在隔离的 Git worktree 中运行，拥有独立的端口和分支。在实时边栏树里掌握所有智能体状态，随时进入对话、切到原生终端 TUI，或在额度快见底时无缝交接。",
        tabsLabel: "工作区视图",
        tabs: [
            {
                label: "<code>@Chief</code> 与 Worktrees",
                caption: "<code>@Chief</code> 将任务分发给隔离 Git worktree 中的 Claude、Codex 和 Gemini 节点，并在 CI 通过后合入分支。",
            },
            {
                label: "Chat UI ↔ 原生终端",
                caption: "一键在 Sikemux 结构化聊天界面与 Claude Code / Codex 原生 TUI 之间切换，草稿与完整上下文丝毫不丢。",
            },
            {
                label: "跨智能体交接",
                caption: "中途触发限额，或想换另一个模型审阅？将进行中的对话从 Claude 交接给 Gemini、Codex 或 OpenCode，上下文完整保留。",
            },
        ],
        pills: [
            "<code>@agent</code> · <code>#issue</code> · <code>!PR</code> · <code>+file</code> 提及",
            "内置代码编辑器与 Git 差异审阅",
            "450+ 主题",
        ],
    },
    browser: {
        eyebrow: "内置浏览器与零信任密钥",
        heading: "每个对话旁都有真浏览器。智能体永远看不到你的密钥。",
        body: "每个智能体旁边都有独立的原生 WebKit 浏览器标签页，支持工作、个人、QA 等独立登录配置。智能体并行操作页面、查看控制台与网络日志，你一点击就会立刻退让。搭配本地 AES-256-GCM <strong>Vault</strong>，通过你的审批闸门盲填登录信息、2FA 验证码、API 密钥、银行卡及 1Password <code>op://</code> 引用，模型上下文绝不接触明文。",
        tabsLabel: "浏览器与保险库",
        nightly: "Nightly",
        tabs: [
            {
                label: "内置浏览器与多配置",
                caption: "运行在 Gemini 4 Neon 上的 <code>@Wren</code>，工具调用与代码差异在左，它在独立 WebKit 标签页驱动的测试购物车在右。",
            },
            {
                label: "加密保险库（盲填）",
                nightly: true,
                caption: "本地 AES-256-GCM 保险库：凭据、支付卡与 1Password <code>op://</code> 引用经由审批闸门安全注入页面。",
            },
        ],
        points: [
            {
                title: "已登录的多套配置",
                body: "在工作、个人与 QA 间保持登录态，不必每次运行重新登录。",
            },
            {
                title: "实时人工接管",
                body: "在智能体的标签页里点击或输入，它会立刻暂停并交出控制权。",
            },
            {
                title: "零暴露盲填",
                nightly: true,
                body: "本地 AES-256-GCM 加密 + 1Password <code>op://</code> 支持；内容直接注入页面，永不进入模型上下文。",
            },
        ],
    },
    pocket: {
        eyebrow: "桌面、刘海与掌心",
        heading: "在刘海审批。用手机交付。连接每台主机。",
        body: "MacBook 刘海上的实时灵动岛会跟踪活跃智能体，并在任意应用之上弹出权限询问——不用切窗口就能批准命令或回答问题。离开书桌后，原生 iPhone 和 Android 应用通过端到端加密让你随时掌控 Mac、Linux 服务器与 SSH 主机。随时退出应用：后台核心会让所有终端和智能体继续运行。",
        shots: [
            {
                title: "MacBook 刘海岛",
                alt: "@Otter 在 MacBook 刘海岛里请求权限",
            },
            {
                title: "原生手机与多主机",
                alt: "iPhone 应用列出 MacBook Pro 的待办询问与已连接主机列表",
            },
        ],
        avail: [
            { title: "MacBook 刘海岛", body: "内置于 macOS 应用" },
            { title: "iPhone 应用", body: "已上架 App Store（iOS 17+）" },
            { title: "Android 应用", body: "原生 Kotlin + Compose（Google Play 测试中）" },
            { title: "无界面主机", body: "一行 <code>--host</code> 命令在任意 Linux / SSH 服务器安装核心" },
        ],
    },
    speed: {
        eyebrow: "RUST · GPUI 原生打造",
        heading: "约 30 MB 原生 Rust。其余产品大多是套壳 Electron 浏览器。",
        body: "基于 GPUI 直接在 GPU 上绘制，并复用系统自带的 WebKit——绝不捆绑 Chromium。即便二十个智能体同时流式输出，输入、滚动和 Git 差异依然瞬时响应。",
        benchLabel: "Apple Silicon 安装包体积对比",
        benchNote: "Apple Silicon 官方安装包体积，核对于 2026 年 11 月 13 日",
        metrics: [
            { value: "~30 MB", label: "完整桌面应用" },
            { value: "10×", label: "比 Cursor 更轻" },
            { value: "$0", label: "永久免费 & MIT" },
        ],
        tabsLabel: "全栈工作台",
        tabs: [
            {
                label: "多账号与实时额度",
                caption: "实时监控个人、工作和团队账号（Claude、Codex、Antigravity）的 5 小时与每周额度条，在触顶前顺畅切换。",
            },
            {
                label: "连接器与生产审批闸门",
                caption: "内置 GitHub、GitLab、Bitbucket、Linear、Jira、Slack、AWS、Cloudflare、Vercel、SigNoz、Rundeck 与数据库工具——复用你的登录态，每次生产写入前都会弹窗审批。",
            },
            {
                label: "交互式产物与 Computer Use",
                caption: '智能体会在可固定、可分享的标签页里直接绘制延迟仪表盘、架构图与交互原型。在 <em class="nightly-inline">Nightly 构建</em> 中，按需拉取的轻量 Rust 助手（<code>desktop_drive</code>，DMG 零增重）带来跨 macOS、Linux 与 Windows 的无障碍优先 Computer Use 与默认拦截审批。',
            },
        ],
    },
    get: {
        eyebrow: "获取 SIKEMUX",
        heading: "十秒安装。无需账号。",
        body: "在你自己的主机上免费且 MIT 开源。只有在需要配对手机或连接远程主机时才需登录。",
        terminalTitle: "install",
        comments: {
            brew: "# macOS (Homebrew)",
            curl: "# macOS 或 Linux",
            scoop: "# Windows (Scoop)",
            host: "# 无界面 Linux / SSH 主机（仅核心）",
        },
        needs: {
            macOS: "Apple Silicon · macOS 11+",
            linux: "x86_64 & arm64 · Ubuntu 24.04 / Debian 13+",
            windows: "x64 & arm64 · Windows 10 22H2+",
            iPhone: "iOS 17+",
            android: "测试版",
        },
        appStore: "App Store",
        joinTest: "加入 Google Play 测试",
        whatsNew: "更新内容",
        everyRelease: "所有版本",
    },
    faq: {
        heading: "坦诚问答",
        entries: [
            {
                question: "一句话说，Sikemux 是什么？",
                answer: "一款免费、MIT 开源的原生 Rust 桌面工作区：用你自己的订阅并排运行 Claude Code、Codex、Antigravity 等 AI 编程智能体，内置浏览器、MacBook 刘海岛和原生手机应用。",
            },
            {
                question: "支持哪些编程智能体？",
                answer: '<a href="/agents/claude-code">Claude Code</a>、<a href="/agents/codex">Codex</a>、<a href="/agents/antigravity">Antigravity</a>、<a href="/agents/opencode">OpenCode</a>、<a href="/agents/grok">Grok</a>、<a href="/agents/hermes">Hermes</a>、<a href="/agents/pi">Pi</a>、<a href="/agents/omp">OMP</a> 与 <a href="/agents/muse">Muse</a>，外加任意自定义 ACP 智能体。照常安装并登录，Sikemux 就会自动发现并用你的订阅原生运行。',
            },
            {
                question: "Sikemux 会把代码发给自己的 AI 或中转我的密钥吗？",
                answer: "不会。Sikemux 自己没有 AI，也绝不转售 token。你的代码直接从你的主机发往你选的智能体服务商，走你自己的订阅或 API 密钥。",
            },
            {
                question: "免费吗？Sikemux 靠什么持续运转？",
                answer: "免费。Sikemux 免费且 MIT 开源，在自己的主机上使用无需账号。目前没有任何收费项目。将来推出付费方案时，也只会覆盖我们需要花钱运行的服务——托管智能体主机（<strong>Shed</strong>）与 <strong>Team</strong> 团队组织功能。你在自己主机上运行的一切永久免费且 MIT 开源。",
                open: true,
            },
            {
                question: "能用国内的编程套餐吗？",
                answer: "能。在设置的「编程套餐」页填入密钥，智能体就能用上智谱 GLM Coding Plan、Kimi Code、MiniMax M Plan、阿里云百炼、火山方舟等国内套餐，以及按量计费的 DeepSeek、Moonshot API。详见文档 <a href='https://docs.sikemux.com/zh/model-plans'>在 Sikemux 里用国内编程套餐</a>。",
            },
            {
                question: "支持哪些平台？Nightly 与 Stable 有什么区别？",
                answer: "支持 Apple Silicon Mac（macOS 11+）、Windows 10 22H2+（x64 / arm64）、Linux（x86_64 / arm64 的 <code>.deb</code>、Arch、AppImage；任意服务器可用 <code>--host</code> 仅装核心）、iPhone（App Store 已上线）与 Android（Google Play 测试中）。Stable 交付所有已验证功能；Nightly 抢先体验本地 AES-256-GCM <strong>Vault</strong>（盲填 + 1Password <code>op://</code>）与按需原生 <strong>Computer Use（<code>desktop_drive</code>）</strong>。",
            },
        ],
    },
    close: {
        heading: "带上你的智能体。留着你的订阅。",
        sub: "一个约 30 MB 的原生 Rust 工作区，覆盖 macOS、Windows、Linux 与你的手机。",
        docs: "阅读文档",
        star: "在 GitHub 点 Star",
    },
    footer: {
        tagline: "为你的所有项目与 AI 编程智能体打造的极速工作区。",
        productOf: "Sikemux 是 Nodelike 的产品",
        product: "产品",
        help: "资源",
        company: "法律与公司",
        phone: "手机应用",
        brand: "品牌",
        privacy: "隐私",
        terms: "条款",
        refunds: "退款",
        contact: "联系我们",
        free: "免费 · MIT 开源",
    },
};
