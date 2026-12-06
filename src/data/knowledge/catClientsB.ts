import type { KnowledgeArticle } from './types';

export const catClientsArticlesB: KnowledgeArticle[] = [
  {
    slug: 'shadowrocket-subscription-import',
    categorySlug: 'clients',
    url: '/knowledge/clients/shadowrocket-subscription-import/',
    code: 'KB-C07',
    categoryName: '第三方客户端教程',
    title: 'Shadowrocket订阅导入教程：一键导入、手动添加与定时刷新配置',
    seoTitle: 'Shadowrocket订阅导入教程 - 小火箭一键导入、手动添加与自动更新配置 | 机场SSR',
    metaDescription:
      '详解 iOS 端 Shadowrocket（小火箭）订阅导入全流程，包含 Safari 一键唤醒导入、手动粘贴 Subscribe 类型链接、二维码扫描、打开时自动刷新及本地分流规则配置要点。',
    subtitle: '掌握小火箭从订阅链接拉取、节点测速分组到定时刷新与规则维护的完整移动端配置流程',
    primaryKeyword: 'Shadowrocket订阅导入',
    secondaryKeywords: ['小火箭订阅教程', 'Shadowrocket自动更新订阅', 'iOS小火箭配置', 'Shadowrocket分流规则'],
    searchIntent: '操作教程与故障预防：指导 iOS 用户正确导入机场订阅并开启自动刷新，避免节点过期断连',
    updatedAt: '2026-04-12',
    readTime: '9 分钟',
    author: '机场SSR 客户端工程组',
    popular: true,
    layoutKind: 'client',
    entities: [
      { label: '目标客户端', value: 'Shadowrocket（俗称小火箭，iOS / iPadOS / visionOS）' },
      { label: '支持订阅格式', value: 'Base64 通用节点串、SIP008 JSON、Clash YAML 子集与专属 URI' },
      { label: '核心配置项', value: 'Subscribe 类型节点组、自动后台更新、本地 .conf 分流模块' },
      { label: '系统依赖', value: 'iOS Network Extension 个人 VPN 配置描述文件' },
    ],
    sections: [
      {
        id: 'sr-import-overview',
        title: '为什么小火箭的订阅管理方式与桌面端客户端不同',
        body: [
          '在 iOS 生态中，Shadowrocket（小火箭）之所以长期稳居装机量榜首，核心在于它用极低内存开销兼容了从 Shadowsocks、VMess、VLESS（含 REALITY）到 Trojan、Hysteria2 等几乎所有主流代理协议。与桌面端 Clash Verge Rev 将“节点列表”和“分流规则”打包在同一个 YAML 文件不同，Shadowrocket 默认把“服务器订阅”与“本地配置（.conf）”拆分成两条独立轨道：订阅只负责同步节点参数，而国内直连、广告屏蔽与流媒体分流则由“配置”页面挂载的规则文件独立控制。',
          '这种解耦架构带来了显著好处：即便你同时购买了两家不同机场的套餐，也可以把两条订阅链接并列导入首页，既不会像单一 Clash 配置文件那样互相覆盖，又能共享同一套本地分流规则。不过，刚从电脑端迁移过来的新手往往容易忽略这一差异——如果只导入了订阅却忘了把全局路由切到“配置”，就会发现微信和国内网银也走了境外节点，导致延迟飙升和流量白白消耗。',
        ],
        callout: {
          type: 'tip',
          title: '导入前的两项准备工作',
          text: '在开始操作前，请先确认 App Store 已安装正版 Shadowrocket（版本号建议保持在 2.2.50 以上以完整支持 VLESS REALITY 与 Hysteria2），并从机场用户面板的“订阅中心”复制通用订阅链接或专用小火箭链接。切勿使用来路不明的共享 Apple ID 在系统设置里登录 iCloud，仅在 App Store 内切换即可。',
        },
      },
      {
        id: 'sr-three-import-methods',
        title: '三种 Shadowrocket 订阅导入方式详解',
        body: [
          '不同机场面板提供的导流入口略有差异，但归根结底都落脚在三种导入路径：URL Scheme 一键唤醒、手动新建 Subscribe 订阅以及扫码导入。日常推荐优先使用手动粘贴，因为它可以让你第一时间核对订阅域名、自定义备注名称，并顺手核查是否带有多余的换行符或空格。',
        ],
        steps: [
          {
            num: '01',
            title: '复制机场通用订阅链接',
            detail:
              '在 Safari 中登录机场用户中心，进入“仪表盘”或“一键订阅”区域，点击“复制订阅地址”。如果面板细分了“通用订阅（Base64）”和“Shadowrocket 专用”，优先选前者或后者均可，但不要复制仅限 Clash 使用且强制校验 User-Agent 的纯规则链接。',
          },
          {
            num: '02',
            title: '打开小火箭并新建订阅条目',
            detail:
              '启动 Shadowrocket，点击首页右上角的“+”号进入添加节点界面；点击第一行的“类型（Type）”，将默认的 Shadowsocks 切换为最底部的“Subscribe”。',
          },
          {
            num: '03',
            title: '粘贴链接并填写清晰备注',
            detail:
              '在 URL 栏粘贴刚才复制的订阅地址，建议在“备注（Remark）”栏填写“机场名+套餐周期”（例如“主力机场-月付200G”），方便后续多订阅并存时快速折叠与区分。确认无误后点击右上角“完成”。',
          },
          {
            num: '04',
            title: '等待拉取并执行连通性测试',
            detail:
              '返回首页后，小火箭会自动向订阅服务器发起 HTTPS 请求并展开所有节点。若列表为空，可向左滑动订阅标题栏点击“更新”。节点加载完成后，点击首页的“连通性测试”观察各地区延迟毫秒数。',
          },
        ],
        subsections: [
          {
            id: 'sr-one-click-scheme',
            title: 'Safari 一键导入的底层机制与常见拦截',
            body: [
              '机场面板里的“一键导入 Shadowrocket”按钮本质上是一段以 shadowrocket://add/sub:// 开头的自定义 URL Scheme，后接经过 Base64 编码的订阅地址与备注参数。在 iOS 原生 Safari 浏览器中点击该按钮时，系统会弹出“在 Shadowrocket 中打开？”确认框，点选允许即可直接完成拉取。',
              '但如果你是在微信、Telegram 内置浏览器或某些第三方壳浏览器里点击一键导入，系统出于安全沙盒限制常常会静默拦截 URL Scheme，导致页面毫无反应或跳转到空白页。遇到这种情况不必反复尝试，直接点右上角“在 Safari 中打开”或者退回手动复制链接粘贴即可秒解。',
            ],
          },
          {
            id: 'sr-qrcode-import',
            title: '电脑看面板、手机扫码导入的高效做法',
            body: [
              '当你习惯在电脑上管理机场账单和重置订阅时，用手机输入长串随机 Token 既麻烦又容易出错。此时可以直接在电脑端面板展开“订阅二维码”，再点击 Shadowrocket 首页左上角的扫描图标对准屏幕。扫码不仅支持单节点 URI，同样能识别包含完整 sub:// 前缀的订阅集合；唯一要注意的是，扫描后应立刻检查该条目是否被识别为 Subscribe 订阅组，而非单条静态节点，否则后续机场更换落地 IP 时无法自动同步。',
            ],
          },
        ],
        codeBlock: {
          lang: 'text',
          title: 'Shadowrocket 一键唤醒 URL Scheme 结构示例',
          code: `# 原始订阅地址：https://sub.example.com/api/v1/client/subscribe?token=abc123def456
# 对原始地址执行 URL-Safe Base64 编码后拼接备注参数：
shadowrocket://add/sub://aHR0cHM6Ly9zdWIuZXhhbXBsZS5jb20vYXBpL3YxL2NsaWVudC9zdWJzY3JpYmU_dG9rZW49YWJjMTIzZGVmNDU2?remark=%E4%B8%BB%E5%8A%9B%E6%9C%BA%E5%9C%BA`,
        },
      },
      {
        id: 'sr-auto-refresh-and-routing',
        title: '定时刷新、连通性测试与全局路由最佳实践',
        body: [
          '机场节点并非一成不变，遇到晚高峰入口维护、中转机房切换或落地解锁更换时，旧配置里的端口和 IP 就会失效。如果每次都要手动左滑更新订阅，使用体验会大打折扣。Shadowrocket 在“设置 → 订阅”中提供了精细的自动化开关，合理开启后几乎可以做到无感维护。',
        ],
        subsections: [
          {
            id: 'sr-auto-update-settings',
            title: '订阅自动更新与流量信息展示设置',
            body: [
              '进入底栏“设置”找到“订阅”菜单，强烈建议将“打开时更新”和“自动后台更新”同时开启，并将刷新间隔设为 24 小时。需要注意，“自动后台更新”依赖 iOS 的后台 App 刷新调度机制，如果你在系统设置里开启了低电量模式或禁用了小火箭的后台刷新权限，定时任务会被系统延后执行，因此“打开时更新”是最稳妥的兜底策略。',
              '此外，勾选“按 Ping 排序”或“保留展开状态”可以让首页结构保持整洁；如果订阅服务器在 HTTP 响应头中返回了 Subscription-Userinfo 字段，小火箭会自动在订阅折叠栏下方显示已用流量、总配额以及套餐到期日期，省去频繁登录网页后台的麻烦。',
            ],
          },
          {
            id: 'sr-routing-and-ping',
            title: '全局路由模式与延迟测试方法修正',
            body: [
              '首页中部的“全局路由”决定了所有流量的走向：日常使用务必选择“配置（Config）”，这样小火箭才会调用本地 .conf 分流规则，将国内网站直连、境外流量送入代理。“代理”模式会强制接管全部连接，适合临时排查规则问题；“场景”模式则能按 Wi-Fi SSID 或蜂窝网络自动切换策略。',
              '很多用户发现小火箭默认测试延迟全是“超时”，但实际打开网页却飞快。这是因为默认“延迟测试方法”为 TCP Ping，部分启用了 CDN 或中转防火墙的入口会丢弃裸 TCP 握手探针。只需进入“设置 → 延迟测试方法”，将其从 TCP 改为 CONNECT（HTTP/HTTPS 真实握手测速），测出的毫秒数不仅准确，还能直接剔除假通的僵尸节点。',
            ],
          },
        ],
        callout: {
          type: 'warning',
          title: '切勿在开启代理时随意切换未知远程 .conf 规则',
          text: 'Shadowrocket 的“配置”页允许通过 URL 下载远程分流文件，但部分非官方规则文件内嵌了 MITM 解密证书或劫持重定向规则。日常使用建议优先选择内置 default.conf，或仅从开源社区高星仓库（如 Blackmatrix7、ACL4SSR 衍生维护版）获取纯分流规则，并定期检查重写（Rewrite）开关是否处于关闭状态。',
        },
      },
      {
        id: 'sr-troubleshooting-import',
        title: '订阅导入失败与节点无法刷新的常见排查',
        body: [
          '当点击更新订阅弹出“无效的订阅链接”、“SSL 错误”或列表持续空白时，通常不必卸载重装，可以沿着网络连通性、协议参数与订阅地址三个层面快速定位。',
          '首先检查当前是否处于旧代理连接状态：如果你正连着一个已经失效的节点去拉取新订阅，请求会被卡死在死节点里，此时请先断开首页顶部的连接开关，在直连网络下点击更新；如果机场订阅域名本身在直连环境下遭到阻断，则需要开启机场提供的“备用订阅域名”或借助临时可用节点完成拉取。',
          '其次核查系统时间与版本兼容性。iOS 系统时间若手动调偏超过 90 秒，VMess 鉴权与 TLS 证书校验都会直接失败，请确保“设置 → 通用 → 日期与时间”开启自动设置。若导入后只能看到部分节点，极有可能是机场已将主力节点升级为 VLESS REALITY 或 AnyTLS，而手上的小火箭仍是两年前的老版本，更新到最新版本后重新刷新订阅即可全部显现。',
          '最后，如果同一条订阅里塞进了上百个用不到的冷门国家节点，可以在首页长按该订阅栏进入编辑页面，在“过滤（Filter）”栏填写正则关键词（例如只保留香港、日本、新加坡与美国节点），或者开启“按地区分组”来缩短翻找时间。需要更换新手机时，提前在“设置 → iCloud”中同步配置，新机登录同一 Apple ID 后即可直接拉回全部订阅与自定义规则，无需重新逐条录入。',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Shadowrocket 三种订阅导入方式特点与适用场景对比',
      headers: ['导入方式', '操作耗时', '出错概率', '能否自定备注', '最适合的使用场景'],
      rows: [
        ['Safari 一键导入', '约 5 秒', '中（易被微信/内置浏览器拦截）', '自动带入，事后可改', '纯手机端操作且使用原生 Safari 登录面板'],
        ['手动新建 Subscribe', '约 15 秒', '低（可肉眼核对域名与空格）', '导入时即可自定义', '多机场管理、排障或一键按钮失效时的通用方案'],
        ['摄像头扫描二维码', '约 8 秒', '极低（免跨设备传链接）', '视二维码参数而定', '电脑浏览器开着面板、手边直接用 iPhone 扫码'],
      ],
    },
    prosCons: {
      pros: [
        '节点订阅与本地分流规则彻底分离，支持同时挂载多个机场订阅且互不覆盖',
        '协议兼容面极广，新协议（REALITY、Hysteria2、TUIC）跟进速度快，内存占用低',
        '支持在订阅折叠栏直接展示剩余流量与到期日，并提供打开时自动刷新机制',
      ],
      cons: [
        '属于美区/外区付费应用（2.99 美元），国区 App Store 无法直接检索下载',
        '原生默认规则偏简略，若不更换或补充远程 .conf 分流规则，容易出现流媒体误判',
        '对 Clash 复杂策略组（如多层嵌套 url-test 与自定义脚本）无法做到百分之百还原',
      ],
    },
    scenarios: [
      {
        title: '双机场主备共存的通勤族',
        desc: '将两条机场订阅分别命名为“主力专线”和“备用按量”，开启“打开时更新”并共用同一套分流配置，地铁切网断流时一键换线。',
      },
      {
        title: '刚换新 iPhone 的迁移用户',
        desc: '直接开启小火箭自带的 iCloud 同步功能，或用旧机导出订阅二维码让新机扫码，两分钟内即可还原全部节点与规则。',
      },
      {
        title: '需要精准排除公司内网的办公人员',
        desc: '在“配置 → 编辑纯文本”的 [General] 段落中将公司内网域名加入 bypass-system 与 skip-proxy，避免影响 OA 与企业微信。',
      },
    ],
    relatedFaqIds: ['faq-62', 'faq-64', 'faq-67'],
    relatedArticleUrls: [
      { label: 'iOS 代理客户端配置知识与权限说明', href: '/knowledge/clients/ios-proxy-client-guide/' },
      { label: '不同客户端订阅兼容性对照', href: '/knowledge/clients/client-subscription-compatibility/' },
      { label: '什么是订阅转换与隐私边界', href: '/knowledge/subscribe/what-is-subscription-converter/' },
      { label: 'Clash Verge Rev 订阅导入教程', href: '/knowledge/clients/clash-verge-rev-subscription/' },
    ],
    sources: [
      'Apple Developer Documentation: NEPacketTunnelProvider Network Extension',
      'Shadowrocket Official App Store Release Notes & Configuration Manual',
      'SIP008 Online Configuration Delivery Specification',
    ],
  },
  {
    slug: 'sing-box-install-config',
    categorySlug: 'clients',
    url: '/knowledge/clients/sing-box-install-config/',
    code: 'KB-C08',
    categoryName: '第三方客户端教程',
    title: 'sing-box安装与配置教程：JSON 配置结构、rule-set 与多端部署',
    seoTitle: 'sing-box安装与配置教程 - JSON结构、rule-set规则集与多端部署指南 | 机场SSR',
    metaDescription:
      '系统讲解新一代通用代理内核 sing-box 的安装方式、完整 JSON 配置骨架（inbounds/outbounds/route/dns）、从 geosite 迁移至 SRS rule-set 的写法，以及桌面与移动端 GUI 壳推荐。',
    subtitle: '深入理解新一代全能代理平台 sing-box 的模块化 JSON 架构、二进制规则集与跨平台部署方案',
    primaryKeyword: 'sing-box安装配置教程',
    secondaryKeywords: ['sing-box JSON配置', 'sing-box rule-set教程', 'sing-box客户端下载', 'SFA SFI 配置'],
    searchIntent: '进阶部署与架构学习：掌握 sing-box 内核安装、标准配置结构与现代化规则集编写方法',
    updatedAt: '2026-04-12',
    readTime: '11 分钟',
    author: '机场SSR 客户端工程组',
    layoutKind: 'client',
    entities: [
      { label: '核心软件', value: 'sing-box（Go 语言编写的通用代理平台内核）' },
      { label: '配置格式', value: '严格 JSON（支持注释扩展），核心区块为 log/dns/inbounds/outbounds/route' },
      { label: '规则演进', value: '废弃旧版 geoip/geosite 数据库，全面转向二进制 .srs rule-set' },
      { label: '多端生态', value: 'CLI 内核、SFA（Android）、SFI（iOS）、SFM（macOS）、Hiddify、GUI.for.SingBox' },
    ],
    sections: [
      {
        id: 'singbox-positioning',
        title: '为什么越来越多现代客户端把底层内核转向 sing-box',
        body: [
          '过去几年里，代理生态长期处于“协议割裂”状态：用 VLESS 需要 Xray，用 Hysteria2 需要独立内核，用 WireGuard 又要拉起另一套驱动。sing-box 从立项之初就定位于“通用代理平台（The universal proxy platform）”，用统一的 Go 工程架构原生整合了 Shadowsocks、VMess、VLESS、REALITY、Trojan、Hysteria2、TUIC、WireGuard 以及 ShadowTLS 等绝大多数传输协议。',
          '除了协议大一统，sing-box 在内存控制和规则检索效率上也做出了激进革新。它原生支持 gVisor 与 System 混合 TUN 协议栈，并在 1.8.0 之后果断淘汰了体积庞大、加载耗内存的传统 geoip.dat / geosite.dat，改用编译后的二进制规则集（.srs）按需加载。这使得即便是在内存配额仅有 50MB 的 iOS Network Extension 沙盒里，sing-box 也能稳定承载上万条分流规则而不触发系统强杀（OOM）。',
        ],
      },
      {
        id: 'singbox-install-methods',
        title: '桌面端与命令行安装：包管理器与官方二进制部署',
        body: [
          '对于 Linux 服务器、路由器或偏好终端自动化的开发者，直接安装 sing-box 官方二进制并注册为系统服务是最干净的方式；而日常在 Windows 或 macOS 上网的普通用户，则可以借助官方图形壳（如 SFM）或第三方跨平台前端（如 Hiddify、NekoBox、GUI.for.SingBox）来免去手写命令的负担。',
        ],
        steps: [
          {
            num: '01',
            title: '按操作系统选择官方安装渠道',
            detail:
              'macOS 用户推荐使用 Homebrew 执行 brew install sing-box；Windows 开发者可用 Scoop 或 Winget（winget install SagerNet.sing-box）；Debian/Ubuntu 系统可直接添加官方 APT 源或从 GitHub Releases 下载对应架构（amd64/arm64）的预编译压缩包。',
          },
          {
            num: '02',
            title: '校验内核版本与编译标签（Tags）',
            detail:
              '安装完成后在终端运行 sing-box version，重点确认输出中的 Tags 字段包含 with_gvisor、with_quic、with_utls 与 with_clash_api。如果缺少 with_quic，将无法启用 Hysteria2 或 TUIC 节点；缺少 with_clash_api 则无法对接 Yacd/MetaCubeXD 网页控制面板。',
          },
          {
            num: '03',
            title: '编写并校验 config.json 语法',
            detail:
              '将配置保存为 config.json 后，切勿直接盲目启动，先执行 sing-box check -c config.json 进行静态语法与版本废弃字段检测，确认无报错后再启动主进程。',
          },
          {
            num: '04',
            title: '前台调试与后台守护运行',
            detail:
              '首次启动建议执行 sing-box run -c config.json 观察实时日志中的 DNS 解析与出站命中情况；确认分流正常后，Linux 端可通过 systemd（systemctl enable --now sing-box）托管，Windows 端则交由图形前端作为系统服务自启。',
          },
        ],
        callout: {
          type: 'warning',
          title: '高度警惕大版本升级带来的配置语法破坏性变更',
          text: 'sing-box 迭代节奏极快（如 1.11 与 1.12 版本对 legacy inbound 字段、dns 规则动作及出站 block/dns 协议进行了大幅清理）。套用网上两年前的旧 JSON 模板极易报错无法启动，务必先核对本机 sing-box version，并优先参考对应版本的官方文档。',
        },
      },
      {
        id: 'singbox-json-architecture',
        title: '读懂 sing-box JSON 配置的五大核心区块',
        body: [
          '与 Clash YAML 高度封装的语法不同，sing-box 的 JSON 配置文件更接近网络路由器的声明式流水线。整个文件主要由五个顶层对象拼装而成：log 控制日志级别，dns 负责防污染与分流解析，inbounds 定义本地监听入口（混合代理端口或 TUN 虚拟网卡），outbounds 存放代理节点与策略组，route 则把所有流量精准映射到指定出站。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 现代精简配置骨架示例（含 TUN、DNS 与 remote rule-set）',
          code: `{
  "log": { "level": "info", "timestamp": true },
  "dns": {
    "servers": [
      { "tag": "dns_remote", "address": "https://1.1.1.1/dns-query", "detour": "proxy" },
      { "tag": "dns_direct", "address": "https://223.5.5.5/dns-query", "detour": "direct" }
    ],
    "rules": [
      { "outbound": "any", "server": "dns_direct" },
      { "rule_set": "geosite-cn", "server": "dns_direct" }
    ],
    "final": "dns_remote"
  },
  "inbounds": [
    {
      "type": "tun",
      "tag": "tun-in",
      "address": ["172.19.0.1/30"],
      "auto_route": true,
      "strict_route": true
    }
  ],
  "outbounds": [
    { "type": "selector", "tag": "proxy", "outbounds": ["hk-reality", "jp-hy2", "direct"] },
    { "type": "vless", "tag": "hk-reality", "server": "hk.example.com", "server_port": 443, "uuid": "00000000-0000-0000-0000-000000000000" },
    { "type": "hysteria2", "tag": "jp-hy2", "server": "jp.example.com", "server_port": 8443, "password": "your-password" },
    { "type": "direct", "tag": "direct" }
  ],
  "route": {
    "auto_detect_interface": true,
    "rules": [
      { "action": "sniff" },
      { "protocol": "dns", "action": "hijack-dns" },
      { "ip_is_private": true, "outbound": "direct" },
      { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" }
    ],
    "rule_set": [
      {
        "tag": "geosite-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-cn.srs",
        "download_detour": "proxy"
      },
      {
        "tag": "geoip-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geoip/rule-set/geoip-cn.srs",
        "download_detour": "proxy"
      }
    ],
    "final": "proxy"
  }
}`,
        },
        subsections: [
          {
            id: 'singbox-ruleset-migration',
            title: '为什么必须用二进制 .srs rule-set 替代旧版 geoip/geosite',
            body: [
              '早期的单文件 geosite.dat 动辄 10MB 以上，每次内核启动都要把全球数百个分类完整解码进内存，即便你只用到其中三个分组。sing-box 引入 rule-set 机制后，规则被拆分成按需拉取的轻量级文件：source 格式为人类可读的 JSON，适合自己维护几十条私有域名；binary 格式（.srs）则是预编译的紧凑二进制结构，解析耗时不到毫秒级，内存占用往往只有传统方案的十分之一。',
              '在配置远程 rule-set 时，务必为每个条目明确指定 download_detour（例如指向你的 proxy 策略组），否则在直连环境无法访问 GitHub Raw 域名时，内核会陷入“规则集下载失败 → 无法初始化路由”的死锁循环。',
            ],
          },
          {
            id: 'singbox-dns-loop',
            title: '规避 DNS 解析环路与出站域名死锁',
            body: [
              '新手手写 sing-box 配置最常踩的坑就是“DNS 死锁”：节点服务器本身填的是域名（如 hk.example.com），但 dns 模块又把所有默认查询交给了走代理的 dns_remote，结果连上节点前需要解析节点域名，而解析域名又在等节点连通。解决方法非常直接：在 dns.rules 的最顶部加上一条针对 outbound 为 any（或指定域名解析器）走 dns_direct 的规则，或者把国内 DoH 地址的域名替换为纯 IP（例如 223.5.5.5），彻底切断循环依赖。',
              '与此同时，对于同时运行浏览器、终端和局域网服务的桌面端用户，建议在 DNS 配置中配合 Fake-IP 或合理的策略缓存（strategy: prefer_ipv4），减少无意义的 AAAA 记录等待时间。若你的宽带环境尚未分配公网 IPv6 地址，强行解析并返回 IPv6 地址往往会造成网页首包延迟飙升，在出站或路由层面统一指定优先 IPv4 能让访问体感干脆利落许多。',
            ],
          },
          {
            id: 'singbox-selector-and-api',
            title: '出站策略组、自动测速与可视化面板接入',
            body: [
              '在实际生产配置中，很少有人把所有流量硬编码到某一条固定节点上。sing-box 的 outbounds 数组原生支持 selector（手动切换分组）与 urltest（按延迟自动择优分组）两种复合出站类型：你可以先将所有香港节点放进一个 urltest 分组，设定每三分钟向标准测速地址发一次探针并保留 50 毫秒容差，再把该分组作为备选项放进顶层的 selector 手动组里。',
              '为了免去每次切节点都要改 JSON 再重启内核的麻烦，可以在配置顶层补充 experimental.clash_api 字段，开启本地监听端口（例如 127.0.0.1:9090）并设置访问密钥（secret）与缓存文件（cache_file）。启用后，无论是命令行运行的 sing-box 还是旁路由里的守护进程，都可以直接用浏览器打开 MetaCubeXD、Yacd 或 Zashboard 网页控制台，实时查看每秒流量曲线、活跃连接明细、当前命中的 rule-set 规则名称以及一键切换节点分组。',
            ],
          },
        ],
      },
      {
        id: 'singbox-multiplatform-deploy',
        title: '全平台多端部署方案：如何选对图形前端与订阅对接',
        body: [
          '虽然 sing-box 核心本身是命令行程序，但围绕它已经长出了覆盖全平台的成熟图形客户端生态。苹果系用户可以直接在 App Store 获取官方出品的 SFI（sing-box for iOS）与 SFM（sing-box for macOS），Android 用户则有官方 SFA，三者共享完全一致的 JSON 配置规范，甚至支持通过 iCloud 跨设备同步配置文件。',
          '如果你手上的机场尚未直接提供原生 sing-box JSON 订阅链接，也不必手工把几十个节点一条条抄进 JSON。目前有两种主流对接方式：一是选用内置订阅解析器的前端（如 Hiddify、GUI.for.SingBox 或 Karing），它们能直接读取 Clash YAML 或 Base64 通用订阅并自动转译为 sing-box 配置；二是通过自建或可信的 sub-store 工具，按目标 sing-box 版本号动态生成包含完整 rule-set 与 DNS 策略的 JSON 订阅链接，再喂给官方 SFA/SFI 客户端。',
          '在排查多端部署故障时，请养成第一时间看内核启动日志的习惯。sing-box 的报错信息通常极其明确：若提示“missing tag”说明某个路由规则引用了尚未声明的出站或规则集标签；若提示“deprecated”代表使用了即将在下个大版本移除的旧语法，建议趁早按官方迁移文档替换为新字段；若在 Windows 或 Linux 端开启 TUN 后出现局域网失联，则应核查 strict_route 与路由排除网段是否把内网地址段误吞进了虚拟网卡。',
          '对于同时在服务器与个人电脑之间同步配置的进阶用户，还可以在 sing-box 的 route.rules 中善用 sniff（协议嗅探）与 hijack-dns 动作组合：前者能在仅有目标 IP 的情况下自动从 TLS ClientHello 或 HTTP Host 头中提取真实域名，大幅提升按域名分流的命中率；后者则能透明拦截系统内所有发往 53 端口的明文查询，防止某些硬编码了公共 DNS 的应用程序绕过分流解析。把这套机制与本地缓存文件（cache_file.store_rdrc）结合后，sing-box 的冷启动重连速度和长连接稳定性都能达到工程级水准。若你还希望在同一台主机上为局域网内其他设备共享代理，只需在 inbounds 里额外添加一个监听 0.0.0.0 的 mixed 入站并配好本机防火墙白名单，就能在无需二次部署的情况下兼顾本机透明代理与局域网共享出口，彻底打通桌面工作站与移动端测试设备的网络协同。',
        ],
        callout: {
          type: 'tip',
          title: '多端维护建议：用模板变量统一管理',
          text: '如果你同时在 Windows、macOS、iPhone 和软路由上运行 sing-box，建议维护一套“公共路由与 DNS 模板”，只把出站节点数组交给订阅工具自动填充。这样每次新增一条分流规则（例如将某个 AI 工具域名定向到日本节点）时，只需改一次模板就能同步到全部设备。',
        },
      },
    ],
    comparisonTable: {
      caption: '各平台主流 sing-box 图形客户端与部署形态对比',
      headers: ['客户端名称', '支持平台', '配置方式', '原生兼容机场订阅', '适合人群'],
      rows: [
        ['官方 SFA / SFI / SFM', 'Android / iOS / macOS', '严格原生 sing-box JSON', '仅支持 sing-box JSON 订阅', '熟悉 JSON 结构、使用 sub-store 的进阶玩家'],
        ['Hiddify', '全平台（Win/Mac/Linux/移动）', '图形向导 + 内置转换', '直接支持 Clash / Base64 / sing-box', '追求开箱即用、不想碰 JSON 语法的普通用户'],
        ['GUI.for.SingBox', 'Windows / macOS / Linux', '可视化规则编排 + 插件', '内置订阅转换与模板拼装', '习惯精细管理策略组与分流规则的桌面用户'],
        ['sing-box CLI + systemd', 'Linux / OpenWrt 软路由', '纯手写或脚本生成 JSON', '需配合定时拉取脚本', '旁路由透明代理、服务器出站运维工程师'],
      ],
    },
    prosCons: {
      pros: [
        '单内核统一覆盖 VLESS REALITY、Hysteria2、TUIC、WireGuard 等现代协议，无需多进程拼接',
        '二进制 .srs 规则集内存开销极低，在 iOS 沙盒和低配软路由上表现尤为出色',
        '路由匹配支持进程名、协议嗅探（sniff）、源/目标端口与精细 DNS 动作，工程自由度极高',
      ],
      cons: [
        '官方 JSON 配置门槛远高于 Clash YAML，手写容易因版本字段变更而启动报错',
        '目前仍有不少中小机场仅提供 Clash/Base64 订阅，未原生输出最新版本的 sing-box 配置',
        '不内置类似 Mihomo 的一键外部规则集隐式转换，跨版本升级时需要主动检查废弃警告',
      ],
    },
    scenarios: [
      {
        title: '低内存 OpenWrt 软路由全屋分流',
        desc: '利用 sing-box 极低的二进制规则集内存占用，在 256MB 内存的硬路由上稳定开启透明代理与国内直连分流。',
      },
      {
        title: '苹果全家桶统一内核体验',
        desc: '通过官方 SFI（iOS）、SFM（macOS）与 Apple TV 版客户端共享同一套 sub-store 生成的 JSON 配置，避免多客户端规则不一致。',
      },
      {
        title: '需要按进程精细分流的开发工作站',
        desc: '结合 TUN 模式与 process_name 路由规则，只让特定终端、Docker 容器或 IDE 插件走境外节点，其余系统流量完全直连。',
      },
    ],
    relatedFaqIds: ['faq-44', 'faq-60', 'faq-52'],
    relatedArticleUrls: [
      { label: 'sing-box 核心客户端专题介绍', href: '/clients/sing-box-core/' },
      { label: '不同客户端订阅兼容性对照', href: '/knowledge/clients/client-subscription-compatibility/' },
      { label: 'Windows 代理客户端对比指南', href: '/knowledge/clients/windows-proxy-client-guide/' },
      { label: 'Clash Verge Rev 订阅导入教程', href: '/knowledge/clients/clash-verge-rev-subscription/' },
    ],
    sources: [
      'SagerNet Official sing-box Documentation & Migration Guide',
      'sing-geosite & sing-geoip Binary Rule-Set Specification (.srs)',
      'gVisor Netstack Architecture Overview',
    ],
  },
  {
    slug: 'ssr-client-tutorial',
    categorySlug: 'clients',
    url: '/knowledge/clients/ssr-client-tutorial/',
    code: 'KB-C09',
    categoryName: '第三方客户端教程',
    title: 'SSR客户端使用教程：传统客户端配置步骤与向现代内核迁移建议',
    seoTitle: 'SSR客户端使用教程 - 传统 ShadowsocksR 配置步骤与现代内核迁移指南 | 机场SSR',
    metaDescription:
      '系统梳理传统 SSR（ShadowsocksR）客户端的配置步骤、协议与混淆参数含义、PAC 与全局模式切换方法，并分析老旧客户端的安全隐患及平滑迁移至 Mihomo/sing-box 的完整路线。',
    subtitle: '厘清老牌 ShadowsocksR 客户端的基础操作逻辑，掌握存量订阅维护与向现代代理内核平滑过渡的实操路径',
    primaryKeyword: 'SSR客户端教程',
    secondaryKeywords: ['ShadowsocksR使用教程', 'SSR订阅导入', 'SSR迁移Clash', '小飞机客户端配置'],
    searchIntent: '存量排障与升级指导：帮助仍在维护旧 SSR 节点的用户完成配置，并规划向新一代客户端的安全迁移',
    updatedAt: '2026-04-12',
    readTime: '9 分钟',
    author: '机场SSR 客户端工程组',
    layoutKind: 'client',
    entities: [
      { label: '传统协议', value: 'ShadowsocksR（SSR，基于早期 Shadowsocks 的协议/混淆分支）' },
      { label: '典型旧客户端', value: 'ShadowsocksR-Windows（纸飞机）、ShadowsocksX-NG-R8（macOS）' },
      { label: '维护状态', value: '上游核心早已停止维护，缺乏现代加密与 TLS 伪装能力' },
      { label: '推荐迁移目标', value: 'Clash Verge Rev（Mihomo 内核）、v2rayN、Shadowrocket、sing-box' },
    ],
    sections: [
      {
        id: 'ssr-historical-context',
        title: '理性看待 SSR 客户端的现状：什么时候还会用到它',
        body: [
          '在 2016 至 2019 年间，图标为粉色或蓝色纸飞机的 ShadowsocksR（简称 SSR）几乎是中文网络圈的代理代名词，很多老用户至今仍把各类代理软件统称为“小飞机”或“SSR”。尽管 SSR 协议本身早已停止上游迭代，但在一些历史遗留的企业专线测试环境、老旧嵌入式设备（如十年前的旧版 Android 机顶盒或 Windows 7 工业机）以及少数仍保留兼容入口的老牌机场里，依然能见到 ssr:// 开头的节点链接。',
          '不过必须先说清楚一个客观事实：原版 SSR 客户端（如 Windows 端的 ShadowsocksR-dotnet4.0.exe）已经多年未发布安全补丁，它既无法解析如今机场主流的 VLESS REALITY、Trojan 和 Hysteria2 节点，也不支持现代 TUN 虚拟网卡接管。因此，本文前半部分会讲清如何正确完成存量 SSR 的基础配置以应急使用，后半部分则会给出零痛迁移到现代多协议内核的具体方案。',
        ],
        callout: {
          type: 'warning',
          title: '切勿从搜索引擎广告下载所谓的“SSR 官方新版”',
          text: 'ShadowsocksR 原作者仓库多年前即已归档。目前搜索结果中大量标榜“SSR 2026 破解版/高速官方版”的下载站，极易捆绑远控木马、挖矿程序或劫持浏览器的流氓插件。如果确需在老系统上运行兼容节点，应优先使用仍在持续维护的现代客户端（如 Mihomo 内核客户端或 Shadowrocket）直接兼容 SSR 协议，而非盲目安装来历不明的古老 exe 文件。',
        },
      },
      {
        id: 'ssr-classic-setup-steps',
        title: '传统 SSR 客户端的订阅导入与参数配置步骤',
        body: [
          '如果你手头确实有一套在老旧 Windows 7 机器上运行的原版 SSR 客户端，且机场仍提供旧版 SSR 订阅地址，可以按照以下标准流程完成节点同步与系统代理接管。整个过程的关键在于区分“服务器订阅”与“单节点手动录入”，以及正确选择系统代理模式。',
        ],
        steps: [
          {
            num: '01',
            title: '解压至无中文路径并启动托盘程序',
            detail:
              '将程序解压到纯英文目录（例如 D:\\Tools\\SSR），避免因系统区域编码差异导致读取配置文件失败。双击运行后，程序不会弹出大窗口，而是最小化到右下角任务栏托盘区，呈现粉色纸飞机图标。',
          },
          {
            num: '02',
            title: '配置服务器订阅地址',
            detail:
              '右键点击托盘图标，依次选择“服务器订阅 → SSR服务器订阅设置”；点击左侧“Add”新建一条空记录，在右侧“网址”栏粘贴机场提供的 SSR 专用订阅链接，确认勾选“自动更新”后点击确定保存。',
          },
          {
            num: '03',
            title: '拉取节点并区分是否通过代理更新',
            detail:
              '再次右键托盘图标，进入“服务器订阅”菜单：若当前直连能访问订阅域名，点击“更新SSR服务器订阅（不通过代理）”；若域名已被阻断且当前已连上可用节点，则点击“更新SSR服务器订阅（通过代理）”。',
          },
          {
            num: '04',
            title: '选定节点并开启 PAC 或全局系统代理',
            detail:
              '更新完成后，右键“服务器”菜单选择延迟较低的地区节点；随后在“系统代理模式”中选择“PAC 模式”（按本地规则分流）或“全局模式”（所有 HTTP/HTTPS 流量走代理）。',
          },
        ],
        subsections: [
          {
            id: 'ssr-manual-params',
            title: '手动录入节点时的五大核心参数说明',
            body: [
              '遇到单节点配置或手动排查连不上时，必须逐字核对五个核心参数：服务器 IP/域名、端口、密码、加密方式（常见为 aes-256-cfb、chacha20-ietf 或 none），以及 SSR 特有的“协议（Protocol，如 auth_aes128_md5）”和“混淆（Obfs，如 tls1.2_ticket_auth 或 plain）”。',
              '其中最容易填错的是“协议参数”和“混淆参数”——部分中转机场会把用户的认证 Token 写在协议参数里，或者在混淆参数里填入伪装 Host 域名。只要有一个字符遗漏或末尾多出空格，握手就会在客户端无报错的情况下直接超时丢包。',
            ],
          },
          {
            id: 'ssr-pac-limitation',
            title: '为什么传统 PAC 模式在今天经常失效',
            body: [
              '原版 SSR 依赖本地维护的 pac.txt（基于 GFWList 规则）来决定浏览器哪些域名走代理。这套机制存在两大硬伤：一是 GFWList 覆盖面有限，面对大量新兴 AI 服务域名、CDN 边缘节点和跨国 API 时极易漏判，导致页面加载不全；二是 PAC 仅对遵循系统 HTTP 代理设置的浏览器生效，像终端命令行、Git、游戏客户端和大部分 UWP 应用根本不理会 PAC 文件，必须额外借助 Proxifier 等外部工具才能代理。',
              '此外，传统桌面端 SSR 默认监听本地 1080 端口（同时承载 SOCKS5 与 HTTP 代理），如果开启了“允许来自局域网的连接”却没有配置防火墙白名单，在咖啡馆或公司公共 Wi-Fi 下会导致同网段陌生设备顺着你的 1080 端口蹭用机场流量。而在 macOS 端的 ShadowsocksX-NG-R8 或老旧安卓版 SSRR 上，还经常遇到高版本系统权限收紧导致无法写入系统代理或后台被频繁清理的问题。',
            ],
          },
        ],
        codeBlock: {
          lang: 'text',
          title: 'SSR 节点 URI 解码后的原始参数结构对照',
          code: `# 标准 SSR 链接格式：ssr://base64(server:port:protocol:method:obfs:base64pass/?obfsparam=...&protoparam=...&remarks=...)
# 解码示例（仅作结构展示）：
hk01.example.com:10443:auth_aes128_md5:aes-256-cfb:tls1.2_ticket_auth:Y2xpZW50LXBhc3M/?obfsparam=Y2RuLmV4YW1wbGUuY29t&remarks=SG9uZ0tvbmctU1NS`,
        },
      },
      {
        id: 'ssr-migration-path',
        title: '为什么要尽早迁移，以及向现代内核平滑过渡的三步法',
        body: [
          '从网络安全与连接稳定性来看，传统 SSR 协议的流式加密（如 RC4-MD5、AES-CFB）缺乏现代 AEAD 认证机制，不仅存在已知的重放与字节翻转风险，其早期特征也早已能被深度包检测准确识别。即便机场在底层用 IEPL 专线包裹，老客户端本身落后的 DNS 处理机制（无法防污染、不支持 Fake-IP）和单线程性能瓶颈也会拖慢现代网页加载速度。',
          '好消息是，迁移并不意味着你要立刻抛弃还没到期的旧套餐。现代主流内核（尤其是 Mihomo/Clash Meta 与 Shadowrocket）向下兼容大多数标准 SSR 节点，你可以按“先换壳、再切订阅、最后升级协议”的三步策略平稳过渡：',
        ],
        subsections: [
          {
            id: 'ssr-migration-step-by-step',
            title: '三步完成无痛切换',
            body: [
              '第一步，在桌面端安装 Clash Verge Rev（基于 Mihomo 内核）或 v2rayN，在移动端使用 Shadowrocket 或 Clash Meta for Android。先在机场后台查看是否已同时提供“Clash 订阅”或“通用订阅”，如今九成以上的老牌机场其实早已升级为多协议后端，只是老用户一直没换链接。',
              '第二步，如果原机场仅剩纯 SSR Base64 订阅，且短期内还有余额，可以先用兼容的现代客户端导入该订阅，或者通过本地可信转换工具将其映射为 Mihomo YAML，从而立刻获得分流规则集、Fake-IP 防 DNS 污染以及 TUN 全局接管能力，彻底告别残缺的 PAC 文件。',
              '第三步，在旧套餐到期续费时，优先选择主力节点为 Shadowsocks-2022、Trojan、VLESS REALITY 或 Hysteria2 的现代线路方案，并彻底卸载机器上残留的老旧 SSR 客户端、清理 IE/系统代理注册表项，避免新旧软件争抢本地 1080 端口。',
            ],
          },
          {
            id: 'ssr-post-migration-check',
            title: '卸载旧版 SSR 后的收尾核查清单',
            body: [
              '很多老用户卸载纸飞机后突然发现“不开新软件时连百度都打不开”，这是因为当年强行结束 SSR 进程时，它没来得及把 Windows 的系统代理开关复原，导致浏览器一直在傻等早已关闭的 127.0.0.1:1080 端口。',
              '收尾时请依次确认三件事：第一，打开 Windows“设置 → 网络和 Internet → 代理”，关闭自动设置脚本（PAC URL）和手动代理服务器开关；第二，检查任务管理器中的“启动应用”，删除残留的 ShadowsocksR 自启项；第三，若曾在 Git、npm 或终端环境变量中硬编码过 http_proxy=http://127.0.0.1:1080，记得同步改成新客户端的混合端口（例如 Clash Verge Rev 默认的 7897）或直接清理掉交由 TUN 虚拟网卡统一接管。',
              '如果家里还有老旧安卓平板或电视盒子仍在运行多年前的 SSRR 客户端，同样建议按此思路逐步替换：优先安装轻量的 Clash Meta for Android 或 sing-box 官方 SFA，利用现代客户端内置的地区分流与自动故障转移功能替代静态节点选择。这样不仅能让旧设备重新接入低延迟的 Trojan 与 Hysteria2 节点，还能从根本上摆脱老旧客户端因证书过期或不支持 TLS 1.3 而导致的频繁断流问题。对于极少数实在无法更换客户端的工业或测试设备，也更推荐在局域网内的现代软路由或主力电脑上运行 Mihomo / sing-box 并开启局域网代理共享，让老设备直接指向局域网网关，既免去了在旧系统上折腾过时软件的风险，又能享受到完整的现代加密与智能分流体验。完成整体迁移后，建议用海外测速页与国内常用视频网站同时做一次双端连通性抽检，确认国内外分流互不干扰、本地代理端口与自启项均已清理干净，即标志着彻底告别了过时的 SSR 客户端时代。',
            ],
          },
        ],
      },
    ],
    comparisonTable: {
      caption: '传统 SSR 客户端与现代多协议客户端（Mihomo / sing-box）核心能力对比',
      headers: ['评估维度', '传统 SSR 客户端', '现代客户端（Clash Verge Rev / sing-box）'],
      rows: [
        ['支持协议范围', '仅限 SSR（及少量兼容 SS）', '全面支持 SS-2022、Trojan、VLESS REALITY、Hysteria2 等'],
        ['分流与规则能力', '静态 PAC 文件，更新慢且易漏判', '动态规则集、按地区策略组、自动测速故障转移'],
        ['流量接管方式', '仅系统 HTTP/SOCKS 代理', '系统代理 + TUN 虚拟网卡，无缝接管终端与游戏'],
        ['DNS 防污染机制', '基础本地解析，易受污染', '内置 DoH/DoT、Fake-IP 与国内外分流 DNS'],
        ['安全与维护状态', '上游停止维护多年，存在下载投毒风险', '开源社区高频迭代，支持自动更新与签名校验'],
      ],
    },
    prosCons: {
      pros: [
        '老牌软件体积小巧、配置界面极其直观，在极老旧系统（如 Windows 7）上仍可运行',
        '单节点参数透明，便于早期网络学习者理解加密、协议与混淆的分层概念',
      ],
      cons: [
        '官方代码库长期停更，不支持任何 2020 年后的新型抗封锁传输协议',
        'PAC 分流机制落后，无法接管命令行、桌面端应用及现代 UDP 流量',
        '搜索引擎充斥大量篡改打包的虚假下载站，普通用户极易中招木马',
      ],
    },
    scenarios: [
      {
        title: '老旧办公机临时应急访问',
        desc: '在无法升级操作系统的旧版 Windows 7 机器上，确认安装包哈希无误后临时拉取兼容节点完成资料下载。',
      },
      {
        title: '老机场余额未用完的过渡用户',
        desc: '直接改用 Clash Verge Rev 或 Shadowrocket 接管原订阅，无需等待套餐过期就能先用上现代分流与 TUN 模式。',
      },
      {
        title: '从“小飞机”升级到全平台方案的新手',
        desc: '趁着续费窗口将节点升级为 Trojan / VLESS REALITY，彻底告别晚高峰频繁断流与网页图片裂开。',
      },
    ],
    relatedFaqIds: ['faq-38', 'faq-39', 'faq-59'],
    relatedArticleUrls: [
      { label: 'SSR 订阅格式与历史演进详解', href: '/articles/ssr-subscription-guide/' },
      { label: 'Windows 代理客户端选择对比', href: '/knowledge/clients/windows-proxy-client-guide/' },
      { label: '不同客户端的订阅兼容性说明', href: '/knowledge/clients/client-subscription-compatibility/' },
      { label: 'Clash Verge Rev 订阅导入教程', href: '/knowledge/clients/clash-verge-rev-subscription/' },
    ],
    sources: [
      'ShadowsocksR Protocol & Obfuscation Historical Specification',
      'Mihomo (Clash.Meta) Proxy Protocol Compatibility Matrix',
      'AEAD Ciphers in Modern Proxy Protocols (SIP004 / Shadowsocks-2022)',
    ],
  },
  {
    slug: 'windows-proxy-client-guide',
    categorySlug: 'clients',
    url: '/knowledge/clients/windows-proxy-client-guide/',
    code: 'KB-C10',
    categoryName: '第三方客户端教程',
    title: 'Windows代理客户端选择指南：Clash Verge Rev、Mihomo Party 与 v2rayN 对比',
    seoTitle: 'Windows代理客户端选择指南 - Clash Verge Rev、Mihomo Party与v2rayN深度对比 | 机场SSR',
    metaDescription:
      '全面横向评测 Windows 平台三大主流开源代理客户端：Clash Verge Rev、Mihomo Party（Clash Party）与 v2rayN，从架构开销、内核切换、TUN 权限、订阅适配与适用人群给出精准选型建议。',
    subtitle: '拆解 Windows 桌面端三款主力开源客户端的底层架构、日常体验与选型边界，帮你一次选对不折腾',
    primaryKeyword: 'Windows代理客户端选择',
    secondaryKeywords: ['Clash Verge Rev对比Mihomo Party', 'Windows梯子软件推荐', 'v2rayN教程', 'Windows代理软件对比'],
    searchIntent: '选型决策：在 Windows 10/11 环境下对比主流代理软件的优缺点，快速确定最贴合自身习惯的主力客户端',
    updatedAt: '2026-04-12',
    readTime: '10 分钟',
    author: '机场SSR 客户端工程组',
    featured: true,
    popular: true,
    layoutKind: 'client',
    entities: [
      { label: '核心候选', value: 'Clash Verge Rev、Mihomo Party（现多称 Clash Party）、v2rayN' },
      { label: '运行环境', value: 'Windows 10 / Windows 11（x64 与 ARM64 架构）' },
      { label: '底层内核生态', value: 'Mihomo（Clash.Meta）、Xray-core、sing-box' },
      { label: '关键差异维度', value: '前端技术栈、内存占用、TUN 服务模式、订阅覆写与多内核调度' },
    ],
    sections: [
      {
        id: 'win-client-landscape',
        title: 'Clash for Windows 停更后，Windows 桌面端形成了怎样的三足鼎立格局',
        body: [
          '在老牌闭源软件 Clash for Windows 宣布停止维护之后，Windows 代理客户端生态并没有陷入停滞，反而迅速演进为由开源社区主导的三强格局：基于 Rust + Tauri 的轻量级标杆 Clash Verge Rev、主打全图形化覆写与高颜值体验的 Mihomo Party（部分新版渠道亦称 Clash Party），以及历经多年沉淀、原生驾驭多内核的硬核常青树 v2rayN。',
          '很多新手在挑选 Windows 客户端时容易陷入误区，以为“哪款软件网速更快就选哪款”。实际上，决定下载带宽和延迟上限的是你的机场线路和底层协议内核（Mihomo、Xray 或 sing-box），三款桌面客户端本质上都是给这些内核套上操作界面、管理订阅更新和接管 Windows 系统网络栈的“外壳（GUI）”。真正拉开日常体验差距的，是内存与 CPU 占用、TUN 虚拟网卡提权是否省心、以及当你拿到一条非标准订阅时客户端能否开箱即用。',
        ],
      },
      {
        id: 'win-three-clients-deep-dive',
        title: '三款主力客户端的工程定位与真实使用体验拆解',
        body: [
          '尽管这三款软件都能在 Windows 11 上稳定完成科学上网与智能分流，但它们的设计哲学截然不同。下面按技术架构与操作链路逐一拆解，帮你快速对号入座。',
        ],
        subsections: [
          {
            id: 'win-clash-verge-rev',
            title: 'Clash Verge Rev：Tauri 架构的轻量全能主力',
            body: [
              'Clash Verge Rev 采用 Rust 后端搭配系统自带的 WebView2 渲染界面，安装包通常只有十几兆，常驻后台时的内存占用显著低于传统 Electron 应用。它内置 Mihomo（原 Clash.Meta）稳定版与 Alpha 内核一键切换功能，并提供了非常成熟的“服务模式（Service Mode）”：只需在安装时勾选或于设置页一键安装系统服务，后续每次开机开启 TUN 虚拟网卡都不再需要弹出恼人的 UAC 管理员确认框。',
              '在进阶扩展方面，Clash Verge Rev 提供了“全局扩展配置（Merge）”和“全局扩展脚本（JavaScript）”，允许你在不破坏机场原始订阅的前提下，批量追加自定义分流规则或替换 DNS 上游。对于绝大多数订阅标准 Clash YAML 的 Windows 用户而言，它是稳定性、性能开销与社区文档最均衡的首选。',
            ],
          },
          {
            id: 'win-mihomo-party',
            title: 'Mihomo Party：把复杂 YAML 配置全面图形化的新锐方案',
            body: [
              '如果你看到 YAML 缩进和正则表达式就头疼，Mihomo Party 的设计思路会让你眼前一亮。它基于 Electron 构建，界面视觉现代且布局直观，最大的杀手锏在于把 Mihomo 内核里原本需要手写代码的大量功能——包括 DNS 覆写、Sniffer 域名嗅探、Sub-Store 本地内置订阅转换以及规则集图形化编辑——全部做成了可视化的开关与表单。',
              '尤其值得一提的是它深度集成了轻量级 Sub-Store 能力：哪怕你手头同时握有 Clash 订阅、纯 Base64 节点链接以及自建单节点，都能在软件内部直接聚合、去重并生成统一的策略组，省去了搭建外部转换后端的麻烦。唯一的权衡在于 Electron 架构的磁盘体积和静息内存占用会略高于 Tauri 系的 Clash Verge Rev，在 8GB 内存的轻薄本上感知会稍明显。',
            ],
          },
          {
            id: 'win-v2rayn',
            title: 'v2rayN：多内核通吃与单节点调试的硬核瑞士军刀',
            body: [
              '与前两者聚焦于 Clash/Mihomo 规则体系不同，v2rayN 是基于 .NET 生态打造的原生桌面应用（近年新版已全面迁移至 Avalonia 实现跨平台），它不绑定单一内核，而是可以像换弹匣一样按节点协议自动调度 Xray-core、sing-box 或 Mihomo。',
              '这意味着如果你有自建 VPS 节点（例如手搓的 VLESS REALITY、XHTTP 或裸 Hysteria2）、或者需要频繁导入零散的单节点 URI 进行批量真连接测速与出口 IP 查验，v2rayN 的表格化节点列表、自定义路由规则集以及低资源占用体验无人能及。不过，v2rayN 默认不解析机场自带的复杂 Clash 策略组（如按流媒体地区自动嵌套故障转移），普通机场用户如果希望开箱即享完善的规则分流，通常仍需手动导入社区路由规则或转向 Mihomo 系客户端。',
            ],
          },
        ],
      },
      {
        id: 'win-install-and-tun-checklist',
        title: 'Windows 端安装避坑与 TUN 模式配置通用步骤',
        body: [
          '无论最终敲定哪一款软件，Windows 10/11 环境下有四个共性坑点最容易导致“连上却打不开网页”或“游戏与终端不走代理”。在首次部署时按下面四步核验，可以避开九成以上的桌面端疑难杂症。',
        ],
        steps: [
          {
            num: '01',
            title: '认准 GitHub 官方 Releases 与校验版本架构',
            detail:
              '普通 Intel/AMD 电脑选择 x64 安装包（如 setup.exe 或便携版 zip），骁龙 ARM64 笔记本选择 arm64 版本。尽量避免在中文网盘或第三方软件站下载二手打包版。',
          },
          {
            num: '02',
            title: '将软件目录加入 Windows Defender 排除项',
            detail:
              '部分代理内核的二进制文件或 WinTun 虚拟网卡驱动偶尔会被安全软件误报拦截，导致内核静默崩溃。遇到启动报“core exited”时，先检查 Windows 安全中心的隔离历史。',
          },
          {
            num: '03',
            title: '按场景抉择系统代理还是 TUN 模式',
            detail:
              '仅浏览网页时开启“系统代理”即可，对系统网络改动最小；若需要让 WSL2、Git、Docker、Telegram 桌面版或 Steam 游戏流量统一分流，则应安装系统服务并开启 TUN 模式，同时关闭系统代理避免双重绕行。',
          },
          {
            num: '04',
            title: '排查浏览器插件冲突与旧版残留代理',
            detail:
              '如果 Chrome 安装了 SwitchyOmega、ZeroOmega 或广告屏蔽扩展的代理接管功能，请将其切换为“系统代理”或“直接连接”，避免插件强行把流量指回旧客户端早已关闭的 7890/10809 端口。',
          },
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows 端快速检查本地代理端口占用与系统代理状态的 PowerShell 命令',
          code: `# 1. 查看系统当前注册表中的 HTTP 代理开关与端口
Get-ItemProperty -Path 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings' | Select-Object ProxyEnable, ProxyServer

# 2. 检查常见本地代理端口（7897 / 7890 / 10808）监听进程
Get-NetTCPConnection -LocalPort 7897,7890,10808 -ErrorAction SilentlyContinue | Select-Object LocalPort, State, OwningProcess`,
        },
        callout: {
          type: 'note',
          title: '不要同时运行两款代理软件的 TUN 模式',
          text: '部分用户在对比软件时会同时开着 Clash Verge Rev 和 v2rayN，甚至同时勾选了两者的 TUN 虚拟网卡。这会导致 Windows 路由表中的默认跃点数相互打架，表现为全网断连、DNS 超时或网卡反复重置。切换测试前务必彻底退出上一款客户端（包括托盘驻留进程）。',
        },
      },
      {
        id: 'win-selection-matrix',
        title: '一句话选型决策与进阶场景适配建议',
        body: [
          '如果你主力使用机场提供的 Clash 订阅，追求极低内存占用、干净克制的界面以及稳健的长期迭代，直接选 Clash Verge Rev；如果你同时订阅了多家格式不一的机场，不想手写 YAML 代码，希望在一个可视化面板里完成订阅聚合、覆写与精美监控，优先选 Mihomo Party；如果你是开发者、拥有大量自建 Xray/sing-box 节点或习惯用单节点列表做批量测速和精细路由调试，v2rayN 依然是不可替代的利器。',
        ],
        subsections: [
          {
            id: 'win-dev-and-uwp-nuances',
            title: '开发者终端、WSL2 与微软商店 UWP 应用的代理要点',
            body: [
              '在 Windows 开发工作流中，仅仅打开“系统代理”并不能让 PowerShell、Git Bash、pip、cargo 或 WSL2 子系统自动走代理。如果不想在每次开终端时手动 export 环境变量，最省事的办法就是安装系统服务并开启 TUN 模式；若使用新版 Windows 11 的 WSL2，还可以在宿主机的 .wslconfig 文件中启用 mirrored（镜像）网络模式并开启 autoProxy，让 Linux 子系统无缝继承宿主机的代理路由与 DNS 分流。',
              '另外，部分微软商店 UWP 应用（如 Xbox 客户端、OneNote 或某些邮件应用）受限于沙盒回环隔离机制，在纯系统代理模式下可能无法连接到本地 127.0.0.1 代理端口。Clash Verge Rev 与 Mihomo Party 都在设置页内置了“UWP 工具（解除回环限制）”按钮，勾选对应应用后即可恢复联网；如果日常已常驻开启 TUN 虚拟网卡，则连这一步也可以直接省去。',
            ],
          },
          {
            id: 'win-portable-vs-installer',
            title: '安装版与便携版（Portable）该如何取舍',
            body: [
              '三款软件大多同时提供安装版和免安装便携版。如果你长期固定在个人电脑上使用且希望开启 TUN 服务模式免 UAC 弹窗，建议直接选择标准安装版，软件更新与系统服务注册都更省心；如果你需要把整套配置装进 U 盘随身携带，或者在权限受限的办公机上不想写注册表，则选择便携版（Portable）并将配置文件保存在程序根目录下的独立数据文件夹内即可。',
              '最后提醒一点：不论选用哪款客户端，都建议每季度抽空检查一次主程序与底层内核（Mihomo / Xray / sing-box）的更新日志，及时跟进安全修复与协议优化；同时在更换新电脑前备份好自定义的全局扩展脚本与本地规则覆写文件，这样迁移新机时只需重新导入订阅并贴回覆写配置，三分钟就能还原完全一致的顺手体验。如果日常还会涉及多账号隔离或特定网页走固定国家出口，也可以结合浏览器多配置文件与独立本地端口来进一步细化桌面端流量治理。',
            ],
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'Windows 三大主流开源代理客户端核心指标横向对比',
      headers: ['对比维度', 'Clash Verge Rev', 'Mihomo Party（Clash Party）', 'v2rayN'],
      rows: [
        ['底层架构', 'Rust + Tauri（系统 WebView2）', 'Electron（内置 Chromium）', '.NET + Avalonia 原生桌面框架'],
        ['支持内核', 'Mihomo（稳定版 / Alpha）', 'Mihomo（深度图形化封装）', 'Xray-core / sing-box / Mihomo 多内核'],
        ['静息内存占用', '低（通常 40–90 MB）', '中（通常 120–220 MB）', '极低（通常 30–70 MB）'],
        ['机场策略组体验', '极佳（原生还原 YAML 策略组）', '极佳（内置 Sub-Store 可聚合订阅）', '一般（以节点列表为主，需自配路由）'],
        ['自建单节点调试', '需借助配置覆写，略繁琐', '支持图形化导入单节点', '极佳（复制即导入，批量真连接测速）'],
        ['TUN 虚拟网卡提权', '内置 Service Mode，免重复弹窗', '内置服务模式，向导清晰', '支持管理员提权与服务安装'],
      ],
    },
    prosCons: {
      pros: [
        '三款均为代码公开的活跃开源项目，可直接从 GitHub 官方仓库校验发布版本，透明度远高于闭源软件',
        '全面覆盖系统代理与 TUN 虚拟网卡两种接管形态，能无缝支撑浏览器、命令行与游戏加速需求',
        '内核持续跟进最新协议（VLESS REALITY、Hysteria2、AnyTLS），淘汰周期长',
      ],
      cons: [
        '部分安全软件（含 Windows Defender 或第三方杀毒）偶发误报 WinTun 驱动或代理内核，需要手动放行',
        '不同客户端默认监听端口各异（如 7897、7890、10808），切软件时容易忘记同步修改终端代理环境变量',
        '对于完全不了解网络概念的初学者，TUN、Fake-IP、DNS 覆写等专业名词仍存在一定上手门槛',
      ],
    },
    scenarios: [
      {
        title: '日常办公与 4K 流媒体观看的轻薄本用户',
        desc: '首选 Clash Verge Rev，凭借低内存占用和稳定的系统服务模式，后台静默运行一整天几乎不掉电。',
      },
      {
        title: '多机场混用且不想碰 YAML 语法的进阶用户',
        desc: '首选 Mihomo Party，利用内置订阅聚合与图形化覆写功能，把不同机场的香港、日本与美国节点重新编组。',
      },
      {
        title: '自建 VPS 节点 + 机场备用的开发者',
        desc: '首选 v2rayN，用 Xray/sing-box 内核直连自建 VLESS REALITY 节点，一键批量测试真连接延迟与落地 IP。',
      },
    ],
    relatedFaqIds: ['faq-44', 'faq-50', 'faq-51', 'faq-53'],
    relatedArticleUrls: [
      { label: 'Clash Verge Rev 客户端专题与下载指南', href: '/clients/clash-verge-rev/' },
      { label: 'Clash Verge Rev 订阅导入实操教程', href: '/knowledge/clients/clash-verge-rev-subscription/' },
      { label: 'sing-box 安装与 JSON 配置指南', href: '/knowledge/clients/sing-box-install-config/' },
      { label: '不同客户端订阅兼容性对照', href: '/knowledge/clients/client-subscription-compatibility/' },
    ],
    sources: [
      'Clash Verge Rev Official GitHub Repository & Wiki',
      'Mihomo Party (Clash Party) Official Documentation',
      'v2rayN Official GitHub Releases & Core Integration Guide',
    ],
  },
  {
    slug: 'ios-proxy-client-guide',
    categorySlug: 'clients',
    url: '/knowledge/clients/ios-proxy-client-guide/',
    code: 'KB-C11',
    categoryName: '第三方客户端教程',
    title: 'iOS代理客户端配置知识：Shadowrocket、Stash 与网络扩展权限说明',
    seoTitle: 'iOS代理客户端配置知识 - Shadowrocket、Stash与Network Extension权限解析 | 机场SSR',
    metaDescription:
      '深入解析 iOS 代理客户端的底层工作原理，涵盖外区 Apple ID 账号安全边界、Network Extension（NEPacketTunnelProvider）50MB 内存红线、Shadowrocket 与 Stash/Loon/Surge 选型对比及后台保活策略。',
    subtitle: '理解 iOS 系统网络扩展沙盒机制、50MB 内存红线与主流付费客户端差异，让 iPhone 代理长期稳定不掉线',
    primaryKeyword: 'iOS代理客户端配置',
    secondaryKeywords: ['Shadowrocket与Stash对比', 'iOS VPN权限说明', 'iOS网络扩展内存限制', '美区Apple ID安全'],
    searchIntent: '平台原理与配置指南：帮助 iPhone/iPad 用户选对客户端、安全获取应用并理解 iOS 后台代理的底层限制',
    updatedAt: '2026-04-12',
    readTime: '10 分钟',
    author: '机场SSR 客户端工程组',
    popular: true,
    layoutKind: 'client',
    entities: [
      { label: '主流付费客户端', value: 'Shadowrocket、Stash、Loon、Quantumult X、Surge、Sing-Box (SFI)' },
      { label: '系统底层框架', value: 'iOS Network Extension（NEPacketTunnelProvider 虚拟隧道接口）' },
      { label: '核心硬限制', value: '系统为 Network Extension 进程严格分配 50MB 内存上限，超限即强杀' },
      { label: '获取前提', value: '非中国大陆区 Apple ID（仅在 App Store 登录，严禁登录系统 iCloud）' },
    ],
    sections: [
      {
        id: 'ios-network-extension-explained',
        title: '为什么 iPhone 上开启代理时顶部会出现 VPN 图标：读懂 Network Extension',
        body: [
          '不少刚从安卓或电脑转向 iPhone 的用户会产生疑惑：“我买的明明是机场代理，为什么启动 Shadowrocket 或 Stash 时，系统会弹窗请求‘添加 VPN 配置’，而且控制中心还会显示一个 VPN 标志？”',
          '这并非客户端偷偷把你的流量送去了传统 VPN，而是苹果 iOS 沙盒架构的硬性规定。iOS 不允许普通第三方应用修改全局路由表，也不提供类似桌面端的系统级代理开关（除非手动为单个 Wi-Fi 填静态代理）。所有第三方代理客户端想要在蜂窝数据和任意 Wi-Fi 下统一接管全机流量，唯一合法的通道就是调用苹果官方的 Network Extension 框架（具体为 NEPacketTunnelProvider），在系统内核层拉起一条本地虚拟隧道，把手机发出的 IP 数据包引流到代理客户端进程内，再由客户端按分流规则决定走国内直连还是加密发往机场节点。',
          '理解这一底层机制非常重要，因为它直接解释了 iOS 上两个常见现象：第一，同一时刻系统只能激活一个 VPN 描述文件，打开企业内网 VPN 时，代理客户端会自动断开；第二，首次授权弹窗要求输入锁屏密码或验证 Face ID，这是苹果系统级的安全确认，并不会把你的设备密码泄露给代理软件开发者。',
        ],
        callout: {
          type: 'warning',
          title: '外区 Apple ID 下载软件的绝对安全红线',
          text: '由于国区 App Store 未上架主流代理客户端，用户通常需要使用美区、港区或日区 Apple ID 购买下载。请务必牢记：任何他人分享或临时借用的外区账号，只允许在 App Store 右上角头像处登录，绝对禁止在“系统设置”顶部的 iCloud 页面登录！一旦在系统设置登录陌生账号，对方可通过“查找我的 iPhone”远程抹除设备或锁定激活锁进行勒索。长期使用强烈建议自行注册专属外区账号并绑定礼品卡购买。',
        },
      },
      {
        id: 'ios-memory-limit-and-oom',
        title: '50MB 内存红线：为什么规则装太多会导致 iPhone 代理莫名断连',
        body: [
          '桌面端电脑动辄拥有 16GB 甚至 32GB 内存，跑一个占用 300MB 内存的代理内核毫无压力；但苹果为了防止后台网络插件耗尽续航，对每一个 Network Extension 扩展进程施加了极其严苛的 50MB 物理内存上限（部分早期系统甚至更低）。',
          '一旦你的代理扩展进程因为加载了过于臃肿的 GeoSite 规则库、挂了十几个大型去广告过滤列表，或者同时开启了复杂的 MITM 抓包脚本而触发 50MB 红线，iOS 内核会毫不留情地将其直接强杀（OOM Crash）。用户侧看到的现象就是：明明手机信号满格，顶部 VPN 图标却突然消失，或者图标还在但网页彻底卡死，必须切回软件重新点一下开关才能恢复。',
        ],
        subsections: [
          {
            id: 'ios-oom-prevention',
            title: '四项立竿见影的内存瘦身技巧',
            body: [
              '第一，克制去广告规则集的数量：单条包含几十万个域名的超大广告规则极易瞬间撑爆 50MB 内存，iOS 端建议选择经过去重精简的轻量级规则集，或关闭不必要的正则域名匹配。',
              '第二，关闭非必要的日志记录与 MITM 解密：长期开启完整请求抓包和 HTTPS 解密会把大量响应体缓存在扩展内存中，日常非调试状态下请关闭 MITM 与详细日志。',
              '第三，清理臃肿的失效订阅：在 Shadowrocket 或 Stash 中定期删除已过期机场的订阅条目，减少内核在启动和测速阶段创建的并发 Socket 连接数。',
              '第四，优先选择支持二进制规则集或内存优化的现代内核客户端：例如基于 sing-box 的 SFI（使用 .srs 二进制规则集）或经过深度内存裁剪的新版 Shadowrocket / Stash。',
            ],
          },
        ],
      },
      {
        id: 'ios-clients-comparison-deep',
        title: 'Shadowrocket、Stash、Loon 与 SFI：四大主流客户端如何挑选',
        body: [
          'App Store 外区商店里代理工具琳琅满目，但经过多年生态沉淀，目前最值得普通用户和进阶玩家关注的集中在四个代表性产品：',
        ],
        subsections: [
          {
            id: 'ios-sr-vs-stash',
            title: 'Shadowrocket 与 Stash 的核心定位差异',
            body: [
              'Shadowrocket（2.99 美元）是当之无愧的“性价比国民神器”。它上手门槛最低、协议覆盖最全，哪怕机场只给一条最朴素的 Base64 链接也能立刻连通，特别适合不折腾分流策略组、只想花最少钱稳定看视频和查资料的大多数用户。',
              'Stash（3.99 美元起）则主打“iOS 平台上的原生 Clash 体验”。它完整支持 Clash/Mihomo 的 YAML 配置语法、多层策略组嵌套、Rule-Provider 远程规则集以及覆写（Override）机制。如果你的 Windows 或 Mac 电脑已经调教好了一套极其顺手的 Clash 订阅与分流策略，在 iPhone 上用 Stash 可以直接导入同一条 Clash 链接，获得和桌面端几乎一模一样的分流行为与视觉监控图表。',
            ],
          },
          {
            id: 'ios-loon-and-sfi',
            title: 'Loon 的插件生态与官方 SFI 的免费路线',
            body: [
              'Loon（5.99 美元）在中文进阶圈中人气颇高，除了扎实的代理分流能力外，还拥有非常活跃的“插件（Plugin）”社区，支持一键挂载去开屏广告、网盘增强等脚本模块，界面交互精细，适合愿意花一点时间定制体验的玩家。',
              '如果你不想购买任何付费 App，官方出品的 sing-box（SFI）在 App Store 完全免费且无广告。它的代价是门槛稍高：不直接吞吐普通 Base64 链接，需要配合机场提供的原生 sing-box 订阅，或者由自己在电脑端通过 sub-store 生成标准 JSON 配置后导入。',
            ],
          },
        ],
        codeBlock: {
          lang: 'ini',
          title: 'iOS 客户端（Shadowrocket / Stash 兼容）防内网冲突与分流基础配置片段',
          code: `[General]
# 跳过局域网与常见苹果推送域名，避免影响 iMessage、AirDrop 与 CarPlay
bypass-system = true
skip-proxy = 192.168.0.0/16, 10.0.0.0/8, 172.16.0.0/12, localhost, *.local, e.crashlytics.com, captive.apple.com
bypass-tun = 10.0.0.0/8, 100.64.0.0/10, 127.0.0.0/8, 169.254.0.0/16, 172.16.0.0/12, 192.168.0.0/16
dns-server = 223.5.5.5, 119.29.29.29
ipv6 = false`,
        },
      },
      {
        id: 'ios-daily-setup-best-practices',
        title: 'iOS 代理客户端日常稳定运行的四步调优清单',
        body: [
          '装好软件并导入订阅只是第一步，想要在地铁切换 5G/Wi-Fi、锁屏休眠以及连接车载 CarPlay 时都不掉链子，建议按以下清单一次性完成基础调优：',
        ],
        steps: [
          {
            num: '01',
            title: '开启按需连接（On Demand）但慎用全局锁死',
            detail:
              '在客户端的 VPN 设置中开启“按需连接”可实现断网重连后自动拉起隧道，避免手动反复进 App 拨开关；但如果经常需要连酒店或机场的 Captive Portal 认证 Wi-Fi，建议在按需规则中排除该 SSID 或临时关闭按需，否则认证弹窗会被拦截。',
          },
          {
            num: '02',
            title: '确认局域网旁路（skip-proxy / bypass-tun）生效',
            detail:
              '保留 192.168.0.0/16 等私有网段直连，确保无线 CarPlay、AirDrop 隔空投送、米家/HomeKit 智能家居控制以及局域网 NAS 访问不会绕道境外节点。',
          },
          {
            num: '03',
            title: '合理设置“包含所有网络”与苹果推送放行',
            detail:
              'iOS 的 VPN 配置选项中有一个“Include All Networks”开关，除非有极端的防泄漏需求，日常切勿勾选，否则会导致系统级 APNs 消息推送延迟、iCloud 照片同步卡顿甚至蓝牙热点共享异常。',
          },
          {
            num: '04',
            title: '利用快捷指令实现自动化场景切换',
            detail:
              '借助苹果自带的“快捷指令”自动化触发器，可以设置“打开特定 App 时自动连接代理”或“连接公司 Wi-Fi 时自动切换为直连模式”，兼顾续航与便捷性。',
          },
        ],
        subsections: [
          {
            id: 'ios-battery-and-dns',
            title: '续航优化与蜂窝网络下的 DNS 处理建议',
            body: [
              '部分用户反馈开启代理后 iPhone 待机掉电略快，这通常并非加密算法耗电，而是频繁的 UDP 心跳保活、异常节点的死循环重连或过于激进的定时测速唤醒了基带射频。建议在客户端设置中将自动测速间隔拉长至十分钟以上或改为按需手动触发，同时关闭不必要的 IPv6 隧道转发（国内三大运营商蜂窝网分配的 IPv6 地址在部分仅支持 IPv4 出口的机场节点上容易引发额外回落等待）。',
              '在 DNS 选择上，国内直连分流优先保留运营商本地 DNS 或阿里云/腾讯公共 DoH，境外域名交由节点远端解析（配合 Fake-IP），既能避免本地 DNS 污染，又能大幅缩短首次打开海外网页的握手延迟。',
            ],
          },
          {
            id: 'ios-cross-apple-ecosystem',
            title: '跨 iPadOS、Apple TV 与 Apple Silicon Mac 的协同用法',
            body: [
              '买断一次 Shadowrocket 或 Stash 后，只要登录的是同一个外区 Apple ID，不仅可以在 iPhone 与 iPad 上免费重复下载，搭载 M 系列芯片的 Apple Silicon Mac 以及 tvOS 17 以上的 Apple TV（如 Stash TV / Shadowrocket 兼容方案或官方 SFT）也能共享这套生态。在家庭客厅环境中，把 Apple TV 或闲置 iPad 配置为局域网透明代理网关，就能让游戏主机和流媒体盒子零配置享受分流服务。',
              '对于喜欢尝鲜新协议的用户，App Store 正式版更新通常略慢于 TestFlight 测试通道，但日常主力机仍建议优先停留在正式版，避免测试版偶发崩溃导致外出时无法正常联网。',
            ],
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'iOS 平台四大主流代理客户端价格、订阅兼容与特色对比',
      headers: ['客户端', '参考售价（美区）', '首选订阅格式', '内存控制表现', '核心优势与适用人群'],
      rows: [
        ['Shadowrocket', '$2.99 一次性买断', 'Base64 / 通用订阅', '优秀（轻量省电）', '性价比最高，协议跟进快，适合绝大多数 iOS 新手与主力用户'],
        ['Stash', '$3.99 起（含高级项）', 'Clash / Mihomo YAML', '良好（需精简规则集）', '完美同步桌面端 Clash 策略组，适合多端一致性要求高的用户'],
        ['Loon', '$5.99 一次性买断', '专属配置 / 通用订阅', '良好', '插件与脚本生态丰富，支持灵活的界面定制与去广告扩展'],
        ['sing-box (SFI)', '免费开源', 'sing-box JSON', '极佳（.srs 二进制规则）', '零费用、全苹果生态统一内核，适合会用 sub-store 的进阶用户'],
      ],
    },
    prosCons: {
      pros: [
        '基于苹果官方 Network Extension 沙盒运行，权限边界清晰，对系统底层稳定性破坏极小',
        '付费客户端生态成熟且大多采用买断制，协议更新紧跟前沿，支持 iCloud 多设备配置同步',
        '结合快捷指令与 Wi-Fi SSID 场景策略，能实现近乎无感的日常通勤网络切换',
      ],
      cons: [
        '50MB 内存红线客观存在，加载过大去广告规则集或重型脚本容易触发系统后台强杀',
        '外区 Apple ID 注册与充值对新手存在一定门槛，误用共享账号登录 iCloud 存在极高锁机风险',
        '系统同一时间仅允许激活一条 VPN 隧道，无法同时挂载代理客户端与公司原生 SSL VPN',
      ],
    },
    scenarios: [
      {
        title: 'iPhone + MacBook 双端办公用户',
        desc: '电脑端用 Clash Verge Rev，手机端用 Stash 导入同一条机场 Clash 订阅链接，所有地区策略组和流媒体分流保持完全一致。',
      },
      {
        title: '高频使用 CarPlay 与 HomeKit 的车主',
        desc: '正确配置 bypass-tun 私有网段直连并关闭 Include All Networks，既保证境外导航与音乐流媒体不断流，又不影响无线 CarPlay 握手。',
      },
      {
        title: '追求极致性价比的新手用户',
        desc: '自注册美区 Apple ID 充值礼品卡一次性购入 Shadowrocket，配合机场通用订阅与默认精简规则即可稳定使用多年。',
      },
    ],
    relatedFaqIds: ['faq-64', 'faq-66', 'faq-63'],
    relatedArticleUrls: [
      { label: 'Shadowrocket 订阅导入与自动更新教程', href: '/knowledge/clients/shadowrocket-subscription-import/' },
      { label: 'sing-box 安装与多端部署指南', href: '/knowledge/clients/sing-box-install-config/' },
      { label: '不同客户端订阅兼容性说明', href: '/knowledge/clients/client-subscription-compatibility/' },
      { label: 'Windows 代理客户端对比指南', href: '/knowledge/clients/windows-proxy-client-guide/' },
    ],
    sources: [
      'Apple Developer Documentation: NetworkExtension & NEPacketTunnelProvider Memory Limits',
      'Shadowrocket, Stash & Loon Official User Guides',
      'SagerNet sing-box Apple Platforms (SFI / SFM) Documentation',
    ],
  },
  {
    slug: 'client-subscription-compatibility',
    categorySlug: 'clients',
    url: '/knowledge/clients/client-subscription-compatibility/',
    code: 'KB-C12',
    categoryName: '第三方客户端教程',
    title: '不同客户端的订阅兼容性说明：Clash YAML、Base64 与 sing-box 格式对照',
    seoTitle: '不同客户端的订阅兼容性说明 - Clash YAML、Base64与sing-box格式对照 | 机场SSR',
    metaDescription:
      '彻底讲清机场订阅链接背后的三大主流格式（Base64 通用节点串、Clash/Mihomo YAML、sing-box JSON），解析 User-Agent 自动识别机制、常见导入报错根因及安全格式转换方案。',
    subtitle: '厘清同一条机场订阅为何在不同软件里表现迥异，掌握三大格式差异、UA 嗅探机制与安全转换边界',
    primaryKeyword: '客户端订阅兼容性',
    secondaryKeywords: ['Clash YAML与Base64区别', 'sing-box订阅格式', '订阅链接User-Agent', '机场订阅导入报错'],
    searchIntent: '格式科普与排障：帮助多设备用户理解各类订阅协议规范，快速解决“链接在电脑能用、在手机报错”的兼容难题',
    updatedAt: '2026-04-12',
    readTime: '10 分钟',
    author: '机场SSR 客户端工程组',
    layoutKind: 'client',
    entities: [
      { label: '三大主流格式', value: 'Base64 通用 URI 列表、Clash/Mihomo YAML、sing-box JSON' },
      { label: '自适应机制', value: '订阅后端根据 HTTP 请求头 User-Agent 动态下发对应格式' },
      { label: '流量元信息', value: 'HTTP 响应头 Subscription-Userinfo 传递已用流量与到期时间戳' },
      { label: '常见转换工具', value: 'Sub-Store（本地/自托管优先）、客户端内置解析器、开源 subconverter' },
    ],
    sections: [
      {
        id: 'sub-compat-why-fail',
        title: '为什么同一条订阅链接，在 Clash 里秒通，贴进 sing-box 却直接报错',
        body: [
          '多设备用户最常遇到的困惑之一是：明明刚刚从机场后台复制了同一条 https:// 开头的订阅网址，在 Windows 的 Clash Verge Rev 里导入丝滑顺畅，转头粘贴进 iPhone 的官方 sing-box（SFI）或老旧的 v2rayN 里却弹出“解析失败”、“Invalid JSON”或“节点数量为 0”。',
          '根源在于，“订阅链接”本身只是一个返回纯文本的 HTTPS 接口，而不同客户端内核就像讲不同方言的翻译官——它们期望服务器返回的文本数据结构完全不同。有的软件只认用 Base64 编码压缩的逐行节点链接，有的软件需要包含完整 proxies、proxy-groups 和 rules 字段的 YAML 配置文件，而新一代 sing-box 内核则严格要求符合特定版本 Schema 的 JSON 文档。如果订阅服务器返回的格式和客户端的解析器对不上号，就会立刻报错。',
        ],
      },
      {
        id: 'sub-three-formats-anatomy',
        title: '三大主流订阅格式的底层结构与能力边界',
        body: [
          '目前绝大多数正规机场（基于 Xboard、V2Board、SSPanel 等面板）与自建节点管理工具，对外分发的订阅文本几乎全部归属于以下三种格式。看懂它们的结构差异，你就能一眼判断任何导入失败的症结所在。',
        ],
        subsections: [
          {
            id: 'sub-format-base64',
            title: 'Base64 通用节点串：最古老也最轻量的“纯节点清单”',
            body: [
              '将几十条形如 ss://、vmess://、vless://、trojan:// 或 hysteria2:// 的单节点 URI 按换行符拼接，再整体做一次 Base64 编码，就是所谓的通用订阅。它的最大优势是跨软件兼容性极广——Shadowrocket、v2rayN、NekoBox 以及绝大多数安卓客户端都能直接解码。',
              '但它的短板也同样明显：Base64 订阅里只有干巴巴的节点服务器参数，完全不包含“分流规则”、“DNS 防污染配置”和“地区自动测速策略组”。因此，导入 Base64 订阅后，流量的分流全靠客户端自己本地携带的规则文件来兜底。',
            ],
          },
          {
            id: 'sub-format-clash-yaml',
            title: 'Clash / Mihomo YAML：自带全套分流策略的“一体化工程文件”',
            body: [
              'Clash 系客户端普及之后，YAML 成为机场最主流的交付标准。一份完整的 Mihomo YAML 订阅不仅列出了所有节点（proxies），还由机场运维预先编排好了“故障转移”、“自动测速”、“流媒体解锁”、“AI 专用”等策略组（proxy-groups），以及精确到域名与 IP 段的规则列表（rules）和 DNS 模块。',
              '需要注意一个小分支差异：原版 Clash 内核（已停更）不支持 VLESS REALITY、Hysteria2 和 TUIC 等新协议，只有 Mihomo（原 Clash.Meta）内核的客户端（如 Clash Verge Rev、Mihomo Party、Stash、FlClash）才能完整解析现代机场下发的扩展 YAML 字段。如果你拿着旧版 Clash for Windows 去导入包含 Hysteria2 节点的现代 YAML，必然会触发不支持的协议类型报错。',
            ],
          },
          {
            id: 'sub-format-singbox-json',
            title: 'sing-box JSON：强类型约束与版本敏感的新一代规范',
            body: [
              'sing-box 放弃了隐式默认行为，要求订阅直接输出标准 JSON，清晰声明 dns、inbounds、outbounds 与 route 流水线，并通过远程 .srs 二进制文件挂载规则集。它的执行效率和内存表现是三者中最好的，但对版本一致性最为挑剔：例如 1.11 与 1.12 版本对入站嗅探和路由 action 语法有明确调整，如果机场后端生成的 JSON 模板滞后于你手机里安装的最新官方 SFI 版本，客户端就会因为严格模式校验而拒绝加载。',
            ],
          },
        ],
        codeBlock: {
          lang: 'yaml',
          title: '同一节点在三种订阅格式中的典型表达形态对照',
          code: `# 1. Base64 通用格式（解码后为单行 URI，不含分流规则）
vless://00000000-0000-0000-0000-000000000000@hk.example.com:443?security=reality&sni=www.apple.com&fp=chrome#HK-01

# 2. Clash / Mihomo YAML 片段（同文件内置策略组与规则）
proxies:
  - name: "HK-01"
    type: vless
    server: hk.example.com
    port: 443
    uuid: 00000000-0000-0000-0000-000000000000
    tls: true
    servername: www.apple.com
    client-fingerprint: chrome

# 3. sing-box JSON 片段（强类型字段，配合 route 与 .srs rule-set）
# { "type": "vless", "tag": "HK-01", "server": "hk.example.com", "server_port": 443, "uuid": "0000..." }`,
        },
      },
      {
        id: 'sub-ua-sniffing-mechanism',
        title: '隐藏在幕后的关键机制：User-Agent 自动识别与 &flag 参数',
        body: [
          '现代机场面板通常只给你展示一条“万能订阅链接”，却宣称同时支持 Clash、Shadowrocket 和 sing-box。背后的秘密在于 HTTP 请求头里的 User-Agent（简称 UA）嗅探：当 Clash Verge Rev 拉取订阅时，它会把自己的 UA 标成 clash-verge/v2.x 或 clash.meta，服务器识别后立刻吐出 Mihomo YAML；当 Shadowrocket 拉取同一网址时，服务器看到 Shadowrocket 字样，便自动切换输出 Base64 或小火箭专属格式；而当 sing-box 客户端访问时，若面板已适配，则会返回 sing-box JSON。',
          '这套智能识别偶尔也会“翻车”。最常见的两种翻车场景是：第一，用户在客户端设置里手动把自定义 User-Agent 改成了浏览器 UA（如 Mozilla/5.0），导致服务器误以为是浏览器访问，只返回了一段 Base64 乱码，Clash 导入直接报 YAML 语法错误；第二，某些较老的机场面板尚未识别最新款客户端的 UA（例如刚发布的新锐 GUI），此时只需在订阅链接末尾手动追加面板支持的强制参数（常见的如 &flag=clash、&flag=meta、&flag=shadowrocket 或 &flag=singbox），就能绕过自动识别，强制服务器吐出指定格式。',
        ],
        callout: {
          type: 'tip',
          title: '如何一秒验证订阅链接到底返回了什么格式',
          text: '如果怀疑格式不匹配，切勿把带 Token 的私密链接贴进陌生的在线调试网站。你可以直接在本机终端运行 curl -A "clash.meta" -I "你的订阅链接" 查看响应头中的 Subscription-Userinfo 与 Content-Type，或在本地安全环境中查看返回内容的前三行：以 proxies: 或 port: 开头的是 Clash YAML，以 { 开头的是 sing-box JSON，而一整段无空格英文字母加等号的则是 Base64 节点串。',
        },
      },
      {
        id: 'sub-conversion-workflow',
        title: '当客户端与机场格式不兼容时的安全解决路径',
        body: [
          '如果你钟爱的客户端（比如官方 SFI 或某款小众桌面壳）恰好不被当前机场的原生订阅支持，完全没必要强行更换机场。按安全优先级从高到低，推荐依次采用下面四步解决兼容问题：',
        ],
        steps: [
          {
            num: '01',
            title: '优先核查机场后台的专用链接或 &flag 参数',
            detail:
              '先登录机场用户面板检查“订阅中心”是否折叠了 Clash Meta、sing-box 或通用订阅切换按钮，这是零风险且无需中转的最优解。',
          },
          {
            num: '02',
            title: '检查客户端自身是否已内置多格式解析',
            detail:
              '诸如 Hiddify、Karing、Mihomo Party 以及新版 v2rayN 均内置了跨格式解析或本地 Sub-Store 模块，直接喂入原链接即可在设备本地完成格式转译，凭证绝不外泄。',
          },
          {
            num: '03',
            title: '进阶用户部署本地或私有 Sub-Store',
            detail:
              '若需要将多条不同格式的机场订阅合并、去重并输出给特定版本的 sing-box JSON 或 Clash YAML，建议在本地电脑、家用 NAS 或自己的云服务器上运行开源 Sub-Store，把所有订阅 Token 牢牢掌握在自己手中。',
          },
          {
            num: '04',
            title: '审慎对待公共在线订阅转换后端',
            detail:
              '互联网上免费公开的第三方订阅转换网址会直接接收到你的完整订阅地址与节点密码。如果实在无法本地转换、仅作临时测试，事后务必立即在机场面板点击“重置订阅链接”以废止旧 Token。',
          },
        ],
        subsections: [
          {
            id: 'sub-userinfo-and-provider',
            title: '读懂 Subscription-Userinfo 响应头与 Proxy Provider 托管差异',
            body: [
              '当你把一条订阅导入 Clash Verge Rev、Mihomo Party 或 Shadowrocket 后，界面之所以能自动显示“已用 42.5 GB / 总计 200 GB，到期日 2026-08-01”，并不是因为配置文件正文中写死了这些数字，而是订阅服务器在 HTTP 响应头里附带了一行标准字段：Subscription-Userinfo: upload=...; download=...; total=...; expire=...。如果经过某些简陋的第三方中转或反代转换工具，这行响应头常常会被意外剥离，导致客户端里的流量进度条瞬间消失。',
              '另外，进阶玩家经常把“完整订阅”和“Proxy Provider（节点集合）”混为一谈。完整 Clash YAML 订阅既管节点又管分流规则，每次更新都会整体覆盖；而 Proxy Provider 只是把机场返回的纯节点列表挂载到你自己编写的主配置文件里，让你在享受机场自动同步新节点的同时，永久保留个人定制的 DNS 策略、AI 专用分组与内网直连规则。',
            ],
          },
          {
            id: 'sub-encoding-and-tls-pitfalls',
            title: '容易被忽视的编码、换行符与 TLS 证书兼容陷阱',
            body: [
              '在排查跨软件导入报错时，除了格式本身不匹配，还有三类隐蔽细节经常作祟：一是部分机场在 Base64 编码节点名时混入了特殊 Emoji 表情或未做 URL 编码的空格，导致严格校验器直接跳过整条记录；二是手动复制链接时不小心带入了不可见的全角空格或末尾换行符，引发 HTTP 400 请求错误；三是某些低成本机场使用了自签名或已过期的中间证书，老版本客户端因缺少根证书链而报 SSL 握手失败。遇到这类问题时，先核对订阅域名能否在系统浏览器里正常建立 HTTPS 锁标连接，往往能省去大量弯路。',
              '此外，不同客户端对订阅更新频率的默认宽容度也各不相同：如果机场面板设置了防爬虫限流（例如每分钟最多请求三次），在多台设备同时开启“打开即刷新”或短时间内反复点击手动更新，就可能触发 429 频率限制导致拉取空白。合理错开多设备的自动刷新周期，是保持跨端订阅长期稳定的小窍门。',
            ],
          },
        ],
      },
    ],
    comparisonTable: {
      caption: '主流客户端与三大机场订阅格式的原生兼容性对照矩阵',
      headers: ['客户端名称', 'Base64 通用串', 'Clash / Mihomo YAML', 'sing-box JSON', '兼容性备注'],
      rows: [
        ['Clash Verge Rev / Mihomo Party', '需本地转换或聚合', '原生完整支持（首选）', '不支持', '支持 Mihomo 扩展协议与策略组'],
        ['Shadowrocket（小火箭）', '原生完整支持（首选）', '支持基础节点解析', '不支持', '导入 YAML 时不完全还原复杂策略组'],
        ['Stash（iOS / macOS）', '支持基础节点', '原生完整支持（首选）', '不支持', '高度对齐 Mihomo YAML 语法'],
        ['官方 sing-box（SFA/SFI/SFM）', '不支持', '不支持', '原生完整支持（首选）', '需匹配对应大版本 JSON Schema'],
        ['v2rayN / Hiddify', '原生完整支持', '支持解析节点与基础分流', '原生支持', '多内核兼容能力最强的跨格式梯队'],
      ],
    },
    prosCons: {
      pros: [
        '理解 UA 自动识别与三大格式差异后，面对任意跨平台客户端切换都能快速定位报错原因',
        '善用客户端内置解析器或私有 Sub-Store，可在不泄露订阅 Token 的前提下打通所有终端',
        '保留 Subscription-Userinfo 响应头可让不同客户端同步展示剩余流量与套餐有效期',
      ],
      cons: [
        '各代理内核演进路线尚未完全统一，sing-box 与 Mihomo 之间的配置无法做到直接互换',
        '部分老旧机场面板未适配最新客户端 UA，导致新手在不知情的情况下频繁遭遇导入失败',
        '盲目使用搜索引擎上的公共在线转换网站存在订阅泄露、流量被盗刷的真实安全隐患',
      ],
    },
    scenarios: [
      {
        title: '跨平台家庭设备共享同一套餐',
        desc: 'Windows 电脑走 Clash Verge Rev 拉取 YAML，iPhone 走 Shadowrocket 拉取 Base64，两条请求指向同一个订阅地址，由面板 UA 嗅探自动分流下发。',
      },
      {
        title: '老机场迁移至官方 sing-box 客户端',
        desc: '由于老机场尚未提供 1.12 版 JSON 订阅，在本地 NAS 部署私有 Sub-Store 挂载模板，一键生成合规的 .srs 规则集配置供 SFI/SFA 订阅。',
      },
      {
        title: '排查“订阅更新成功但节点数为 0”故障',
        desc: '检查客户端自定义 UA 是否被误改，并在链接尾部尝试追加 &flag=meta 测试，两分钟内即可确认是格式错配还是内核版本过旧。',
      },
    ],
    relatedFaqIds: ['faq-44', 'faq-45', 'faq-46', 'faq-59'],
    relatedArticleUrls: [
      { label: '什么是订阅转换与隐私风险边界', href: '/knowledge/subscribe/what-is-subscription-converter/' },
      { label: 'sing-box 安装与 JSON 配置教程', href: '/knowledge/clients/sing-box-install-config/' },
      { label: 'Shadowrocket 订阅导入与刷新教程', href: '/knowledge/clients/shadowrocket-subscription-import/' },
      { label: 'SSR 订阅格式与历史演进说明', href: '/articles/ssr-subscription-guide/' },
    ],
    sources: [
      'Mihomo (Clash.Meta) Configuration Specification & Proxy Provider Docs',
      'SagerNet sing-box Configuration Schema Documentation',
      'Sub-Store Open Source Project Architecture & SIP008 Standard',
    ],
  },
];
