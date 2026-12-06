import type { KnowledgeArticle } from './types';

export const catClientsArticlesA: KnowledgeArticle[] = [
  // =========================================================================
  // KB-C01: Clash Verge Rev 安装教程
  // =========================================================================
  {
    slug: 'clash-verge-rev-install',
    categorySlug: 'clients',
    url: '/knowledge/clients/clash-verge-rev-install/',
    code: 'KB-C01',
    categoryName: '第三方客户端教程',
    title: 'Clash Verge Rev安装教程：Windows、macOS 与 Linux 部署指南',
    seoTitle: 'Clash Verge Rev安装教程：Windows/macOS/Linux下载、服务模式与首启排错 | 机场SSR',
    metaDescription:
      '系统讲解 Clash Verge Rev 在 Windows、macOS（Apple Silicon/Intel）与 Linux 平台的正确下载渠道、架构识别、系统服务授权、公证拦截解除与首次启动自检流程。',
    subtitle:
      '基于 Tauri 2 与 Mihomo 内核构建的跨平台桌面客户端部署手册，覆盖三大系统安装包选型、权限模型与常见启动阻碍。',
    primaryKeyword: 'Clash Verge Rev安装教程',
    secondaryKeywords: [
      'Clash Verge Rev下载',
      'Clash Verge Rev Windows安装',
      'Clash Verge Rev macOS损坏',
      'Clash Verge Rev Linux部署',
      'Clash Verge Rev服务模式',
    ],
    searchIntent: '用户希望安全获取并正确安装 Clash Verge Rev 桌面端，同时规避仿冒安装包、系统拦截与权限不足导致的启动失败。',
    updatedAt: '2026-04-18',
    readTime: '14 分钟',
    author: '机场SSR技术编辑部',
    popular: true,
    layoutKind: 'client',
    entities: [
      { label: '软件框架', value: 'Tauri 2 (Rust + WebView)' },
      { label: '默认内核', value: 'Mihomo (原 Clash.Meta)' },
      { label: '支持平台', value: 'Windows 10/11、macOS 12+、主流 Linux' },
      { label: '默认混合端口', value: '7897 (HTTP + SOCKS5)' },
    ],
    sections: [
      {
        id: 'architecture-and-prerequisites',
        title: '安装前的渠道核验与系统架构识别',
        body: [
          '在原版 Clash for Windows 归档停更后，Clash Verge Rev 成为桌面端延续最活跃的开源图形化客户端。它采用 Rust 编写的 Tauri 框架封装前端界面，底层通过边车进程（Sidecar）拉起 Mihomo 内核处理实际的网络转发。相比基于 Electron 的老一代客户端，它不再内置整套 Chromium 运行时，安装包体积更小，常驻后台时的内存开销也明显降低。',
          '真正决定安装是否顺利的第一步，往往不是双击安装程序，而是确认下载来源与处理器架构。搜索引擎中长期混杂着大量打着“中文官网”“高速下载站”旗号的仿冒页面，这些站点提供的安装包可能被植入恶意广告、远控木马，或者篡改了默认订阅入口。务必只从项目官方 GitHub Releases 页面或经社区公认的镜像仓库获取发行版，并在下载后核对校验值。',
        ],
        subsections: [
          {
            id: 'windows-arch-webview2',
            title: 'Windows 架构与 WebView2 运行时要求',
            body: [
              '绝大多数消费级台式机与笔记本使用 64 位 x86 处理器，对应文件名中带有 x64 标识的安装包（如 Clash.Verge_x.x.x_x64-setup.exe）；搭载高通骁龙芯片的 Windows 笔记本则需选择 arm64 版本。切勿在 64 位系统上误用旧架构包，否则内核边车进程会因指令集不匹配而闪退。',
              '由于 Tauri 界面依赖系统自带的 Microsoft Edge WebView2 组件，Windows 11 默认已预装，但精简版 Windows 10 或企业 LTSC 系统可能缺失该运行库。若安装完成后双击图标白屏或直接报错，只需单独补装微软官方的 Evergreen WebView2 Runtime 即可恢复渲染。',
            ],
          },
          {
            id: 'macos-chip-selection',
            title: 'macOS 芯片区分与系统版本门槛',
            body: [
              'Mac 设备必须严格区分 Apple Silicon（M1/M2/M3/M4 系列）与早期 Intel 处理器。点击屏幕左上角苹果图标进入“关于本机”，查看“芯片”或“处理器”字段：Apple 系列下载 aarch64.dmg，Intel 机型下载 x64.dmg。虽然在 M 系列芯片上强行运行 x64 版本也能借助 Rosetta 2 转译启动，但内核转发性能与功耗控制都会打折扣，且容易在安装系统辅助工具时触发架构不兼容提示。',
            ],
          },
          {
            id: 'linux-distro-deps',
            title: 'Linux 发行版包格式与图形依赖',
            body: [
              'Linux 平台通常同时提供 .deb、.rpm 与 .AppImage 三种分发形态。Debian、Ubuntu、Linux Mint 等系统优先使用 .deb 包，能自动补全桌面快捷方式与系统托盘图标；Fedora、openSUSE 用户选择 .rpm；Arch Linux 用户则可直接通过 AUR 仓库维护更新。无论采用哪种格式，桌面环境都需具备 libwebkit2gtk 与 libayatana-appindicator 相关依赖，以确保窗口渲染与右上角托盘菜单正常工作。',
            ],
          },
        ],
      },
      {
        id: 'windows-deployment',
        title: 'Windows 平台完整部署与服务模式授权',
        body: [
          '在 Windows 上，Clash Verge Rev 提供安装版（setup.exe）与便携版（portable.zip）两种形态。如果你计划日常使用 TUN 虚拟网卡模式接管终端命令、游戏客户端或全局流量，强烈建议选择标准安装版并配合系统服务模式运行；便携版更适合放在 U 盘中临时应急，且在启用 TUN 时每次都可能需要手动提权。',
          '安装过程中有一个高频踩坑点：部分第三方安全软件或 Windows Defender 会将刚释放的 mihomo.exe 内核或服务注册脚本误判为风险组件并静默隔离。一旦内核被删，界面虽能打开，却会反复弹出“无法连接核心”或“端口初始化失败”。建议在安装完成后将安装目录加入杀软白名单，避免后续自动更新时再次误杀。',
        ],
        steps: [
          {
            num: '01',
            title: '核对安装包 SHA256 哈希值',
            detail:
              '从 GitHub Releases 下载对应的 x64-setup.exe 后，在 PowerShell 中计算本地文件哈希，并与发布页提供的校验文本逐字比对，确认文件未经篡改且下载完整。',
          },
          {
            num: '02',
            title: '以标准路径执行安装向导',
            detail:
              '双击安装程序，尽量避免将软件安装到包含中文字符或特殊符号的路径下。推荐保持默认路径或独立建立全英文目录（例如 D:\\Tools\\ClashVerge），降低后续脚本覆写与路径转义出错概率。',
          },
          {
            num: '03',
            title: '首次启动并处理防火墙放行',
            detail:
              '首次打开软件时，Windows Defender 防火墙会弹出网络访问确认框。若你后续打算开启“允许局域网连接”供手机或主机共享代理，请勾选“专用网络”并点击允许访问。',
          },
          {
            num: '04',
            title: '安装并启用系统服务模式（Service Mode）',
            detail:
              '进入左侧“设置”面板，找到“服务模式”一项，点击右侧盾牌或安装按钮。在弹出的 UAC 管理员确认框中点击“是”，系统会自动注册名为 Clash Verge Service 的后台服务。图标变为绿色对勾后，无需每次以管理员身份右键启动也能稳定开启 TUN 模式。',
          },
          {
            num: '05',
            title: '验证核心状态与本地监听端口',
            detail:
              '在设置页核对“混合端口”（默认为 7897）处于可用状态。若此前电脑曾安装过其他代理软件占用相同端口，可直接点击端口号修改为 7899 等空闲端口，保存后核心会自动重载。',
          },
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows PowerShell 校验安装包哈希并核查服务与端口状态',
          code: `# 1. 校验下载的安装包 SHA256（替换为实际文件名）
Get-FileHash -Path "$HOME\\Downloads\\Clash.Verge_2.2.3_x64-setup.exe" -Algorithm SHA256

# 2. 检查 Clash Verge 系统服务是否已注册并运行
Get-Service | Where-Object { $_.Name -like "*verge*" -or $_.DisplayName -like "*Clash*" }

# 3. 验证默认混合端口 7897 是否正常监听
Get-NetTCPConnection -LocalPort 7897 -State Listen -ErrorAction SilentlyContinue`,
        },
        callout: {
          type: 'warning',
          title: '不要把旧版 Clash for Windows 与新版同时开启系统代理',
          text: '如果电脑上残留旧版 Clash for Windows 或其他代理客户端，务必先关闭它们的“开机自启”与“系统代理”开关，再完全退出进程。多个客户端同时抢占 Windows 注册表中的 ProxyServer 键值，会导致浏览器间歇性断网或流量陷入本地回环。',
        },
      },
      {
        id: 'macos-deployment',
        title: 'macOS 安装流程、公证拦截解除与辅助授权',
        body: [
          'macOS 对未经过苹果开发者付费公证的开源应用执行严格的 Gatekeeper 检查。许多新手将 Clash Verge.app 拖入“应用程序”文件夹后，双击却看到“已损坏，无法打开，你应该将它移到废纸篓”的提示。这并非安装包真的损毁，而是浏览器下载时自动为文件附加了 com.apple.quarantine 隔离属性。',
          '除了常规的 DMG 拖拽安装，熟悉命令行的用户也可以借助 Homebrew Cask 一键部署并统一管理后续版本升级。无论采用哪种方式，只要正确移除隔离属性并完成系统密码授权，客户端即可在顶部菜单栏稳定常驻。',
        ],
        steps: [
          {
            num: '01',
            title: '挂载 DMG 并拖入 Applications 目录',
            detail:
              '双击下载好的 aarch64.dmg（Apple Silicon）或 x64.dmg（Intel），将应用图标完整拖拽至右侧 Applications 文件夹。切勿直接在挂载的只读磁盘映像内运行应用，否则配置写入与权限注册都会受限。',
          },
          {
            num: '02',
            title: '使用终端移除 Gatekeeper 隔离标记',
            detail:
              '若首次打开提示“已损坏”或“无法验证开发者”，打开 macOS“终端”应用，执行 xattr 清理命令移除隔离扩展属性，然后重新从启动台或应用程序目录打开。',
          },
          {
            num: '03',
            title: '授权网络代理与系统服务组件',
            detail:
              '进入软件“设置”页面，启用系统代理时系统会请求输入开机密码以修改当前网卡的 HTTP/SOCKS 代理设置；若需要使用 TUN 虚拟网卡接管终端与全系统流量，点击安装服务模式并输入管理员密码完成授权。',
          },
          {
            num: '04',
            title: '配置登录项与顶部菜单栏常驻',
            detail:
              '在软件设置中按需开启“开机自启”与“静默启动”，这样每次重启 Mac 后客户端会自动隐藏到顶部状态栏，不会弹出主窗口打断当前工作流。',
          },
        ],
        codeBlock: {
          lang: 'bash',
          title: 'macOS 解除隔离限制及 Homebrew 安装命令',
          code: `# 方法 A：手动下载 DMG 拖入应用程序后，解除“已损坏”隔离拦截
sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app"

# 方法 B：使用 Homebrew Cask 安装（适合习惯命令行管理的开发者）
brew install --cask clash-verge-rev

# 核对应用对应的处理器架构（arm64 或 x86_64）
lipo -archs "/Applications/Clash Verge.app/Contents/MacOS/clash-verge"`,
        },
        callout: {
          type: 'tip',
          title: 'macOS 多网络接口用户的代理提示',
          text: '如果你同时使用 Wi-Fi、雷电扩展坞有线网口或 USB 网卡，系统代理开关只会对当前活跃的物理网络服务生效。插拔网线后若发现浏览器突然直连，可在状态栏点击一次重开系统代理，或直接改用 TUN 模式实现跨网卡无缝接管。',
        },
      },
      {
        id: 'linux-deployment',
        title: 'Linux 桌面端部署、权限配置与渲染适配',
        body: [
          'Linux 用户群体覆盖开发工作站、日常轻薄本以及多屏平铺窗口管理器（如 Hyprland、i3）。在该平台上安装 Clash Verge Rev 不仅要完成包管理器安装，还常涉及两个特有的系统层问题：一是普通用户权限下如何赋予 Mihomo 内核创建 TUN 虚拟网卡的能力，二是 NVIDIA 专有驱动配合 Wayland 会话时可能出现的 WebKitGTK 界面黑屏。',
        ],
        subsections: [
          {
            id: 'linux-deb-rpm-install',
            title: 'Debian/Ubuntu 与 Fedora 包管理安装',
            body: [
              '在 Ubuntu 22.04/24.04 或 Debian 12 上，建议直接使用 apt install 挂载本地 .deb 文件，而非裸跑 dpkg -i，因为 apt 会顺带自动解析并拉取缺失的共享库依赖。安装完成后，系统应用启动器中会出现图标，同时 /usr/bin/clash-verge 也会被加入全局可执行路径。',
            ],
          },
          {
            id: 'linux-appimage-and-tun',
            title: 'AppImage 便携运行与 TUN 网卡赋权',
            body: [
              '若发行版不方便安装本地包，可给 .AppImage 文件赋予可执行权限后直接运行。启用 TUN 模式时，除了在客户端内点击安装 systemd 服务外，也可以检查内核二进制是否具备 cap_net_admin 与 cap_net_bind_service 能力位，从而避免以 root 身份直接运行整个图形界面带来安全隐患。',
            ],
          },
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Linux 安装 .deb、排查 Wayland 渲染及检查服务状态',
          code: `# Debian / Ubuntu 安装本地 deb 包并自动补全依赖
sudo apt update
sudo apt install ./Clash.Verge_2.2.3_amd64.deb

# 若在 Wayland + NVIDIA 环境下出现主界面黑屏/白屏，可附带环境变量启动
WEBKIT_DISABLE_DMABUF_RENDERER=1 clash-verge

# 查看 systemd 注册的 Verge 服务状态
systemctl status clash-verge-service.service --no-pager`,
        },
        callout: {
          type: 'note',
          title: '桌面环境托盘图标不显示的处理思路',
          text: '在原生 GNOME 桌面（如标准版 Ubuntu）中，系统默认隐藏传统应用托盘图标。建议安装 GNOME 扩展 AppIndicator and KStatusNotifierItem Support，否则关闭主窗口后软件虽在后台运行，但你无法从顶栏快速切换节点或退出程序。',
        },
      },
      {
        id: 'post-install-verification',
        title: '部署完成后的基础自检与安全收尾',
        body: [
          '软件成功打开并不意味着环境已经完全就绪。在正式导入机场订阅之前，建议花两分钟完成四项基础核验：第一，在“设置 → Clash 内核”中确认当前选中的是稳定版 Mihomo 内核且能正常显示版本号；第二，核对外部控制器地址保持在 127.0.0.1（仅本机回环可访问），且不要在公共 Wi-Fi 环境下随意开启“允许局域网连接”；第三，确认关闭其他浏览器代理插件（如 SwitchyOmega 中冲突的固定端口规则），防止请求被转发到不存在的旧端口；第四，检查配置目录所在磁盘剩余空间，确保后续自动更新 GeoIP、GeoSite 数据库与运行日志时不会因空间不足导致配置损坏。',
          '完成上述部署与自检后，客户端的本地底座就已完全打通。接下来只需导入机场提供的 Clash/Mihomo 订阅链接，即可按规则接管系统网络流量。',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Windows、macOS 与 Linux 三大平台 Clash Verge Rev 部署特性对比',
      headers: ['对比维度', 'Windows 10/11', 'macOS (Apple Silicon / Intel)', 'Linux (Ubuntu / Fedora / Arch)'],
      rows: [
        ['推荐安装包格式', 'x64-setup.exe（安装版）', 'aarch64.dmg 或 x64.dmg', '.deb / .rpm 或 AUR 仓库'],
        ['常见首次阻碍', '缺 WebView2 或杀软误删内核', 'Gatekeeper 提示“已损坏”', '缺 libwebkit2gtk 或 Wayland 黑屏'],
        ['TUN 提权方式', '一键安装 Windows 系统服务', '输入管理员密码安装辅助服务', 'systemd 服务或内核能力位赋权'],
        ['系统代理生效范围', '写入 WinINET 注册表，覆盖主流浏览器', '按当前物理网络服务分别生效', '依赖 GNOME/KDE 桌面代理环境变量'],
        ['升级维护体验', '应用内检查更新或覆盖安装', '覆盖拖拽或 brew upgrade', '包管理器统一升级，依赖最可控'],
      ],
    },
    prosCons: {
      pros: [
        '基于 Tauri 2 与 Rust 构建，常驻后台内存占用远低于传统 Electron 客户端',
        '原生深度适配 Mihomo 内核，开箱支持 VLESS、REALITY、Hysteria2 等现代协议',
        '三大桌面系统均内置“服务模式”向导，启用 TUN 虚拟网卡无需反复手动提权',
        '开源透明且社区维护活跃，配置与覆写脚本可在不同操作系统间平滑迁移',
      ],
      cons: [
        '精简版 Windows 或老旧 Linux 发行版可能需要手动补全 WebView2 / WebKit 图形依赖',
        'macOS 端因未经过商业签名公证，每次大版本覆盖后可能需重新清理隔离属性',
        '若系统残留旧版 Clash 客户端服务或注册表代理，初次接管容易产生端口与代理冲突',
      ],
    },
    scenarios: [
      {
        title: '日常办公笔记本（Windows 11 / MacBook）',
        desc: '采用标准安装版并启用系统服务与开机静默启动，日常浏览走系统代理，遇到命令行工具或开发容器需要出网时一键切换 TUN 模式。',
      },
      {
        title: 'Linux 开发工作站与多屏环境',
        desc: '通过发行版原生包管理器或 AUR 部署，搭配 systemd 服务管理 TUN 网卡，让终端 git、docker、pip 与浏览器统一经由同一套规则分流。',
      },
      {
        title: '临时借用或无管理员权限的公用电脑',
        desc: '选择 Windows Portable 便携版解压至独立文件夹，仅开启用户级“系统代理”模式，使用完毕后关闭开关并删除目录，不留系统服务痕迹。',
      },
    ],
    relatedFaqIds: ['faq-50', 'faq-51', 'faq-56'],
    relatedArticleUrls: [
      { label: 'Clash Verge Rev 客户端专页与下载说明', href: '/clients/clash-verge-rev/' },
      { label: 'Clash Verge Rev 界面功能全面拆解', href: '/knowledge/clients/clash-verge-rev-interface/' },
      { label: 'Clash Verge Rev 订阅导入与覆写教程', href: '/knowledge/clients/clash-verge-rev-subscription/' },
      { label: 'Clash Verge Rev 无法启动与报错排查', href: '/knowledge/troubleshooting/clash-verge-rev-wont-start/' },
      { label: 'TUN 模式与系统代理核心区别', href: '/knowledge/subscribe/tun-mode-vs-system-proxy/' },
    ],
    sources: [
      'Clash Verge Rev 官方 GitHub 仓库与发行说明文档',
      'Tauri 2 官方跨平台打包与 WebView2 运行时说明',
      'Mihomo 内核官方 Wiki 与系统服务权限实践',
    ],
  },

  // =========================================================================
  // KB-C02: Clash Verge Rev 界面功能介绍
  // =========================================================================
  {
    slug: 'clash-verge-rev-interface',
    categorySlug: 'clients',
    url: '/knowledge/clients/clash-verge-rev-interface/',
    code: 'KB-C02',
    categoryName: '第三方客户端教程',
    title: 'Clash Verge Rev界面功能介绍：代理、订阅、规则、日志与设置详解',
    seoTitle: 'Clash Verge Rev界面功能详解：代理策略组、连接监控、规则日志与核心设置 | 机场SSR',
    metaDescription:
      '逐一拆解 Clash Verge Rev 左侧导航栏的代理、订阅、连接、规则、日志、测试与设置七大模块，讲清延迟测试误区、活跃连接排查、日志排错与系统代理绕过配置。',
    subtitle:
      '不止认清每个按钮的位置，更理解面板背后对应的内核状态机，把客户端从“盲点开关”变成可控的网络仪表盘。',
    primaryKeyword: 'Clash Verge Rev界面介绍',
    secondaryKeywords: [
      'Clash Verge Rev功能说明',
      'Clash Verge Rev代理模式',
      'Clash Verge Rev连接日志',
      'Clash Verge Rev规则查看',
      'Clash Verge Rev设置详解',
    ],
    searchIntent: '用户已安装好 Clash Verge Rev，但对左侧各页面功能、策略组切换、测速数值含义及日志排错入口不熟悉，需要系统图文级文字指引。',
    updatedAt: '2026-04-18',
    readTime: '13 分钟',
    author: '机场SSR技术编辑部',
    layoutKind: 'client',
    entities: [
      { label: '核心模块', value: '代理 / 订阅 / 连接 / 规则 / 日志 / 测试 / 设置' },
      { label: '出站模式', value: '规则 (Rule) / 全局 (Global) / 直连 (Direct)' },
      { label: '通信接口', value: 'Mihomo External Controller RESTful & WebSocket API' },
      { label: '默认测速端点', value: 'http://cp.cloudflare.com/generate_204 或 gstatic' },
    ],
    sections: [
      {
        id: 'sidebar-layout-logic',
        title: '左侧导航栏的信息架构与日常操作动线',
        body: [
          '初次打开 Clash Verge Rev，左侧纵向导航栏排列着代理、订阅、连接、规则、日志、测试与设置七个主入口，左下角则实时展示当前的上传下载速率以及已激活订阅的剩余流量进度条。很多新手容易把“订阅”和“代理”混为一谈：简单来说，“订阅”管理的是你从哪家机场拿到了哪一份配置文件（决定有哪些节点和规则），而“代理”管理的是这份配置文件加载到内核后，具体把流量交给哪一个节点去转发。',
          '在日常 90% 的使用时间里，你只需要在“代理”页切换地区节点，偶尔到“订阅”页点一次手动刷新；剩下的“连接”“规则”“日志”三大面板则是进阶排障的透视镜——当你怀疑某个国内软件被误走代理消耗流量，或者某个海外网页死活打不开时，答案几乎都能在这三个页面里直接找到，根本不需要靠猜。',
        ],
      },
      {
        id: 'proxies-panel-mastery',
        title: '代理面板详解：出站模式、策略组与延迟测速',
        body: [
          '代理页面顶部提供三个全局出站模式切换标签：规则（Rule）、全局（Global）与直连（Direct）。绝大多数场景下应始终保持在“规则”模式，此时 Mihomo 会逐条匹配分流规则，国内流量直连、海外流量按策略组出站，广告或跟踪域名直接拦截。',
          '下方展开的折叠面板对应配置文件中的各个策略组（proxy-groups）。通常最顶层是“节点选择”或“默认代理”总入口，往下则是按业务细分的流媒体、AI 服务、电报、微软服务等独立策略组。你可以把“节点选择”指给香港低延迟节点刷网页，同时把“OpenAI/Claude”单独指向美国或日本原生节点，互不干扰。',
        ],
        subsections: [
          {
            id: 'outbound-modes-boundary',
            title: '规则、全局与直连三种模式的真实差异',
            body: [
              '切换到“全局（Global）”时，所有规则都会被跳过，全部流量强制汇入名为 GLOBAL 的特殊策略组——如果你忘了在 GLOBAL 组里点选具体代理节点（很多配置默认把它设为 DIRECT），开了全局反而会发现依然无法访问外网。切换到“直连（Direct）”时，客户端仍在接管端口，但所有请求均不经过远端节点，适合临时测试本地宽带本身是否故障。',
            ],
          },
          {
            id: 'delay-test-truth',
            title: '延迟测速图标的正确解读方式',
            body: [
              '每个策略组标题栏右侧的闪电图标用于发起批量 URL-Test 测速，点击单个节点卡片右侧的延迟数字则可单独复测。需要注意，这里显示的毫秒数（例如 48ms 或 165ms）是客户端通过该节点向预设测速地址发起 HTTP 请求并收到 204 响应的总耗时，它包含本地到入口中转、入口到落地机以及落地机到测试服务器的完整往返。它只能反映连通性与握手快慢，不能直接等同于晚高峰看 4K 视频的吞吐带宽。',
            ],
          },
          {
            id: 'proxy-filtering-sorting',
            title: '节点搜索、排序与当前节点定位技巧',
            body: [
              '当机场下发上百个节点时，善用策略组顶部的工具栏能大幅提升效率：点击定位图标可瞬间滚动到当前选中的节点；点击排序图标可在“默认顺序”“按延迟升序”与“按名称排序”之间循环；搜索框则支持输入关键词（如“日本”“IPLC”“0.5x”）即时筛选，方便快速挑出低倍率或指定地区线路。',
            ],
          },
        ],
        callout: {
          type: 'note',
          title: '为什么测速显示 Timeout 却依然能上网？',
          text: '部分落地节点屏蔽了默认的 gstatic 或 cloudflare 测速域名，或者测试超时阈值设得过短，导致界面显示 Timeout（超时），但实际访问目标网站完全正常。遇到这种情况，可在“设置 → Clash 设置”中更换默认延迟测试 URL，或直接使用“连接”面板观察真实请求的转发状态。',
        },
      },
      {
        id: 'profiles-and-rules-view',
        title: '订阅管理卡片与规则命中检索视图',
        body: [
          '“订阅”面板以卡片网格形式呈现所有已导入的配置。当前生效的配置卡片带有明显的高亮边框，卡片内部展示配置名称、更新时间、已用流量/总流量以及套餐到期日。右键点击任意卡片会呼出高频操作菜单，包括“更新”“编辑信息”“编辑文件”“编辑规则”“编辑节点”以及“打开文件”，无需手动去系统隐藏目录翻找 YAML 文件。',
          '“规则”面板则把当前生效的数万条分流规则全部列出，并支持按关键词实时过滤。例如你想确认 github.com 或某家网银域名究竟会走哪条出口，只需在顶部搜索框输入域名片段，就能立刻看到匹配类型（DOMAIN-SUFFIX、DOMAIN-KEYWORD、GEOSITE 或 IP-CIDR）以及对应的目标策略组，从而判断要不要通过覆写规则手动纠偏。',
        ],
      },
      {
        id: 'connections-and-logs-diagnosis',
        title: '连接监控与实时日志：定位卡顿与分流异常的透视镜',
        body: [
          '当出现“明明切了日本节点，网页却还显示香港 IP”或“后台流量莫名其妙狂跑”时，“连接”面板是最直接的证据来源。它通过 WebSocket 实时列出经过内核的每一条活跃 TCP/UDP 会话，显示目标主机名、命中规则、完整代理链路（Chain）、上下行流量统计以及发起该连接的本地进程名。',
          '而“日志”面板负责记录内核底层事件，支持在右上角切换 Info、Warning、Error 与 Debug 四个输出级别，并提供暂停滚动与一键清空功能。对于排查 TLS 握手失败、DNS 解析超时、YAML 语法报错或某个节点反复被远端重置（EOF / connection reset by peer），日志面板提供的原始报错行几乎可以一锤定音。',
        ],
        steps: [
          {
            num: '01',
            title: '在连接页按进程或域名过滤活跃会话',
            detail:
              '打开“连接”页面，在顶部搜索框输入目标域名（如 chatgpt.com）或进程名（如 chrome.exe），列表会立刻收敛为该应用当前建立的所有网络连接。',
          },
          {
            num: '02',
            title: '核对链路（Chain）与命中规则是否符合预期',
            detail:
              '查看每条记录的“代理链”列，确认流量是否确实落在了你刚切换的地区节点上。若发现命中规则为 DIRECT，说明该域名被划入了直连列表。',
          },
          {
            num: '03',
            title: '手动关闭残留长连接强制重新路由',
            detail:
              '浏览器和桌面客户端大量使用 HTTP/2 与 HTTP/3 长连接复用。切换节点后，旧连接可能不会立即断开。点击连接页右上角的“关闭全部连接”按钮（或单条记录右侧的关闭图标），即可迫使应用立刻按新节点重新握手。',
          },
          {
            num: '04',
            title: '切换至日志页捕获底层握手与 DNS 报错',
            detail:
              '若页面持续转圈，切到“日志”面板并将级别临时设为 Info 或 Debug，刷新目标网页，观察是否出现 dial tcp timeout、no such host 或 TLS handshake timeout 等具体错误信息。',
          },
        ],
        codeBlock: {
          lang: 'log',
          title: 'Clash Verge Rev 日志面板常见输出与排障含义对照',
          code: `[TCP] 127.0.0.1:53214 --> api.github.com:443 match DomainSuffix(github.com) using 节点选择[🇯🇵 日本 IPLC 01]
# 正常：域名命中后缀规则，经由“节点选择”下的日本节点转发

[UDP] 198.18.0.1:54812 --> 198.18.0.45:443 match GeoIP(US) using 流媒体[🇺🇸 美国原生 02]
# 正常：TUN + Fake-IP 模式下通过嗅探与 GeoIP 命中美国流媒体组

[TCP] dial 节点选择[🇭🇰 香港 BGP 03] (match Match) to example.com:443 error: i/o timeout
# 异常：本地到该节点入口超时，建议切换节点或排查机场订阅是否过期

[DNS] resolve example.internal failed: no such host
# 异常：企业内网私有域名未配置直连 DNS，需加入 fake-ip-filter 或 nameserver-policy`,
        },
        callout: {
          type: 'warning',
          title: '排查结束后务必将日志级别调回 Info 或 Warning',
          text: '长期停留在 Debug 级别会以极高频率将海量 DNS 查询和连接明细写入本地日志文件，不仅拖慢界面响应、增加 SSD 写入损耗，而且日志里会明文记录你访问过的域名信息。问题定位完毕后请及时切回 Info 并清理旧日志。',
        },
      },
      {
        id: 'settings-core-switches',
        title: '设置页核心开关与安全项拆解',
        body: [
          '“设置”面板分为系统设置、Clash 设置、Verge 设置三块区域。刚接触客户端的用户不必逐项修改所有开关，但必须清楚以下几个直接影响网络行为的关键控件。',
        ],
        subsections: [
          {
            id: 'system-proxy-and-bypass',
            title: '系统代理、守卫开关与绕过列表（Bypass）',
            body: [
              '打开“系统代理”后，客户端会把本地混合端口写入操作系统代理配置。如果电脑上装有某些会擅自清空系统代理的办公安全软件，可以打开“系统代理守卫”，让 Verge 定期把代理设置拉回正常状态。点击系统代理旁边的齿轮图标还能编辑“绕过列表”，把局域网网段、路由器后台地址和公司内网域名写进去，确保访问这些地址时完全不经过本地代理端口。',
            ],
          },
          {
            id: 'tun-and-core-switch',
            title: 'TUN 模式、虚拟网卡堆栈与内核版本管理',
            body: [
              '“TUN 模式”旁边的设置图标允许调整虚拟网卡堆栈（推荐 Mixed 混合栈兼顾性能与兼容）、MTU 大小以及严格路由（Strict Route）。在“Clash 内核”项中，你可以随时在 Mihomo 稳定版与 Alpha 预览版之间切换，或一键升级到最新核心以获得新协议支持。',
            ],
          },
        ],
        codeBlock: {
          lang: 'text',
          title: '系统代理绕过列表（Bypass）推荐保留的本地与内网条目',
          code: `localhost;127.*;10.*;172.16.*;172.17.*;172.18.*;172.19.*;172.20.*;172.21.*;172.22.*;172.23.*;172.24.*;172.25.*;172.26.*;172.27.*;172.28.*;172.29.*;172.30.*;172.31.*;192.168.*;<local>;*.lan;*.local`,
        },
      },
    ],
    comparisonTable: {
      caption: 'Clash Verge Rev 左侧七大功能模块定位与典型使用场景',
      headers: ['导航模块', '核心职责', '高频交互动作', '排障时的核心作用'],
      rows: [
        ['代理 (Proxies)', '切换出站模式与策略组节点', '选择地区节点、批量测速、搜索过滤', '确认是否误开直连或 GLOBAL 未选节点'],
        ['订阅 (Profiles)', '管理多份机场配置与覆写脚本', '导入 URL、刷新订阅、右键编辑覆写', '核对流量余量、到期时间与配置语法'],
        ['连接 (Connections)', '实时监控活跃 TCP/UDP 会话', '按进程筛选、查看链路、一键断开旧连接', '定位偷跑流量进程、刷新切换后残留会话'],
        ['规则 (Rules)', '展示并检索当前生效分流条目', '搜索目标域名查看匹配规则与目标组', '判断域名被误分流至直连还是代理'],
        ['日志 (Logs)', '输出 Mihomo 内核运行事件', '切换日志级别、暂停滚动、复制报错', '捕捉超时、证书异常、DNS 解析失败根因'],
        ['测试 (Test)', '自定义站点连通性卡片测速', '添加常用目标网站一键验证可访问性', '比对实际业务网站而非仅看 204 测速'],
        ['设置 (Settings)', '控制代理接管方式与软件行为', '开关系统代理/TUN、切换内核、WebDAV 备份', '排查端口冲突、服务模式状态与绕过列表'],
      ],
    },
    prosCons: {
      pros: [
        '把策略组切换、连接透视、规则检索与实时日志集成在同一套流畅界面中，排障闭环完整',
        '支持在界面内直接管理全局与局部覆写，无需手动打开隐藏目录翻找 YAML 文件',
        '内置自定义网站测试面板，能直观验证 YouTube、GitHub、AI 服务等真实目标的连通性',
        '支持快捷键绑定、托盘菜单快捷切换模式与 WebDAV 配置同步，适合重度多设备用户',
      ],
      cons: [
        '设置页参数项较多，新手若随意修改混合端口、外部控制器或 TUN 严格路由容易引发异常',
        '连接面板在开启大流量下载或 BT 时刷新频繁，低配老机器长时间停留该页会增加 CPU 占用',
      ],
    },
    scenarios: [
      {
        title: 'AI 工具与流媒体分流日常切换',
        desc: '在“代理”面板把默认出口设为香港低延迟节点保障网页秒开，同时把 AI 与流媒体策略组分别固定为日本与美国节点，互不拖累。',
      },
      {
        title: '发现异常流量消耗时快速止血',
        desc: '打开“连接”面板按下载流量降序排列，立刻锁定正在走代理同步云盘或更新游戏的进程，随后前往“订阅”页添加进程直连覆写规则。',
      },
      {
        title: '切换节点后网页地区仍未刷新',
        desc: '在“连接”面板点击“关闭全部连接”切断浏览器的 HTTP/2、QUIC 长连接复用，刷新页面即可立刻生效新落地出口 IP。',
      },
    ],
    relatedFaqIds: ['faq-54', 'faq-57', 'faq-58'],
    relatedArticleUrls: [
      { label: 'Clash Verge Rev 三平台安装部署教程', href: '/knowledge/clients/clash-verge-rev-install/' },
      { label: 'Clash Verge Rev 订阅导入与覆写实战', href: '/knowledge/clients/clash-verge-rev-subscription/' },
      { label: 'Mihomo 配置文件结构与字段详解', href: '/knowledge/clients/mihomo-config-explained/' },
      { label: 'TUN 模式与系统代理原理及适用边界', href: '/knowledge/subscribe/tun-mode-vs-system-proxy/' },
    ],
    sources: [
      'Clash Verge Rev 官方文档与界面功能更新日志',
      'Mihomo External Controller API 规范',
    ],
  },

  // =========================================================================
  // KB-C03: Clash Verge Rev 订阅导入教程
  // =========================================================================
  {
    slug: 'clash-verge-rev-subscription',
    categorySlug: 'clients',
    url: '/knowledge/clients/clash-verge-rev-subscription/',
    code: 'KB-C03',
    categoryName: '第三方客户端教程',
    title: 'Clash Verge Rev订阅导入教程：配置导入、覆写与自动更新设置',
    seoTitle: 'Clash Verge Rev订阅导入教程：链接导入、JS/YAML覆写与定时更新设置 | 机场SSR',
    metaDescription:
      '手把手教你向 Clash Verge Rev 导入机场订阅链接，详解 YAML Merge 与 JavaScript 脚本覆写如何保留自定义分流规则，以及定时自动更新、User-Agent 适配与隐私防护要点。',
    subtitle:
      '不仅把节点顺利导进来，更通过覆写机制与更新策略，让机场每次刷新订阅后你的私人分流与 DNS 配置依然完好无损。',
    primaryKeyword: 'Clash Verge Rev订阅导入',
    secondaryKeywords: [
      'Clash Verge Rev导入链接',
      'Clash Verge Rev覆写脚本',
      'Clash Verge Rev自动更新',
      'Clash Verge Rev Merge配置',
      'Clash订阅导入失败',
    ],
    searchIntent: '用户拿到机场订阅地址后需要将其正确导入 Clash Verge Rev，并解决更新覆盖自定义规则、导入报错或订阅拉取超时等实际问题。',
    updatedAt: '2026-04-18',
    readTime: '15 分钟',
    author: '机场SSR技术编辑部',
    featured: true,
    popular: true,
    layoutKind: 'client',
    entities: [
      { label: '目标配置格式', value: 'Clash / Mihomo YAML' },
      { label: '覆写引擎', value: 'YAML Merge 合并 + JavaScript Script 注入' },
      { label: '一键导入协议', value: 'clash://install-config?url=...' },
      { label: '默认更新周期', value: '支持按分钟自定义（推荐 720–1440 分钟）' },
    ],
    sections: [
      {
        id: 'import-channels-overview',
        title: '四种配置导入入口与订阅格式前提',
        body: [
          'Clash Verge Rev 的“订阅”页面顶部是一个横跨整行的输入框，它看似简单，背后其实承接了四种不同的配置来源：最常用的是直接粘贴机场后台提供的 Clash/Mihomo 远程订阅 URL；其次是在本地准备好离线 YAML 文件后直接拖拽进窗口完成导入；第三种是通过点击机场网页上的“一键导入 Clash”按钮，唤起操作系统注册的 clash:// 自定义协议自动拉取；第四种则是点击新建空白配置，供自建节点或纯手动拼装 proxy-providers 的高级用户从零编写。',
          '导入前最需要确认的一件事，是链接返回的内容必须符合 Clash/Mihomo YAML 规范。许多新手习惯把机场后台的“通用订阅链接”（返回 Base64 编码的 vmess:// 或 ss:// 列表）直接粘进输入框，结果必然触发 YAML 解析报错。现在绝大多数主流机场面板（如 V2Board、Xboard、SSPanel）都已经支持根据客户端请求的 User-Agent 自动下发对应格式，或者在后台单独提供了“复制 Clash 订阅”按钮——优先使用专用链接，可以省去绝大多数格式转换麻烦。',
        ],
      },
      {
        id: 'step-by-step-import',
        title: '标准订阅链接导入与生效验证步骤',
        body: [
          '拿到合规的 Clash/Mihomo 订阅地址后，按照以下五个步骤操作即可在两分钟内完成导入、激活与连通性确认。切记：仅把链接导入生成卡片是不够的，还必须单击卡片使其处于“激活选中”状态，并开启系统代理或 TUN 模式，流量才会真正开始转发。',
        ],
        steps: [
          {
            num: '01',
            title: '从机场用户中心复制 Clash/Mihomo 订阅地址',
            detail:
              '登录机场面板，进入“仪表盘”或“订阅管理”，优先点击明确标注 Clash、Clash Meta 或 Mihomo 的复制按钮。检查剪贴板内容应以 https:// 或 http:// 开头，前后没有多余空格或换行符。',
          },
          {
            num: '02',
            title: '粘贴至订阅输入框并执行导入',
            detail:
              '打开 Clash Verge Rev 左侧“订阅”面板，将链接粘贴进顶部的“配置链接”输入框，点击右侧“导入”按钮。软件会自动拉取远端 YAML 并校验基础语法，成功后下方会出现一张全新的配置卡片。',
          },
          {
            num: '03',
            title: '单击新卡片激活配置并核对流量信息',
            detail:
              '用鼠标左键点击刚生成的卡片，待其边框高亮且弹出切换成功提示后，检查卡片上显示的已用流量、总流量与过期日期是否与机场后台一致。若未显示流量条，通常是机场未在 HTTP 响应头中返回 Subscription-Userinfo 字段，不影响正常使用。',
          },
          {
            num: '04',
            title: '前往代理面板测速并选定初始节点',
            detail:
              '切回左侧“代理”页，确认顶部处于“规则”模式。展开主策略组，点击闪电图标进行一轮延迟测试，选择延迟较低且非超时的常用地区节点（如香港、新加坡或日本）。',
          },
          {
            num: '05',
            title: '开启系统代理并做最终连通验证',
            detail:
              '进入“设置”页打开“系统代理”开关（或配置好服务模式后开启 TUN 模式），随后在浏览器打开一个国内站点与一个海外站点，确认国内直连流畅且海外页面正常加载。',
          },
        ],
        callout: {
          type: 'warning',
          title: '警惕第三方在线订阅转换网站的隐私泄露风险',
          text: '如果你拿到的机场链接不是 Clash 格式，切勿随意粘贴到搜索引擎里搜出来的陌生“在线订阅转换”站点。你的订阅 URL 本质上等同于带有认证密钥的访问凭证，提交给不可信的公共后端意味着对方可以直接截获你的节点地址、UUID/密码以及流量配额。如确有转换需求，请优先要求机场开启原生 Clash 下发，或仅在本地自建开源转换服务（如 subconverter）处理。',
        },
      },
      {
        id: 'merge-and-script-override',
        title: '覆写（Merge 与 Script）机制：让自定义规则永不丢失',
        body: [
          '不少用户习惯右键订阅卡片选择“编辑文件”，直接在机场下发的 YAML 里手工加上几条公司内网直连规则或者修改 DNS 服务器。这种做法有一个致命痛点：只要下次机场节点变动、你点了一次“更新订阅”，远端拉回来的新 YAML 就会把你辛苦手改的内容全部覆盖清空。',
          'Clash Verge Rev 内置的“覆写（Override）”机制正是为此而生。它允许你把个人定制逻辑独立存放在外部文件里，每次订阅更新或内核重载时，客户端会自动把原始订阅与你的覆写规则在内存中实时合并，既享受机场自动维护节点的便利，又彻底保住自己的个性化配置。',
        ],
        subsections: [
          {
            id: 'merge-yaml-override',
            title: 'YAML Merge 合并覆写：适合静态参数微调',
            body: [
              'Merge 覆写使用标准 YAML 语法，非常适合覆盖全局布尔开关或附加少量规则。例如你想全局开启 tcp-concurrent 并发拨号、统一调整日志级别，或者通过 prepend-rules / append-rules 语法在原规则列表头部插入几条必须直连的内网域名，用 Merge 文件只需十几行配置即可搞定，无需编写任何代码。',
            ],
          },
          {
            id: 'script-js-override',
            title: 'JavaScript 扩展脚本：适合动态规则注入与分组改造',
            body: [
              '当你需要更灵活的编程逻辑——例如把机场原配置里的 DNS 替换为自定义防泄漏方案、自动给所有策略组注入特定过滤条件，或者按域名批量插入前置直连/拦截规则时，JavaScript 扩展脚本是最强工具。Clash Verge Rev 在加载配置前会把解析好的配置对象传入 main(config) 函数，你修改并返回该对象即可生效。',
            ],
          },
          {
            id: 'global-vs-local-override',
            title: '全局覆写与单配置局部覆写的优先级',
            body: [
              '在“订阅”面板底部可以看到“全局扩展覆写配置”和“全局扩展覆写脚本”，它们会对所有已导入的机场订阅统一生效；而右键某张特定订阅卡片关联的“扩展配置/脚本”仅作用于该卡片。执行顺序遵循“原始订阅 → 局部覆写 → 全局覆写”，越靠后的修改优先级越高。',
            ],
          },
        ],
        codeBlock: {
          lang: 'javascript',
          title: 'Clash Verge Rev 全局扩展脚本示例（前置内网直连与开启并发拨号）',
          code: `function main(config, profileName) {
  // 1. 开启 Mihomo 并发拨号与统一延迟测算，提升弱网切换体验
  config['tcp-concurrent'] = true;
  config['unified-delay'] = true;

  // 2. 在原有规则最顶部注入高优先级直连规则（不会被机场更新覆盖）
  const customRules = [
    'DOMAIN-SUFFIX,corp.example.internal,DIRECT',
    'IP-CIDR,10.20.0.0/16,DIRECT,no-resolve',
    'PROCESS-NAME,Tailscale.exe,DIRECT',
    'PROCESS-NAME,BaiduNetdisk.exe,DIRECT',
  ];

  config.rules = [...customRules, ...(config.rules || [])];

  // 3. 确保 DNS 模块包含常见私有域名的 Fake-IP 过滤
  if (config.dns && Array.isArray(config.dns['fake-ip-filter'])) {
    const extraFilters = ['*.internal', '*.corp.local', 'time.*.com'];
    config.dns['fake-ip-filter'] = Array.from(
      new Set([...config.dns['fake-ip-filter'], ...extraFilters])
    );
  }

  return config;
}`,
        },
      },
      {
        id: 'auto-update-and-ua',
        title: '自动更新周期、代理拉取与 User-Agent 精细设置',
        body: [
          '机场节点 IP、端口与中转入口会随线路维护动态调整，因此配置合理的自动更新策略至关重要。但更新频率并非越短越好：设置成每隔 10 分钟拉取一次，不仅容易触发机场 WAF 防护导致账号被临时限流，还会在后台频繁重载内核引发短暂断流。对于稳定运营的机场，将自动更新间隔设为 720 分钟（12 小时）或 1440 分钟（24 小时）是兼顾时效与稳定性的最佳区间。',
        ],
        steps: [
          {
            num: '01',
            title: '右键配置卡片打开“编辑信息”窗口',
            detail:
              '在“订阅”页右键目标机场卡片，点击“编辑信息”，即可集中调整名称、订阅链接、更新间隔与网络拉取选项。',
          },
          {
            num: '02',
            title: '设定合理的自动更新间隔（分钟）',
            detail:
              '在“更新间隔”栏填入 720 或 1440。若该配置仅作为冷备机场使用，可设为 0 关闭自动刷新，需要时再手动点击卡片右上角刷新图标。',
          },
          {
            num: '03',
            title: '按网络环境勾选“使用代理更新”',
            detail:
              '如果机场的主订阅域名在国内网络下被屏蔽或解析不稳定，勾选“使用代理更新”可让客户端优先借用当前可用节点拉取新配置；若机场提供国内直连防失联订阅域，则取消勾选以保证断网时也能刷新。',
          },
          {
            num: '04',
            title: '核对全局或单订阅 User-Agent 标识',
            detail:
              '部分老旧机场面板仅识别包含 clash.meta 或 mihomo 字样的请求头才会下发 VLESS/Hysteria2 节点。若导入后发现新协议节点缺失，可在 Verge 设置或订阅信息中核对默认 UA 字段。',
          },
        ],
        callout: {
          type: 'tip',
          title: '防止“更新失败把原配置冲坏”的保护机制',
          text: 'Clash Verge Rev 在拉取远程订阅时会先在临时缓冲区验证 HTTP 状态码与 YAML 合法性，只有解析完全通过才会替换本地生效文件。即便如此，在执行大改覆写脚本前，仍建议右键卡片选择“打开文件”复制一份原始 YAML 作为离线回滚备份。',
        },
      },
      {
        id: 'multi-profile-management',
        title: '多机场订阅并存管理与跨设备 WebDAV 同步',
        body: [
          '对网络可用性要求较高的用户，往往会同时持有“主力专线机场 + 备用按量付费机场”。在 Clash Verge Rev 中，你可以把两家订阅都导入为独立卡片，并在名称里清晰标注用途（例如“主力-IEPL月付”“备用-按量不限时”）。当主力线路偶发维护时，只需单击备用卡片即可在两秒内完成整套节点与规则切换，且前面配置好的全局扩展脚本会自动对备用订阅同样生效。',
          '如果你同时在公司 Windows 电脑、家里 MacBook 与 Linux 开发机上使用 Clash Verge Rev，强烈建议在“设置 → Verge 设置 → 备份设置”中填入坚果云或自建 WebDAV 地址。它能把你精心打磨的订阅列表、覆写脚本与软件偏好一键加密打包上传，换机重装时几秒钟即可原样还原整套工作流。',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Clash Verge Rev 三种配置定制方式（直接编辑 / Merge / JS Script）对比',
      headers: ['定制方式', '订阅更新后是否保留', '上手门槛', '支持的操作范围', '推荐适用人群'],
      rows: [
        ['直接编辑原配置文件', '否，下次更新即被覆盖', '最低（纯 YAML 文本）', '任意修改原文件任意行', '仅适合离线静态配置或临时测试'],
        ['YAML Merge 覆写', '是，自动合并生效', '低（掌握基础缩进即可）', '覆盖顶层参数、头尾追加规则/节点', '绝大多数日常进阶用户'],
        ['JavaScript Script 覆写', '是，动态计算注入', '中（需基础 JS 语法）', '条件判断、正则清洗节点、动态重构分组与 DNS', '多机场混用、开发者与重度定制用户'],
      ],
    },
    prosCons: {
      pros: [
        '原生内置 YAML Merge 与 JS Script 双覆写引擎，彻底解决机场刷新覆盖本地规则的老大难问题',
        '支持针对每份订阅单独配置更新周期、代理拉取开关与自定义超时时间',
        '集成 WebDAV 云端备份恢复，多台桌面设备维护同一套覆写逻辑成本极低',
        '导入阶段自动执行语法预检，避免远端返回 HTML 报错页把当前可用配置覆盖瘫痪',
      ],
      cons: [
        'JavaScript 覆写脚本如果写错属性路径或未返回 config 对象，会导致整个配置加载失败',
        '若机场仅提供非标准 Base64 订阅且未适配 UA 识别，客户端本身不直接内置转换器，需借助外部转换或机场原生链接',
      ],
    },
    scenarios: [
      {
        title: '居家办公需要同时访问公司内网与海外资料',
        desc: '通过全局扩展脚本在规则最顶端注入公司域名与内网网段 DIRECT 规则，不管机场后台怎么更新分流模板，内网连接永远稳定直连。',
      },
      {
        title: '机场订阅域名偶尔被本地运营商阻断',
        desc: '在订阅信息中开启“使用代理更新”并搭配 24 小时自动刷新周期，平时在代理连通状态下静默同步最新节点，避免到期失联。',
      },
      {
        title: '跨 Windows 与 macOS 双机协同',
        desc: '在一台机器上调好订阅卡片与全局覆写脚本，通过 WebDAV 一键备份，另一台机器安装后直接拉取还原，省去重复配置时间。',
      },
    ],
    relatedFaqIds: ['faq-50', 'faq-40', 'faq-55', 'faq-42'],
    relatedArticleUrls: [
      { label: '机场订阅链接机制与安全指南', href: '/articles/ssr-subscription-guide/' },
      { label: 'Clash Verge Rev 安装部署全平台教程', href: '/knowledge/clients/clash-verge-rev-install/' },
      { label: 'Mihomo 配置文件结构与字段详解', href: '/knowledge/clients/mihomo-config-explained/' },
      { label: '订阅更新失败常见原因与修复步骤', href: '/knowledge/troubleshooting/subscription-update-failed/' },
    ],
    sources: [
      'Clash Verge Rev 官方覆写脚本（Merge / Script）接口文档',
      'Mihomo 内核订阅解析与规则优先级规范',
    ],
  },

  // =========================================================================
  // KB-C04: Mihomo 内核基础知识
  // =========================================================================
  {
    slug: 'mihomo-core-basics',
    categorySlug: 'clients',
    url: '/knowledge/clients/mihomo-core-basics/',
    code: 'KB-C04',
    categoryName: '第三方客户端教程',
    title: 'Mihomo内核基础知识：从 Clash.Meta 演进到现代多协议核心',
    seoTitle: 'Mihomo内核是什么？从Clash.Meta演进、协议矩阵、流量嗅探与TUN原理详解 | 机场SSR',
    metaDescription:
      '系统解析 Mihomo 内核（原 Clash.Meta）的演进背景、对 VLESS/REALITY/Hysteria2 等现代协议的支持、流量嗅探 Sniffer、MRS 二进制规则集与内置 TUN 架构原理。',
    subtitle:
      '理解支撑 Clash Verge Rev、FlClash 与 OpenClash 背后的真正引擎——为什么选客户端本质上是在选内核。',
    primaryKeyword: 'Mihomo内核',
    secondaryKeywords: [
      'Clash.Meta与Mihomo区别',
      'Mihomo支持协议',
      'Mihomo流量嗅探Sniffer',
      'Mihomo MRS规则集',
      'Mihomo内核原理',
    ],
    searchIntent: '用户频繁在客户端设置和机场文档中看到 Mihomo 或 Clash.Meta 字样，想弄清它与原版 Clash 的区别、核心技术优势及版本选择方法。',
    updatedAt: '2026-04-18',
    readTime: '14 分钟',
    author: '机场SSR技术编辑部',
    layoutKind: 'client',
    entities: [
      { label: '前身名称', value: 'Clash.Meta（原版 Clash 开源分支）' },
      { label: '开发语言', value: 'Go (Golang)' },
      { label: '核心协议支持', value: 'VLESS+REALITY、Hysteria2、TUIC v5、SS-2022、Trojan、WireGuard' },
      { label: '规则集格式', value: 'YAML / Text / MRS (Mihomo Rule-Set 二进制格式)' },
    ],
    sections: [
      {
        id: 'evolution-from-clash-to-mihomo',
        title: '从原版 Clash 到 Clash.Meta 再到 Mihomo 的演进脉络',
        body: [
          '在现代代理工具体系中，界面壳（GUI）与转发引擎（Core）通常是解耦的。你在桌面上看到的 Clash Verge Rev、FlClash、Mihomo Party，或者软路由里的 OpenClash，本质上都是负责画界面、管配置的外壳；真正监听本地端口、解析 DNS、匹配分流规则并与远程机场服务器加密通信的“发动机”，是运行在后台的命令行二进制内核。',
          '早期由 Dreamacro 开发的原版 Clash 内核奠定了 YAML 规则分流与策略组调度的行业标准，但其开源版本在协议演进上较为克制（例如长期未合入 VLESS 等社区新协议），并在 2023 年底正式归档停止维护。此前基于原版代码深度重构的社区分支 Clash.Meta 迅速承接了整个生态，随后为规避历史命名包袱正式更名为 Mihomo（源自 MetaCubeX 组织）。今天绝大多数机场标注的“Clash Meta 订阅”与“Mihomo 订阅”，指向的其实是同一套内核规范。',
          '从软件工程视角看，这种“界面壳与内核解耦”的架构带来了极高的维护韧性：前端桌面应用通过本地 HTTP RESTful API、WebSocket 推送以及命名管道（Windows Named Pipe）或 Unix Socket 与 Mihomo 进程通信，负责把策略组状态、实时流量曲线和连接列表可视化；而真正承受高并发加解密、多路复用与路由查表的全部由 Go 语言编写的 Mihomo 单体二进制完成。因此当上游推出新传输协议或修复底层内存泄漏时，你往往只需在客户端内一键更新内核文件，无需重新适应一整套新软件。',
        ],
      },
      {
        id: 'modern-protocol-matrix',
        title: '现代多协议支持与传输层能力升级',
        body: [
          '之所以强烈建议所有仍停留在老旧原版 Clash 客户端的用户尽快迁移到基于 Mihomo 的客户端，最核心的驱动力就是协议代差。面对日益复杂的网络特征识别与高丢包跨境链路，新一代代理协议在握手机制与传输效率上完成了全面迭代，而 Mihomo 将这些协议原生整合进了同一套规则调度框架中。',
        ],
        subsections: [
          {
            id: 'vless-reality-support',
            title: 'VLESS + XTLS-Vision + REALITY 无证书伪装',
            body: [
              'Mihomo 原生支持 VLESS 协议及其搭配的 REALITY 传输层安全方案。与传统 TLS 代理需要节点端申请独立域名与证书不同，REALITY 允许客户端向目标伪装站点发起高度逼真的 TLS 握手，彻底消除自签证书指纹与中间人特征。配合 XTLS-Vision 流控，还能有效避免嵌套 TLS 流量产生的特征长度规律。',
            ],
          },
          {
            id: 'quic-hysteria2-tuic',
            title: 'Hysteria2 与 TUIC v5：基于 QUIC 的弱网加速协议',
            body: [
              '在晚高峰跨国骨干网丢包率飙升的场景下，传统基于 TCP 的代理协议容易触发拥塞窗口骤降，导致网页卡死或视频缓冲。Mihomo 内置了对 Hysteria2 与 TUIC v5 两款基于 UDP/QUIC 协议的完整支持，通过自定义拥塞控制算法（如 Brutal 速率发包或 BBR）与 0-RTT 快速重连，在直连线路或移动蜂窝弱网中能榨出远超 TCP 协议的实际吞吐。',
            ],
          },
          {
            id: 'ss2022-wireguard-anytls',
            title: 'Shadowsocks-2022、原生 WireGuard 与新协议迭代',
            body: [
              '除了主流机场常用的 Trojan、VMess 与经典 Shadowsocks，Mihomo 还支持抗重放攻击能力更强的 Shadowsocks-2022（AEAD-2022 加密套件）、原生 WireGuard 隧道接入（方便将 Cloudflare WARP 作为链式落地出口），并在持续跟进 AnyTLS 等新型轻量抗探测协议。',
            ],
          },
        ],
        callout: {
          type: 'note',
          title: '为什么旧版 Clash 客户端导入新机场订阅经常报错？',
          text: '当机场在订阅 YAML 中下发了 type: vless 或 type: hysteria2 节点，或者使用了 sub-rules、geodata-mode 等 Mihomo 扩展字段时，基于原版 Clash 内核的老旧软件（如停更的 Clash for Windows 原版内核）会因为无法识别字段而直接报错崩溃。解决这类问题的治本之法不是让机场降级协议，而是升级到内置 Mihomo 内核的现代客户端。',
        },
      },
      {
        id: 'sniffer-and-routing-engine',
        title: '流量嗅探（Sniffer）与 MRS 二进制规则集引擎',
        body: [
          '在传统代理模式下，如果某些应用（尤其是移动端 App、游戏客户端或配置了独立 DoH 的浏览器）直接向目标 IP 发起连接而不经过本地代理的域名解析，内核收到的就只有一串冷冰冰的 IP 地址，导致所有基于域名（DOMAIN-SUFFIX）的分流规则全部失效，只能退化到粗糙的 IP 段匹配。',
          'Mihomo 引入的流量嗅探（Sniffer）模块巧妙地解决了这一难题：当数据包进入内核时，引擎会检查 TLS 握手的 ClientHello 报文中的 SNI 字段、HTTP 请求头中的 Host 字段或 QUIC 初始包，从中精准还原出真实的目标域名，并重新送入域名规则树进行分流。此外，Mihomo 还推出了专属的 MRS（Mihomo Rule-Set）二进制规则集格式，将动辄数万行的文本域名表预编译为紧凑的字节树结构。相比传统 YAML/Text 规则集，MRS 的加载耗时从秒级缩短到毫秒级，内存占用下降 60% 以上，对软路由和轻薄本尤为友好。',
          '在规则与地理数据库层面，Mihomo 同样完成了现代化改造。过去原版 Clash 依赖体积庞大且更新较慢的 Country.mmdb，而 Mihomo 支持更精细的 geoip.metadb、V2Ray 生态通用的 geoip.dat / geosite.dat，以及按需远程拉取的 rule-providers。配合进程识别引擎（find-process-mode）与嵌套子规则（sub-rules），内核甚至能够针对特定应用程序的流量单独启用一套子分流表，满足“浏览器走常规分流、下载器全直连、开发工具链走专用节点”等精细化工程诉求。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Mihomo 内核命令行核验版本、测试配置语法与检查规则集',
          code: `# 1. 查看当前 Mihomo 内核版本、编译时间与 Go 运行时环境
mihomo -v

# 2. 不启动监听，仅对指定配置文件执行严格语法与结构校验
mihomo -t -d ~/.config/mihomo -f ~/.config/mihomo/config.yaml

# 3. 将传统文本规则集转换为高性能二进制 MRS 格式（域名类型）
mihomo convert-ruleset domain text custom-direct.list custom-direct.mrs`,
        },
      },
      {
        id: 'tun-and-dns-architecture',
        title: '内置 TUN 虚拟网卡、协议栈与 Fake-IP 协同机制',
        body: [
          '为了让不遵循系统代理环境变量的软件（如终端 CLI、WSL、Docker 容器、多数网络游戏与 UWP 应用）也能接受分流，Mihomo 原生集成了 TUN 虚拟网卡模块。开启后，内核会在操作系统中创建一块虚拟三层网卡并接管默认路由表，把所有发往外网的 IP 数据包直接吸入核心内部处理。',
          '在 TUN 协议栈实现上，Mihomo 提供了 system、gvisor 与 mixed 三种模式供不同操作系统择优切换：system 栈直接借用宿主机内核的 TCP/IP 协议栈，吞吐最高、CPU 开销最低，但在少数精简系统或特殊防火墙环境下偶发兼容性问题；gvisor 栈完全在用户态模拟网络协议栈，隔离性与跨平台兼容性最好；而 mixed 混合栈（TCP 走 system、UDP 走 gvisor）则兼顾了高速网页下载与稳定 UDP 转发，已成为桌面端与软路由的默认首选。',
        ],
        steps: [
          {
            num: '01',
            title: '应用发起域名解析，命中内置 Fake-IP 池',
            detail:
              '在 Fake-IP 增强模式下，Mihomo 的本地 DNS 服务器不会先等远端返回真实 IP，而是瞬间分配一个保留网段内的虚拟 IP（默认 198.18.0.1/16）给应用，大幅压缩首包等待时间。',
          },
          {
            num: '02',
            title: '操作系统将目标为虚拟 IP 的数据包送入 TUN 网卡',
            detail:
              '应用拿到虚拟 IP 后直接发起 TCP/UDP 连接，内核路由表将该数据包引导至 Mihomo 创建的虚拟网卡设备。',
          },
          {
            num: '03',
            title: '协议栈重组会话并反向还原原始域名',
            detail:
              'Mihomo 通过选定的协议栈（system / gvisor / mixed）解包重组，并根据内存中的映射表将 198.18.x.x 瞬间还原回原始域名（或借助 Sniffer 提取 SNI）。',
          },
          {
            num: '04',
            title: '执行规则匹配并决定直连解析或远端代理解析',
            detail:
              '若命中 DIRECT 规则，内核调用国内直连 DNS 解析真实 IP 发出；若命中代理组，内核直接把域名连同请求加密发给远端节点，由落地服务器在海外完成最终解析，彻底杜绝本地 DNS 污染与泄漏。',
          },
        ],
        callout: {
          type: 'warning',
          title: 'Fake-IP 模式下的常见兼容性边界',
          text: '部分依赖真实局域网 IP 通信的软件（如群晖 NAS 发现、某些企业 VPN 客户端、部分反作弊游戏启动器以及 NTP 时间同步服务）在收到 198.18.x.x 虚拟地址时可能出现握手校验失败。解决办法并非放弃 TUN 模式，而是将这些特定域名写入 dns.fake-ip-filter 列表中，强制内核为它们返回真实 IP。',
        },
      },
      {
        id: 'core-versions-and-ecosystem',
        title: 'Stable 与 Alpha 内核如何选择及多端生态协同',
        body: [
          '在 Clash Verge Rev 等客户端的内核切换菜单中，通常会看到 Mihomo（稳定版）与 Mihomo Alpha（预览版）两个分支。稳定版经过充分回归测试，适合追求“配好就忘、数月不折腾”的主力办公与家庭网络环境；Alpha 分支则每日跟随上游代码库自动构建，第一时间合入新协议参数、Sniffer 修复与性能补丁。除非你的机场刚刚上线了仅 Alpha 版支持的新协议特征，否则日常一律优先停留在 Stable 稳定版。',
          '掌握 Mihomo 内核的意义在于“一次学习，全平台复用”。无论是 Windows/macOS 上的 Clash Verge Rev、跨端统一的 FlClash，还是 Android 上的 Clash Meta for Android 与 OpenWrt 软路由里的 OpenClash/Nikki，底层共享的都是同一套 Mihomo YAML 配置语法与路由逻辑。理解内核如何工作，你就不再被某个单一图形界面绑死。日常维护时，除了每季度关注一次稳定版内核更新外，还建议开启客户端内置的 GeoIP 与 GeoSite 数据库定期自动更新，确保国内新增网段与海外新服务域名始终保持准确分流。',
        ],
      },
    ],
    comparisonTable: {
      caption: '原版 Clash、Mihomo (Clash.Meta) 与 sing-box 三大代理内核核心能力对比',
      headers: ['对比维度', '原版 Clash (已归档)', 'Mihomo (原 Clash.Meta)', 'sing-box'],
      rows: [
        ['维护状态', '已停止更新维护', '社区高度活跃，持续迭代', '活跃开发，现代架构'],
        ['现代协议支持', '缺 VLESS/REALITY/Hysteria2', '全面支持主流与前沿协议', '全面支持主流与前沿协议'],
        ['配置语法格式', 'YAML（基础字段）', 'YAML（高度兼容并大幅扩展）', 'JSON（结构严谨，强类型）'],
        ['流量嗅探与规则集', '基础规则，无内置 Sniffer', '内置 Sniffer + 高性能 MRS 二进制集', '内置 Sniffer + SRS 二进制规则集'],
        ['机场订阅生态普及度', '逐步淘汰', '目前国内机场直出订阅最普及标准', '增长迅速，多用于多端新客户端'],
      ],
    },
    prosCons: {
      pros: [
        '无缝延续原版 Clash 的 YAML 生态，几乎所有主流机场均原生提供开箱即用的兼容订阅',
        '协议覆盖极其全面，从传统 SS/Trojan 到 VLESS-REALITY、Hysteria2 与 WireGuard 一网打尽',
        '内置 Sniffer 流量嗅探与 MRS 二进制规则集，兼顾高分流精准度与极低内存占用',
        '支持 Mixed 混合协议栈 TUN 与 Fake-IP 联动，彻底解决终端应用接管与 DNS 污染难题',
      ],
      cons: [
        'YAML 配置项持续膨胀，历史兼容字段与新扩展字段并存，新手阅读完整配置有一定门槛',
        '不同客户端打包的 Mihomo 小版本号若落后过多，偶尔会出现机场新字段无法解析的情况',
      ],
    },
    scenarios: [
      {
        title: '从老旧 Clash for Windows 升级迁移',
        desc: '换用基于 Mihomo 内核的 Clash Verge Rev 后，原有 YAML 订阅结构几乎零成本平滑衔接，同时立刻解锁机场新上线的 REALITY 与 Hysteria2 节点。',
      },
      {
        title: '软路由与桌面端统一维护一套规则体系',
        desc: '家中 OpenWrt 软路由运行 Mihomo 内核，外出笔记本运行 Clash Verge Rev，两端的 MRS 规则集与 DNS 策略可以保持完全一致的分流行为。',
      },
      {
        title: '弱网环境依赖 QUIC 协议稳住跨境连接',
        desc: '在高铁移动网络或晚高峰高丢包宽带下，利用 Mihomo 对 Hysteria2 与并发拨号的原生支持，显著降低页面白屏与 SSH 断连频率。',
      },
    ],
    relatedFaqIds: ['faq-51', 'faq-60', 'faq-54'],
    relatedArticleUrls: [
      { label: 'Mihomo 配置文件详解：proxies、dns 与 rules 结构', href: '/knowledge/clients/mihomo-config-explained/' },
      { label: 'Clash Verge Rev 三平台安装部署指南', href: '/knowledge/clients/clash-verge-rev-install/' },
      { label: 'VLESS 与 REALITY 协议原理解析', href: '/knowledge/protocol/what-is-reality-protocol/' },
      { label: 'Hysteria2 协议与 QUIC 弱网加速机制', href: '/knowledge/protocol/hysteria2-protocol-guide/' },
    ],
    sources: [
      'MetaCubeX Mihomo 官方文档（wiki.metacubex.one）',
      'Mihomo Rule-Set (MRS) 格式说明与性能基准资料',
    ],
  },

  // =========================================================================
  // KB-C05: Mihomo 配置文件详解
  // =========================================================================
  {
    slug: 'mihomo-config-explained',
    categorySlug: 'clients',
    url: '/knowledge/clients/mihomo-config-explained/',
    code: 'KB-C05',
    categoryName: '第三方客户端教程',
    title: 'Mihomo配置文件详解：proxies、proxy-groups、dns 与 rules 结构',
    seoTitle: 'Mihomo配置文件详解：YAML结构、proxies、proxy-groups、DNS防泄漏与rules语法 | 机场SSR',
    metaDescription:
      '逐层拆解 Mihomo（Clash.Meta）YAML 配置文件的核心区块：全局参数、proxies 与 proxy-providers、五大策略组调度逻辑、防泄漏 DNS 配置及 rules 自上而下匹配优先级。',
    subtitle:
      '读懂 Mihomo YAML 的五大核心骨架，从此既能一眼看穿机场订阅写得好不好，也能安全定制自己的分流与 DNS 策略。',
    primaryKeyword: 'Mihomo配置文件详解',
    secondaryKeywords: [
      'Mihomo YAML教程',
      'Clash配置文件结构',
      'Mihomo DNS配置防泄漏',
      'proxy-groups策略组类型',
      'Mihomo rules规则语法',
    ],
    searchIntent: '用户希望看懂 Mihomo 配置文件各个模块的作用与字段含义，以便排查分流错误、定制 DNS 或编写自己的覆写规则。',
    updatedAt: '2026-04-18',
    readTime: '15 分钟',
    author: '机场SSR技术编辑部',
    layoutKind: 'client',
    entities: [
      { label: '配置语言', value: 'YAML 1.2（严格依赖空格缩进，禁止 Tab）' },
      { label: '五大核心区块', value: '全局参数 / dns / proxies / proxy-groups / rules' },
      { label: '外部集合机制', value: 'proxy-providers 与 rule-providers' },
      { label: '兜底规则', value: 'MATCH（必须位于 rules 最底部）' },
    ],
    sections: [
      {
        id: 'yaml-skeleton-and-globals',
        title: 'YAML 文件骨架与全局运行参数解析',
        body: [
          '一份标准的 Mihomo 配置文件本质上是一棵按缩进组织的 YAML 键值树。无论文件长到几千行，拆开来看都离不开五个核心板块：顶部的全局运行参数、负责域名解析的 dns 模块、定义远端出口的 proxies（或外部拉取的 proxy-providers）、编排节点切换逻辑的 proxy-groups，以及决定每条流量去向的 rules（配合 rule-providers）。',
          '顶层全局参数控制内核的基础网络行为。现代配置普遍使用单一的 mixed-port（同时承接 HTTP 与 SOCKS5 入站）替代早期分散的 port 和 socks-port。此外，unified-delay: true 会统一剥离握手建立前的额外波动，让测速结果更贴近真实往返延迟；tcp-concurrent: true 允许内核在解析出多个目标 IP 时并发尝试建连并择优使用，在双栈或 CDN 多入口场景下能明显减少首包卡顿。',
          '在抗指纹识别与长连接稳定性方面，顶层区块还有几个常被忽略但非常实用的参数：global-client-fingerprint 可以为所有支持 uTLS 的节点统一指定模拟浏览器指纹（如 chrome、firefox 或 safari），避免节点配置里逐条重复书写；keep-alive-interval 与 keep-alive-idle 控制空闲连接保活探针间隔，能有效减少移动网络或运营商 NAT 老化造成的隐性断流；而 geodata-mode 与 geo-auto-update 则决定内核采用高精度地理数据库并按设定周期在后台静默刷新。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 顶层全局参数与基础网络开关示例',
          code: `mixed-port: 7897
allow-lan: false
bind-address: 127.0.0.1
mode: rule
log-level: info
ipv6: false

# 并发拨号与统一延迟测算，推荐现代环境默认开启
tcp-concurrent: true
unified-delay: true
find-process-mode: strict

# 外部控制接口（供 Clash Verge Rev 等 GUI 面板通信）
external-controller: 127.0.0.1:9097
profile:
  store-selected: true   # 记忆上次手动选中的策略组节点
  store-fake-ip: true    # 持久化 Fake-IP 映射，重启不断开短时缓存`,
        },
      },
      {
        id: 'proxies-and-providers',
        title: 'proxies 静态节点与 proxy-providers 外部节点集合',
        body: [
          'proxies 列表用来声明每一个具体的远程代理节点，每个条目至少包含名称（name）、协议类型（type）、服务器地址（server）、端口（port）以及对应协议的认证加密参数。如果机场直接把节点硬编码在订阅 YAML 里，你会在这个区块看到几十上百段节点定义。',
        ],
        subsections: [
          {
            id: 'proxies-protocol-fields',
            title: '常见协议节点字段结构（VLESS-REALITY 与 Hysteria2）',
            body: [
              '不同协议的必填字段各有侧重：VLESS + REALITY 节点必须包含 uuid、flow: xtls-rprx-vision、tls: true、servername（伪装目标域名）以及 reality-opts 下的 public-key 和 short-id；而 Hysteria2 节点则依赖 password、sni，并可选配置 up 与 down 带宽上下限提示，帮助拥塞控制算法精准发包。',
            ],
          },
          {
            id: 'proxy-providers-dynamic',
            title: 'proxy-providers：把节点池与主配置解耦',
            body: [
              '高级玩家更偏爱使用 proxy-providers。它允许主配置文件里不写死任何节点，而是填一个或多个机场订阅地址，由内核按设定周期（interval）自动在后台拉取节点列表，并通过内置 health-check 定时探活。配合 filter 与 exclude-filter 正则表达式，可以直接按节点名称自动切分出“香港专线”“日本原生”“低倍率下载”等动态子集合，后续机场增删节点完全无需手动维护分组。',
            ],
          },
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'proxies 静态定义与 proxy-providers 动态拉取示例',
          code: `proxies:
  - name: "🇯🇵 东京 REALITY 自建"
    type: vless
    server: jp.example.com
    port: 443
    uuid: 11111111-2222-3333-4444-555555555555
    network: tcp
    tls: true
    udp: true
    flow: xtls-rprx-vision
    servername: www.microsoft.com
    client-fingerprint: chrome
    reality-opts:
      public-key: "REPLACE_WITH_REALITY_PUBLIC_KEY"
      short-id: "1a2b3c4d"

proxy-providers:
  MainAirport:
    type: http
    url: "https://sub.example.com/api/v1/client/subscribe?token=YOUR_TOKEN"
    interval: 43200
    path: ./providers/main_airport.yaml
    health-check:
      enable: true
      url: https://www.gstatic.com/generate_204
      interval: 300`,
        },
      },
      {
        id: 'proxy-groups-scheduling',
        title: 'proxy-groups 策略组编排与故障转移逻辑',
        body: [
          '如果说 proxies 是原材料，proxy-groups 就是调度大脑。Mihomo 支持在策略组之间嵌套引用（例如主组“节点选择”的候选项里既可以放具体节点，也可以放另一个名为“自动测速”的策略组），从而搭建出既灵活又抗单点故障的路由拓扑。',
          '最常见的策略组类型包括：select（完全由用户手动点选）、url-test（定期测速并自动切换到最低延迟节点，可通过 tolerance 容差毫秒数避免频繁抖动切换）、fallback（按列表顺序优先使用第一个可用节点，仅在当前节点彻底超时时才顺延切换到下一个，稳定性高于 url-test），以及 load-balance（把请求分散到多个节点分担带宽）。在配置 load-balance 时，务必关注 strategy 参数：consistent-hashing（一致性哈希）能确保同一目标域名的请求尽量走同一个出口 IP，而 round-robin（轮询）会让每次新连接都换 IP。',
          '在现代 Mihomo 配置中，策略组还广泛结合 use、include-all 与 filter 字段实现自动化编组。例如你无需手动把五十个香港节点逐行写进 proxies 列表，只需在分组下声明 include-all: true 并配合 filter: "(?i)香港|HK|Hong Kong"，内核每次拉取新订阅时都会自动把匹配的节点归入该组。对于需要纯净家宽 IP 访问金融或 AI 服务的进阶用户，Mihomo 还支持在落地节点配置中使用 dialer-proxy 指定前置机场节点，以更清晰的链式代理写法替代旧版 relay 策略组，实现“专线高速过境 + 独享落地出口”的组合架构。',
        ],
        callout: {
          type: 'warning',
          title: '切勿对风控敏感业务使用轮询负载均衡或高频自动测速',
          text: '访问 ChatGPT、Claude、PayPal、海外网银或流媒体账号时，如果策略组采用 round-robin 负载均衡，或者 url-test 容差过小导致几分钟就跨地区跳一次节点，极易被目标平台判定为账号异常共享而触发验证甚至封号。这类业务应单独建一个 select 策略组，或使用带有固定地区过滤的 fallback 组。',
        },
      },
      {
        id: 'dns-module-deep-dive',
        title: 'dns 模块深度配置：防污染、防泄漏与防回环',
        body: [
          '在所有 Mihomo 配置报错中，超过一半都源自 dns 区块写得不合理。要让 DNS 解析既快又不把你的海外查询域名暴露给本地运营商，必须理顺五个字段之间的分工关系。',
        ],
        steps: [
          {
            num: '01',
            title: '设置 default-nameserver 作为纯 IP 引导解析器',
            detail:
              '如果你在下方使用了域名形式的 DoH/DoT 上游（如 https://dns.alidns.com/dns-query），内核必须先知道 dns.alidns.com 的 IP 才能连上去。default-nameserver 只能填写纯 IP（如 223.5.5.5、119.29.29.29），专门用于解开上游 DNS 自身的域名。',
          },
          {
            num: '02',
            title: '配置 proxy-server-nameserver 防止节点域名解析死循环',
            detail:
              '机场节点地址通常是域名（如 hk01.airport.com）。专门指定 proxy-server-nameserver 使用国内可靠 DNS 解析节点服务器本身，避免出现“想连节点却要先走节点解析域名”的鸡生蛋死循环。',
          },
          {
            num: '03',
            title: '开启 enhanced-mode: fake-ip 并维护 fake-ip-filter',
            detail:
              '使用 Fake-IP 模式能消除大部分海外域名的本地解析等待；同时把局域网后缀（*.lan、*.local）、NTP 时间服务器与常见游戏/语音连通域名写入 fake-ip-filter，保证兼容性。',
          },
          {
            num: '04',
            title: '利用 nameserver-policy 实现按域精准分流解析',
            detail:
              '通过 nameserver-policy 把 geosite:cn 指向国内 DoH，把海外域名或默认查询交给远端防污染 DoH，确保国内网站拿到就近 CDN 节点，海外网站不经本地 ISP 递归服务器。',
          },
          {
            num: '05',
            title: '启用 respect-rules 与 sniffer 协同校验',
            detail:
              '配合 sniffer 嗅探 TLS/HTTP/QUIC 域名并开启 override-destination，即使某些客户端硬编码了第三方 IP 直连，也能被精准还原域名并走正确的代理策略。',
          },
        ],
        codeBlock: {
          lang: 'yaml',
          title: '生产级 Mihomo DNS 与 Sniffer 协同配置片段',
          code: `dns:
  enable: true
  listen: 0.0.0.0:1053
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  respect-rules: true
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  proxy-server-nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  nameserver:
    - https://dns.cloudflare.com/dns-query
    - https://dns.google/dns-query
  nameserver-policy:
    "geosite:cn,private":
      - https://dns.alidns.com/dns-query
      - https://doh.pub/dns-query
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "+.stun.*.*"
    - "time.*.com"
    - "ntp.*.com"

sniffer:
  enable: true
  override-destination: true
  sniff:
    HTTP:
      ports: [80, 8080-8880]
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443, 8443]`,
        },
      },
      {
        id: 'rules-and-rule-providers',
        title: 'rules 匹配优先级、no-resolve 与 MATCH 兜底策略',
        body: [
          'rules 列表严格遵循“自上而下、首次命中即短路”的执行原则。也就是说，排在第一行的规则拥有最高裁判权，一旦匹配成功，内核立刻按该行指定的目标策略组（或 DIRECT / REJECT）转发，后面的数万条规则不会再被检查。因此合理的排布顺序通常是：最顶部放广告拦截（REJECT）与私有内网直连，中段放特定应用进程（PROCESS-NAME）与精准域名规则（DOMAIN / DOMAIN-SUFFIX / RULE-SET），靠下段放 IP 类规则（IP-CIDR / GEOIP），最后一行必须是唯一的 MATCH 兜底规则。',
          '编写 IP 类规则时有一个极易被忽略的细节：对于不希望触发额外本地 DNS 查询的纯 IP 网段规则（例如局域网网段或已知海外 IP 段），应当在末尾加上 no-resolve 修饰符（如 IP-CIDR,192.168.0.0/16,DIRECT,no-resolve）。否则，只要前面所有域名规则都没命中，内核碰到不带 no-resolve 的 IP 规则时，就不得不强行对域名发起一次 DNS 解析来比对 IP，既拖慢速度又可能引发 DNS 泄漏。',
          '关于最底部的 MATCH 兜底策略，社区存在“白名单模式（MATCH 走代理）”与“黑名单模式（MATCH 走直连）”两条路线。白名单模式把已知国内域名与国内 IP 放行直连，其余未知海外站点全部自动走代理，省心且覆盖率高；黑名单模式只把明确列出的海外站点送入代理，其余全部直连，更省流量但遇到冷门新网站时需要手动补规则。现代机场订阅绝大多数默认采用白名单模式。同时，当规则规模膨胀到上万条时，建议借助 rule-providers 按 behavior（domain、ipcidr 或 classical）拆分远程规则集，并优先拉取 format: mrs 的二进制版本，让规则既能定期自动同步上游更新，又不会拖慢客户端启动速度。',
        ],
        callout: {
          type: 'tip',
          title: 'YAML 缩进与 Tab 字符是配置报错的头号元凶',
          text: 'YAML 严格规定只能使用半角空格（通常为 2 个空格）表示层级缩进，任何地方混入一个 Tab 制表符、中文全角冒号或缺少冒号后的空格，都会导致整份配置无法加载。手动修改后，建议在支持 YAML 语法高亮的编辑器（如 VS Code）中查看红线报错，或直接使用 mihomo -t 命令预检。',
        },
      },
    ],
    comparisonTable: {
      caption: 'Mihomo 五大策略组（proxy-groups）调度机制与适用场景对比',
      headers: ['策略组类型', '节点选择机制', '断线自动恢复', 'IP 稳定性', '典型使用场景'],
      rows: [
        ['select', '完全由用户手动指定', '否，需人工切换', '最高（完全固定）', '主力出口总控、AI 与流媒体锁区'],
        ['url-test', '定时测速并自动切至最低延迟', '是，自动剔除超时', '中等（受 tolerance 影响）', '追求网页秒开的日常自动选线组'],
        ['fallback', '按序优先首位可用节点，故障顺延', '是，主节点挂掉自动切备', '高（非故障不切）', '兼顾低抖动与高可用的办公主力组'],
        ['load-balance', '按哈希或轮询分散请求到多节点', '是，跳过异常节点', '低至中（取决于哈希策略）', '多线程下载、爬虫或分散单节点限速'],
        ['relay (或 dialer-proxy)', '多跳链式转发（入口→落地）', '依赖各级节点健康度', '高（出口固定为末跳）', '机场专线中转叠加自建静态住宅 IP'],
      ],
    },
    prosCons: {
      pros: [
        '结构层次清晰，五大模块职责边界明确，既能快速排错也便于版本化管理',
        'proxy-providers 与 rule-providers 机制让节点池与规则库独立更新，极大降低维护成本',
        '支持 Fake-IP、nameserver-policy 与 Sniffer 深度联动，能把 DNS 泄漏风险压到最低',
        '策略组支持多层嵌套与正则过滤，一套配置即可同时满足办公直连、流媒体解锁与 AI 锁区',
      ],
      cons: [
        'YAML 对空格缩进与特殊字符转义非常敏感，手工编辑稍有不慎即触发整份配置加载失败',
        'dns 模块字段繁多且相互制约，错误混用 fallback 与 nameserver-policy 反而容易引起解析缓慢',
      ],
    },
    scenarios: [
      {
        title: '排查“为什么某个国内软件走了代理”',
        desc: '按 rules 自上而下的短路原则，检查该软件域名是否未命中前置直连规则集，或直接在 rules 顶部补一条 PROCESS-NAME 进程直连条目。',
      },
      {
        title: '为 AI 与海外账号搭建零跳 IP 专用组',
        desc: '在 proxy-groups 中用 filter 正则仅筛选日本或美国原生节点，类型设为 select 或 fallback，避免自动测速频繁跨区切出口触发风控。',
      },
      {
        title: '多机场订阅整合为一套统一配置',
        desc: '通过 proxy-providers 同时挂载两家机场的订阅链接，再由自定义规则集与策略组统一调度，告别在多个客户端配置文件间来回切换。',
      },
    ],
    relatedFaqIds: ['faq-60', 'faq-54', 'faq-45'],
    relatedArticleUrls: [
      { label: 'Mihomo 内核基础知识与演进原理', href: '/knowledge/clients/mihomo-core-basics/' },
      { label: 'Clash Verge Rev 订阅导入与覆写脚本教程', href: '/knowledge/clients/clash-verge-rev-subscription/' },
      { label: '代理规则与分流语法全面指南', href: '/knowledge/subscribe/what-are-proxy-rules/' },
      { label: 'DNS 异常与网页打不开排查手册', href: '/knowledge/troubleshooting/dns-error-troubleshooting/' },
    ],
    sources: [
      'MetaCubeX Mihomo 官方配置字段参考手册',
      'YAML 1.2 规范与常见配置校验排错实践',
    ],
  },

  // =========================================================================
  // KB-C06: Shadowrocket 基础使用教程
  // =========================================================================
  {
    slug: 'shadowrocket-basics',
    categorySlug: 'clients',
    url: '/knowledge/clients/shadowrocket-basics/',
    code: 'KB-C06',
    categoryName: '第三方客户端教程',
    title: 'Shadowrocket基础使用教程：iOS 代理模式、分流规则与连通性设置',
    seoTitle: 'Shadowrocket小火箭使用教程：外区下载安全、路由模式、测速与分流配置 | 机场SSR',
    metaDescription:
      '全面讲解 iOS 端 Shadowrocket（小火箭）的正版获取安全红线、配置/代理/直连/场景四种全局路由模式、TCPing 与 HTTP 测速差异、分流规则与按需保活设置。',
    subtitle:
      '从外区 App Store 安全下载到日常路由切换、连通性测试与后台保活，帮 iPhone/iPad 用户避开锁机风险与常见误配。',
    primaryKeyword: 'Shadowrocket使用教程',
    secondaryKeywords: [
      '小火箭使用教程',
      'Shadowrocket全局路由模式',
      'Shadowrocket连通性测试',
      'Shadowrocket分流规则',
      'iOS小火箭下载安全',
    ],
    searchIntent: 'iOS 用户希望安全安装并掌握 Shadowrocket 的日常核心设置，弄清路由模式切换、延迟测速、分流不生效与断连保活等实操要点。',
    updatedAt: '2026-04-18',
    readTime: '14 分钟',
    author: '机场SSR技术编辑部',
    featured: true,
    popular: true,
    layoutKind: 'client',
    entities: [
      { label: '适用平台', value: 'iOS / iPadOS（亦兼容 Apple Silicon Mac）' },
      { label: '官方开发商', value: 'Shadow Launch Technology Limited' },
      { label: '核心路由模式', value: '配置 / 代理 / 直连 / 场景' },
      { label: '支持协议', value: 'SS、SSR、VMess、VLESS、REALITY、Trojan、Hysteria2、TUIC、WireGuard' },
    ],
    sections: [
      {
        id: 'app-store-and-first-launch',
        title: '正版获取红线、外区 Apple ID 规范与首次授权',
        body: [
          'Shadowrocket（中文社区俗称“小火箭”）是 iOS 生态中装机量最高、协议跟进最快的老牌网络工具，售价约 2.99 美元（一次性买断，无内购订阅）。由于中国大陆区 App Store 已下架该应用，用户需要借助美区、港区、台区或日区等非大陆区 Apple ID 购买下载。搜索时务必核对开发者名称为 Shadow Launch Technology Limited，图标为纯蓝底色居中白色火箭，切勿被商店里名字相近、采用高价周订阅扣费的山寨应用误导。',
          '安装完毕后首次点击顶部连接开关时，iOS 系统会弹出“Shadowrocket 想添加 VPN 配置”的权限提示。这是苹果 NetworkExtension 框架的正常安全流程——只有授予该权限，应用才能在系统底层创建本地虚拟隧道接管流量。点击“允许”并输入锁屏密码或通过 Face ID 验证后，顶部状态栏即会出现 VPN 标识。',
        ],
        callout: {
          type: 'warning',
          title: '严禁在系统“设置 → iCloud”中登录来路不明的共享 Apple ID',
          text: '如果临时借用他人提供的外区账号下载应用，绝对只能在桌面蓝色的 App Store 应用内右上角头像处退出并登录，下载完成后立刻切回自己的国区账号。切勿在系统“设置”顶部的 Apple ID / iCloud 处登录陌生共享账号！一旦对方开启“查找我的 iPhone”并远程标记丢失模式，你的设备会被直接锁死勒索，数据与硬件都面临极大风险。最稳妥的方案是自己注册一个美区 Apple ID 并通过正规礼品卡购入正版。',
        },
      },
      {
        id: 'four-routing-modes',
        title: '全局路由四种模式详解：配置、代理、直连与场景',
        body: [
          '进入 Shadowrocket 首页，在顶部连接开关下方最关键的一栏就是“全局路由”。许多 iOS 新手抱怨“连上小火箭后微信图片发不出去、淘宝加载变慢”或者“开了开关却打不开外网”，十有八九是因为这里的全局路由模式选错了。理解这四个选项的边界，是顺手使用小火箭的第一步。',
        ],
        subsections: [
          {
            id: 'mode-config-primary',
            title: '“配置”模式：日常 95% 场景的首选主力',
            body: [
              '选择“配置”时，Shadowrocket 会严格按照当前激活的 .conf 规则文件执行智能分流：国内主流网站、支付、微信与国内 IP 段直接走本地宽带或 5G 网络；海外受限域名与需要加速的服务自动转发给当前选中的节点；广告追踪域名则按规则拒绝。既保证国内 App 零延迟，又能大幅节省机场流量。',
            ],
          },
          {
            id: 'mode-proxy-and-direct',
            title: '“代理”与“直连”模式：应急排障与特殊需求边界',
            body: [
              '“代理”模式等价于桌面端的全局代理，无视一切分流规则，把手机上所有 App 的流量统统塞进远端节点。它适合遇到冷门海外 App 未被规则收录时临时救急，或者需要测试节点真实全局出口 IP 时使用；用完后记得切回“配置”，否则刷国内短视频会飞速消耗付费流量。而“直连”模式则保持 VPN 通道开启但不经过任何代理节点，主要用于快速排查某个网站打不开究竟是节点问题还是手机网络本身故障。',
            ],
          },
          {
            id: 'mode-scene-automation',
            title: '“场景”模式：按 Wi-Fi 与蜂窝网络自动切换',
            body: [
              '如果你家里已经部署了旁路由或软路由代理，回到家连上家庭 Wi-Fi 时希望手机自动直连，出门切到 5G 蜂窝网络或公司 Wi-Fi 时又自动走小火箭规则，就可以使用“场景”模式。在“设置 → 场景”里为家庭 Wi-Fi 的 SSID 绑定“直连”策略，为蜂窝网络绑定“配置”策略，即可实现无感自动切换。',
            ],
          },
        ],
        steps: [
          {
            num: '01',
            title: '点击首页“全局路由”一行进入模式列表',
            detail:
              '在 Shadowrocket 首页顶部开关下方找到“全局路由”，点开后可以看到配置、代理、直连、场景四个选项。',
          },
          {
            num: '02',
            title: '日常使用点选“配置”并核对当前规则文件',
            detail:
              '勾选“配置”后，切到底部第二个“配置”标签页，确认“本地文件”下有一份带橙色圆点高亮的 .conf 规则文件（如 default.conf 或机场/社区分流规则）。',
          },
          {
            num: '03',
            title: '核对首页单节点选中状态',
            detail:
              '回到首页，点击任意一个目标节点行，节点左侧会出现黄色圆点，表示当前代理出口已指向该服务器。',
          },
          {
            num: '04',
            title: '打开顶部主开关并观察状态栏 VPN 图标',
            detail:
              '拨动右上角连接开关，待按钮变蓝且页面顶部出现延迟与连接状态提示，即表示规则分流已正式接管系统网络。',
          },
        ],
      },
      {
        id: 'connectivity-test-and-node-selection',
        title: '连通性测试、延迟测速方式与节点筛选实务',
        body: [
          'Shadowrocket 首页的“连通性测试”按钮是筛选可用节点的核心工具，但不少用户常常困惑：“为什么测试出来一堆绿色的 40ms 节点，点上去却连网页都打不开？”原因出在测试方法（Method）的差异上。',
          '在“设置 → 延迟测试方法”中，小火箭提供 TCP 与 CONNECT（HTTP/HTTPS）两种主流探测方式。TCP 测速只测量你的手机到机场入口中转服务器建立 TCP 三次握手的时间——哪怕后面的海外落地机已经宕机或被目标网站封锁，只要国内中转入口还活着，TCP 测速依然会显示极低的绿色延迟。而 CONNECT 测速会真正穿过代理隧道，请求设定的海外测试 URL（如 generate_204）并等待远端返回状态码，耗时虽然数值上比 TCP 高一些，但能真实反映整条链路“能不能通外网”。日常强烈建议将延迟测试方法设为 CONNECT。',
        ],
        codeBlock: {
          lang: 'ini',
          title: 'Shadowrocket 常用 [General] 基础参数与测速配置参考',
          code: `[General]
# 跳过代理的局域网与常见本地保留网段，避免影响 AirDrop 与路由器管理
bypass-system = true
skip-proxy = 192.168.0.0/16, 10.0.0.0/8, 172.16.0.0/12, localhost, *.local
bypass-tun = 10.0.0.0/8, 100.64.0.0/10, 127.0.0.0/8, 169.254.0.0/16, 172.16.0.0/12, 192.168.0.0/16

# 启用 DNS 并发查询与 IPv6 控制（部分运营商蜂窝网络关闭 IPv6 更稳）
dns-server = https://doh.pub/dns-query, https://dns.alidns.com/dns-query
ipv6 = false

# 建议在“设置 -> 延迟测试方法”选择 CONNECT，测试 URL 设为：
# http://cp.cloudflare.com/generate_204 或 http://www.gstatic.com/generate_204`,
        },
      },
      {
        id: 'rules-and-dns-tuning',
        title: '分流规则管理、单条纠偏与 DNS 优化技巧',
        body: [
          '底部“配置”标签页集中管理着 Shadowrocket 的所有分流规则文件。默认的 default.conf 规则覆盖面较为基础，对于国内新出现的 App 或细分海外流媒体支持有限。你可以点击右上角加号导入维护活跃的开源分流规则（如黑名单精简版或白名单增强版），点击对应文件后选择“使用配置”即可生效。',
          '如果在使用过程中发现某个特定网站或公司业务域名分流不合心意，不必重写整套规则：直接点开当前生效规则文件右侧的感叹号图标，进入“规则”列表，点击右上角加号即可手工插入一条高优先级规则——例如类型选 DOMAIN-SUFFIX、目标策略选 DIRECT（直连）或 PROXY（代理），保存后立即生效。此外，当遇到蜂窝数据下打开网页前几秒总是卡顿、但连上 Wi-Fi 就秒开时，可以尝试在“设置 → 隧道”或配置通用项中关闭 IPv6，并把 DNS 覆写设为国内加密 DoH，往往立竿见影。',
          '在“配置”页面的下方还能看到“模块（Modules）”入口，它类似于桌面端的轻量级覆写插件，允许你在不破坏主规则文件的前提下，按需挂载第三方 .sgmodule 模块来实现特定站点的重定向或广告屏蔽。需要特别提醒的是，部分去广告模块会要求开启 HTTPS 解密（MITM）并安装本地自签根证书——除非你完全读懂模块源码且确有刚需，否则日常普通用户尽量保持 HTTPS 解密关闭，切勿随意导入来源不明的重写脚本，避免破坏银行、支付类应用原有的端到端 TLS 安全校验。',
        ],
        callout: {
          type: 'tip',
          title: '分流规则不生效时的三步快速核查',
          text: '第一，回首页确认“全局路由”处于“配置”而非“代理”；第二，检查当前规则文件的最后一条 FINAL 兜底策略是 PROXY 还是 DIRECT；第三，打开“设置 → 代理 → 兼容模式”或重启一次顶部主开关，清空 iOS 系统残留的旧 DNS 缓存。',
        },
      },
      {
        id: 'ios-background-and-battery',
        title: 'iOS 按需连接、局域网兼容与后台省电实践',
        body: [
          '受限于 iOS 严格的内存回收机制，手机锁屏一段时间或在 Wi-Fi 与 5G 之间切换时，VPN 通道偶尔会被系统挂起断开。想要实现接近无感的常驻体验，可以进入“设置 → 按需连接”，打开“按需连接”总开关并保留默认的通用连接规则，这样只要手机恢复网络活动，系统会自动拉起隧道，无需每次解锁后重新进 App 手动重连。',
          '在局域网协同方面，如果你经常使用隔空投送（AirDrop）、CarPlay 无线车载投屏、智能家居配网或局域网 NAS 访问，建议在“设置 → 隧道”中确认“包括所有网络”处于关闭状态，且规则的 bypass-tun 已完整放行 192.168.0.0/16 与 10.0.0.0/8 网段。至于耗电控制，平时不要开启“设置 → 日志”中的完整抓包/请求日志记录，并在“设置 → 订阅”中关闭“打开时更新”，改为按需手动下拉刷新订阅，既能减少后台频繁唤醒，也能避免在弱网下自动更新把节点列表刷空。日常高频切换开关时，还可以将 Shadowrocket 的桌面小组件添加到负一屏或锁屏界面，甚至配合 iOS“快捷指令”设定打开特定海外 App 时自动连接、退出后自动断开，兼顾顺手体验与续航表现。',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Shadowrocket 四种全局路由模式行为差异与适用情境对比',
      headers: ['全局路由模式', '流量分流方式', '国内应用速度', '机场流量消耗', '推荐适用情境'],
      rows: [
        ['配置 (Config)', '按 .conf 规则智能分流', '本地直连，极快', '仅海外流量计费，最省', '日常 95% 以上时间的主力默认模式'],
        ['代理 (Proxy)', '全部流量强制走选定节点', '绕远路，明显变慢', '全部流量计费，消耗快', '临时访问冷门海外站点或测试出口 IP'],
        ['直连 (Direct)', '全部流量绕过节点直出', '本地直连，极快', '不消耗机场流量', '排查故障原因、临时关闭代理而不撤隧道'],
        ['场景 (Scene)', '按 Wi-Fi SSID/蜂窝自动切换策略', '视当前场景策略而定', '按需最优控制', '家中有软路由、出门需自动开代理的用户'],
      ],
    },
    prosCons: {
      pros: [
        '原生深度适配 iOS NetworkExtension，体积小巧、后台常驻稳定且协议支持极其全面',
        '支持订阅链接扫码导入、一键导入与多套 .conf 分流规则随时切换，上手门槛低',
        '内置 CONNECT 真实连通性测速、场景自动化与按需连接，兼顾移动网络稳定性与省电',
        '一次性买断制且长期持续维护，及时跟进 REALITY、Hysteria2、TUIC 等前沿协议',
      ],
      cons: [
        '需通过非中国大陆区 App Store 购买下载，对没有外区 Apple ID 的纯新手存在初始门槛',
        '界面偏传统工具风格，部分高级隧道与 DNS 开关藏在较深层菜单中，需要配合文档理解',
      ],
    },
    scenarios: [
      {
        title: '日常通勤 5G 与公司 Wi-Fi 频繁切换',
        desc: '将全局路由设为“配置”，开启“按需连接”与 CONNECT 测速，挑选支持 Hysteria2 或低延迟中转节点，地铁进出站网络抖动后可自动恢复。',
      },
      {
        title: '家中已有软路由、外出需要自动接管',
        desc: '将全局路由切为“场景”，把家庭 Wi-Fi 名称设为“直连”，蜂窝数据设为“配置”，进门自动交由软路由接管、出门无缝切回手机端分流。',
      },
      {
        title: '遇到冷门海外 App 登录转圈',
        desc: '临时把全局路由从“配置”切到“代理”完成登录验证，随后切回“配置”并在规则页把该服务域名手动补充为 PROXY，一劳永逸。',
      },
    ],
    relatedFaqIds: ['faq-62', 'faq-63', 'faq-65', 'faq-66'],
    relatedArticleUrls: [
      { label: 'Shadowrocket 订阅导入与节点更新专题教程', href: '/knowledge/clients/shadowrocket-subscription-import/' },
      { label: 'Shadowrocket 客户端详情与常见问题', href: '/knowledge/clients/shadowrocket-subscription-import/' },
      { label: '机场订阅机制与安全使用规范', href: '/articles/ssr-subscription-guide/' },
      { label: '节点连接失败与超时系统排查指南', href: '/knowledge/troubleshooting/node-connection-failed/' },
    ],
    sources: [
      'Shadowrocket 官方文档与 App Store 版本更新说明',
      'Apple NetworkExtension VPN 按需连接机制参考',
    ],
  },
];
