import type { Copy } from "./en";

export const ja: Copy = {
    root: "/ja",
    lang: "ja",
    langName: "日本語",
    home: {
        title: "Sikemux · すべてのプロジェクトと AI コーディングエージェントのための高速ワークスペース",
        description:
            "Claude Code、Codex、Antigravity などを手持ちのサブスクリプションで並べて実行。内蔵ブラウザ、MacBook ノッチアイランド、ネイティブスマホアプリ付き。",
        featureList: [
            "Claude Code、Codex、Antigravity、OpenCode、Grok、Hermes、Pi、OMP、Muse および任意の ACP エージェントを手持ちのプランで実行",
            "@Chief による並列 Git worktree オーケストレーション、Chat UI と生 TUI のワンクリック切替、エージェント間ハンドオフ",
            "すべてのチャットの隣にサインイン済みプロファイルと即時ヒューマンテイクオーバーを備えた WebKit ブラウザ",
            "ゼロ露出ブラインド入力と 1Password op:// 参照を備えたローカル AES-256-GCM Vault（Nightly ビルド）",
            "MacBook ノッチアイランド、ネイティブ iPhone / Android アプリ、E2E 暗号化マルチホスト接続",
            "約 30 MB のネイティブ Rust GPU 描画ワークスペース、複数アカウントのリアルタイム枠監視、13 種のネイティブコネクタ",
            "インタラクティブ HTML アーティファクトとオンデマンドのアクセシビリティ優先 Computer Use（Nightly ビルド）",
        ],
        shareAlt:
            "Sikemux：すべてのプロジェクトと AI コーディングエージェントのための高速ワークスペース。@Wren がライブ WebKit ブラウザの隣でカート集計を修正し、右レールで @Chief が並列ワーカーを束ねている画面。",
        operatingSystem: "macOS 11 以降、Linux、Windows 10 以降",
    },
    nav: {
        home: "Sikemux ホーム",
        main: "メイン",
        features: "機能",
        agents: "エージェント",
        mods: "Mod",
        docs: "ドキュメント",
        compare: "比較",
        changelog: "更新履歴",
        theme: "ライトとダークを切り替え",
        download: "ダウンロード",
        menu: "メニュー",
        languages: "言語",
    },
    download: {
        mac: "Mac 版をダウンロード",
        windows: "Windows 版をダウンロード",
        linux: "Linux 版をダウンロード",
        iphone: "App Store からダウンロード",
        android: "Android アプリを入手",
    },
    hero: {
        pillMeta: "MIT オープンソース · ネイティブ Rust",
        h1Lead: "すべてのプロジェクトと ",
        h1Highlight: "AI コーディングエージェントをひとつの高速ワークスペースに。",
        sub: "Claude Code、Codex、Antigravity などを手持ちのサブスクリプションで並べて実行。内蔵ブラウザ、MacBook ノッチアイランド、ネイティブスマホアプリ付き。",
        star: "GitHub で Star",
        copyLabel: "インストールコマンドをコピー",
        trust: ["約 30 MB ネイティブ Rust", "手持ちのサブスクで利用", "無料・MIT オープンソース", "macOS · Windows · Linux"],
        alt: "Sikemux の画面：Gemini 4 Neon 上の Antigravity エージェント @Wren がツール呼び出しと diff を開きながら隣のライブブラウザでカート計算を修正し、右レールに @Chief と並列ワーカーが並ぶ様子",
    },
    agents: {
        eyebrow: "独自 AI は持たない · あなたの AI を動かす",
        heading: "すでに契約しているエージェントをすべて。",
        body: "いつもの手順でエージェント CLI を入れてサインインするだけ。Sikemux が自動検出し、既存のサブスクリプションのままネイティブプロトコルで起動します。OpenCode の無料モデルや任意のカスタム ACP エージェントにも対応。上乗せなし、追加シート課金なし。",
        any: "+ 任意の ACP エージェント",
        caption: ["ネイティブドライバ", "stream-json", "app-server", "ACP", "モデル再販なし"],
    },
    work: {
        eyebrow: "オーケストレーション & プロジェクト",
        heading: 'ひとりの <span class="at">@Chief</span>。並列 Git worktree。タブ地獄ゼロ。',
        body: "<code>@Chief</code> にゴールを渡せば、Claude Code、Codex、Antigravity のワーカーへ作業を分割し、それぞれ独立した Git worktree・ポート・ブランチで動かします。ライブのサイドツリーで全員の状態を追い、任意のチャットへ飛び、生のターミナル TUI へ切り替え、枠が減ってきたら別モデルへ引き継げます。",
        tabsLabel: "ワークスペースビュー",
        tabs: [
            {
                label: "<code>@Chief</code> &amp; Worktrees",
                caption: "<code>@Chief</code> が分離された Git worktree 上の Claude、Codex、Gemini ワーカーへタスクを振り分け、CI 通過後に各ブランチを取り込みます。",
            },
            {
                label: "Chat UI ↔ 生ターミナル",
                caption: "Claude Code や Codex のセッションを、構造化 Chat UI と生のネイティブ TUI の間でワンクリック切替。入力中の下書きも履歴もそのまま残ります。",
            },
            {
                label: "クロスエージェント引き継ぎ",
                caption: "修正の途中で上限に当たった、あるいは別モデルにレビューさせたい？文脈を丸ごと保ったまま Claude から Gemini、Codex、OpenCode へ引き継げます。",
            },
        ],
        pills: [
            "<code>@agent</code> · <code>#issue</code> · <code>!PR</code> · <code>+file</code> メンション",
            "内蔵コードエディタ &amp; Git 差分",
            "450+ テーマ",
        ],
    },
    browser: {
        eyebrow: "内蔵ブラウザ & ゼロトラストシークレット",
        heading: "すべてのチャットの隣に本物のブラウザ。エージェントには見えない秘密情報。",
        body: "すべてのエージェントがスレッドのすぐ横にネイティブ WebKit タブを持ち、仕事・個人・QA ごとにサインイン済みプロファイルを分けられます。並列操作やコンソール・ネットワーク検査を行い、あなたがクリックした瞬間に制御を譲ります。ローカル AES-256-GCM <strong>Vault</strong> と組み合わせれば、ログイン情報・2FA・API キー・カード・1Password <code>op://</code> 参照を承認ゲート経由でブラインド入力し、モデルには生の値を一切見せません。",
        tabsLabel: "ブラウザと Vault",
        nightly: "Nightly",
        tabs: [
            {
                label: "内蔵ブラウザ &amp; プロファイル",
                caption: "Gemini 4 Neon 上の <code>@Wren</code> がツール実行と diff を開いたまま、隣の専用 WebKit タブでステージングのカートを検証。",
            },
            {
                label: "暗号化 Vault（ブラインド入力）",
                nightly: true,
                caption: "ローカル AES-256-GCM Vault：シークレット、決済カード、1Password <code>op://</code> 参照を承認ゲート経由で安全に入力。",
            },
        ],
        points: [
            {
                title: "サインイン済みプロファイル",
                body: "仕事・個人・QA でログイン状態を維持し、毎回の再認証をなくします。",
            },
            {
                title: "即時ヒューマンテイクオーバー",
                body: "エージェントのタブでクリックや入力をすると、即座に一時停止して操作を譲ります。",
            },
            {
                title: "ゼロ露出ブラインド入力",
                nightly: true,
                body: "ローカル AES-256-GCM 暗号化 + 1Password <code>op://</code> 対応。値はページへ直接注入され、モデル文脈には一切出ません。",
            },
        ],
    },
    pocket: {
        eyebrow: "デスク・ノッチ・ポケット",
        heading: "ノッチで承認。スマホから出荷。すべてのホストを連携。",
        body: "MacBook のノッチ上に出るライブアイランドが稼働中のエージェントを追い、どのアプリの上からでも許可リクエストを届けます。ウィンドウを切り替えずに承認や返答が可能です。席を離れても、ネイティブ iPhone / Android アプリから E2E 暗号化で Mac や Linux サーバー、SSH ホストにつながります。アプリを閉じてもバックグラウンドコアがターミナルとエージェントを動かし続けます。",
        shots: [
            {
                title: "MacBook ノッチアイランド",
                alt: "MacBook のノッチアイランド内で許可を求める @Otter",
            },
            {
                title: "ネイティブスマホ & マルチホスト",
                alt: "連携ホスト一覧と MacBook Pro からの保留中リクエストを表示する iPhone アプリ",
            },
        ],
        avail: [
            { title: "MacBook ノッチアイランド", body: "macOS アプリに標準内蔵" },
            { title: "iPhone アプリ", body: "App Store で公開中（iOS 17+）" },
            { title: "Android アプリ", body: "ネイティブ Kotlin + Compose（Google Play ベータ）" },
            { title: "ヘッドレスホスト", body: "任意の Linux / SSH サーバーへ <code>--host</code> 1 行でコアを導入" },
        ],
    },
    speed: {
        eyebrow: "RUST · GPUI ネイティブ設計",
        heading: "約 30 MB のネイティブ Rust。他はだいたい箱入り Electron ブラウザ。",
        body: "GPUI で GPU に直接描画し、OS 標準の WebKit を使うため Chromium を同梱しません。20 のエージェントが同時にストリームしても、入力・スクロール・Git diff は瞬時です。",
        benchLabel: "Apple Silicon インストーラー容量比較",
        benchNote: "Apple Silicon 公式インストーラー容量、2026 年 11 月 13 日確認",
        metrics: [
            { value: "~30 MB", label: "フルデスクトップアプリ" },
            { value: "10×", label: "Cursor より軽量" },
            { value: "$0", label: "ずっと無料 & MIT" },
        ],
        tabsLabel: "ワークベンチ",
        tabs: [
            {
                label: "複数アカウント & ライブ上限",
                caption: "個人・仕事・チームの各アカウント（Claude、Codex、Antigravity）の 5 時間枠と週間枠をリアルタイム監視し、壁に当たる前に作業を切り替えられます。",
            },
            {
                label: "コネクタ & 本番承認ゲート",
                caption: "GitHub、GitLab、Bitbucket、Linear、Jira、Slack、AWS、Cloudflare、Vercel、SigNoz、Rundeck、データベースを自分のサインインのまま操作。本番書き込み前には明示的な承認ゲートが働きます。",
            },
            {
                label: "インタラクティブ成果物 & Computer Use",
                caption: 'エージェントがライブ HTML のレイテンシ計測画面や構成図、UI モックをタブ内に描画してピン留め・共有できます。<em class="nightly-inline">Nightly ビルド</em>ではオンデマンドの軽量 Rust ヘルパー（<code>desktop_drive</code>、DMG 容量増ゼロ）で macOS / Linux / Windows 横断のアクセシビリティ優先 Computer Use を提供します。',
            },
        ],
    },
    get: {
        eyebrow: "SIKEMUX を入手",
        heading: "10 秒でインストール。アカウント不要。",
        body: "自分のホストでは無料・MIT ライセンス。サインインが必要なのはスマホとペアリングするかリモートホストをつなぐときだけです。",
        terminalTitle: "install",
        comments: {
            brew: "# macOS (Homebrew)",
            curl: "# macOS または Linux",
            scoop: "# Windows (Scoop)",
            host: "# ヘッドレス Linux / SSH ホスト（コアのみ）",
        },
        needs: {
            macOS: "Apple Silicon · macOS 11+",
            linux: "x86_64 & arm64 · Ubuntu 24.04 / Debian 13+",
            windows: "x64 & arm64 · Windows 10 22H2+",
            iPhone: "iOS 17+",
            android: "ベータ",
        },
        appStore: "App Store",
        joinTest: "Google Play テストに参加",
        whatsNew: "新機能",
        everyRelease: "すべてのリリース",
    },
    faq: {
        heading: "よくある質問",
        entries: [
            {
                question: "Sikemux をひとことで言うと？",
                answer: "Claude Code、Codex、Antigravity などの AI コーディングエージェントを手持ちのサブスクリプションで並べて動かせる、無料・MIT ライセンスのネイティブ Rust デスクトップワークスペースです。内蔵ブラウザ、MacBook ノッチアイランド、ネイティブスマホアプリを備えています。",
            },
            {
                question: "どのコーディングエージェントに対応していますか？",
                answer: '<a href="/agents/claude-code">Claude Code</a>、<a href="/agents/codex">Codex</a>、<a href="/agents/antigravity">Antigravity</a>、<a href="/agents/opencode">OpenCode</a>、<a href="/agents/grok">Grok</a>、<a href="/agents/hermes">Hermes</a>、<a href="/agents/pi">Pi</a>、<a href="/agents/omp">OMP</a>、<a href="/agents/muse">Muse</a>、さらに任意のカスタム ACP エージェントに対応しています。いつもどおり入れてサインインすれば、Sikemux が見つけて手持ちのプランでネイティブ実行します。',
            },
            {
                question: "Sikemux はコードを独自 AI に送ったりキーを中継したりしますか？",
                answer: "いいえ。Sikemux は独自の AI を持たず、トークンの再販も行いません。コードはあなたのホストから選んだエージェント提供元へ、あなた自身のサブスクリプションや API キーで直接送られます。",
            },
            {
                question: "無料ですか？どうやって継続するのですか？",
                answer: "はい。Sikemux は無料・MIT ライセンスで、自分のホストで使う分にはアカウントも不要です。現在販売しているプランはありません。将来有料プランを出す際も、運用コストがかかる機能——ホスト型エージェント環境（<strong>Shed</strong>）と <strong>Team</strong> 組織機能——のみが対象です。自分のホストで動かす機能は永久に無料・MIT のままです。",
                open: true,
            },
            {
                question: "対応プラットフォームは？",
                answer: "Apple Silicon Mac（macOS 11+）、Windows 10 22H2+（x64 / arm64）、Linux（x86_64 / arm64 の <code>.deb</code>、Arch、AppImage。任意のサーバーに <code>--host</code> でコアのみ導入可能）、iPhone（App Store 公開中）、Android（Google Play ベータテスト中）です。",
            },
            {
                question: "Nightly ビルドと Stable の違いは？",
                answer: "Stable は検証済みの全ワークスペース機能を配信します。Nightly に切り替えると、AES-256-GCM <strong>Vault</strong>（ブラインド入力 + 1Password <code>op://</code>）およびオンデマンドのネイティブ <strong>Computer Use（<code>desktop_drive</code>）</strong> を先行利用できます。",
            },
        ],
    },
    close: {
        heading: "エージェントはそのまま。プランもそのまま。",
        sub: "macOS、Windows、Linux、そしてスマホをつなぐ約 30 MB のネイティブ Rust ワークスペース。",
        docs: "ドキュメントを読む",
        star: "GitHub で Star",
    },
    footer: {
        tagline: "すべてのプロジェクトと AI コーディングエージェントのための高速ワークスペース。",
        productOf: "Sikemux は Nodelike の製品です",
        product: "製品",
        help: "リソース",
        company: "法務・運営",
        phone: "スマホアプリ",
        brand: "ブランド",
        privacy: "プライバシー",
        terms: "利用規約",
        refunds: "返金",
        contact: "お問い合わせ",
        free: "無料 · MIT",
    },
};
