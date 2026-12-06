import { unifiedBrands, type UnifiedBrand } from './brands/index';
import { longformArticles } from './articles/longformArticles';
import { expandedLegacyArticles } from './articles/expandedLegacyArticles';

export { unifiedBrands, type UnifiedBrand };

export interface BrandPlan {
  name: string;
  priceMonthly: string;
  traffic: string;
  multiplier: string;
  devices: string;
  notes: string;
}

export type BrandRecordData = UnifiedBrand;

export const brands: UnifiedBrand[] = unifiedBrands;

export interface ProtocolRecord {
  slug: string;
  code: string;
  name: string;
  category: string;
  transport: string;
  encryption: string;
  antiCensorship: string;
  status: '推荐主力' | '高速补充' | '过渡兼容' | '历史归档';
  summary: string;
  principle: string;
  workflow: string[];
  features: string[];
  pros: string[];
  cons: string[];
  compatibility: { platform: string; clients: string; support: string }[];
  related: string[];
  faqs: { q: string; a: string }[];
}

export const protocols: ProtocolRecord[] = [
  {
    slug: 'reality',
    code: 'PRT-01',
    name: 'VLESS + REALITY',
    category: '无自签证书 TLS 伪装协议',
    transport: 'TCP + XTLS-Vision',
    encryption: 'TLS 1.3 (借用目标站点真实证书)',
    antiCensorship: '极强（消除 TLS 指纹与证书特征）',
    status: '推荐主力',
    summary: '通过借用真实外部网站的 TLS 1.3 证书与握手特征，彻底消除代理服务器自建域名的主动探测指纹。',
    principle: 'REALITY 在服务端与客户端之间通过预共享的 X25519 公私钥对在 TLS ClientHello 的 SessionID 字段中植入临时认证信息。合法客户端会直接进入加密隧道；而未携带认证信息的探测请求会被透明转发给目标真实站点，使探针看到完全真实的第三方 TLS 证书链。',
    workflow: [
      '客户端使用 uTLS 模拟 Chrome/Safari 指纹发起 TLS 1.3 ClientHello，并在 SessionID 中写入经过 X25519 协商的鉴权载荷。',
      '服务端验证 SessionID 中的临时密钥是否合法；若不合法，直接将 TCP 连接透明中继至预设的真实目标网站。',
      '若鉴权通过，服务端返回伪造但与真实目标一致的 ServerHello 响应，随后切换至 XTLS-Vision 流控模式，避免 TLS-in-TLS 嵌套特征。',
    ],
    features: ['无需购买域名与申请 SSL 证书', '有效抵御中间人主动探测', '配合 XTLS-Vision 消除数据包长度特征', '支持 uTLS 浏览器指纹伪装'],
    pros: ['部署成本极低且隐蔽性处于当前第一梯队', '无 TLS-in-TLS 双重加密开销，吞吐量接近裸奔'],
    cons: ['必须精确选择低延迟且支持 TLS 1.3 + X25519 的目标回落站点', '不支持通过 Cloudflare 等 CDN 代理中转'],
    compatibility: [
      { platform: 'Windows / macOS / Linux', clients: 'Clash Verge Rev, sing-box, v2rayN, Nekoray', support: '原生支持' },
      { platform: 'iOS / iPadOS', clients: 'Shadowrocket, Stash, Sing-box VT', support: '原生支持' },
      { platform: 'Android', clients: 'v2rayNG, NekoBox, Clash Meta for Android', support: '原生支持' },
    ],
    related: ['VLESS', 'Trojan', 'Hysteria2'],
    faqs: [
      { q: 'REALITY 和传统 VLESS + WS + TLS 有什么区别？', a: 'WS + TLS 需要自己购买域名和证书，可套 CDN 隐藏 IP；REALITY 无需域名，直接直连伪装成大厂站点，速度更快且无特征。' },
      { q: '目标网站（dest）选错了会怎样？', a: '如果目标站点不支持 TLS 1.3 或启用了不兼容的扩展，会导致握手失败或特征暴露。' },
    ],
  },
  {
    slug: 'hysteria2',
    code: 'PRT-02',
    name: 'Hysteria2',
    category: '基于 QUIC 的暴力拥塞控制协议',
    transport: 'UDP / QUIC (HTTP/3 伪装)',
    encryption: 'TLS 1.3 + Salamander 混淆（可选）',
    antiCensorship: '中强（伪装为标准 HTTP/3 流量）',
    status: '高速补充',
    summary: '基于改进版 QUIC 协议与 Brutal 拥塞控制算法，专为高丢包、高延迟跨境公网链路设计的极速代理协议。',
    principle: '传统 TCP 协议在遇到 3% 以上丢包时会触发指数级降速。Hysteria2 在 UDP/QUIC 之上实现了自定义的 Brutal 发包率控制：客户端与服务端协商物理带宽上限，以恒定速率推送数据包并配合高效重传，在丢包率较高的跨洋直连链路上仍能保持流畅。',
    workflow: [
      '客户端与服务端建立基于 QUIC 的 TLS 1.3 连接，并在 HTTP/3 请求头中进行鉴权。',
      '若非合法客户端访问，服务端返回标准的 HTTP/3 伪装网页响应。',
      '隧道建立后，双方依据 Brutal 算法按固定速率窗口发送 QUIC 帧，绕过传统慢启动瓶颈。',
    ],
    features: ['对高丢包率网络具有极强吞吐恢复能力', '支持端口跳跃规避 UDP QoS 限速', '内置 HTTP/3 Masquerade 伪装'],
    pros: ['在晚高峰直连美西/欧洲节点时速度远超 TCP 类协议', '首包延迟低，网页与流媒体起播极快'],
    cons: ['部分地区运营商对长时间大流量 UDP 存在 QoS 阻断，需开启端口跳跃', '耗电量略高于纯 TCP 协议'],
    compatibility: [
      { platform: 'Windows / macOS / Linux', clients: 'Clash Verge Rev (Mihomo), sing-box, v2rayN', support: '原生支持' },
      { platform: 'iOS / iPadOS', clients: 'Shadowrocket, Stash, Loon', support: '原生支持' },
      { platform: 'Android', clients: 'NekoBox, v2rayNG, Clash Meta for Android', support: '原生支持' },
    ],
    related: ['TUIC', 'REALITY', 'Shadowsocks'],
    faqs: [
      { q: '专线机场有必要用 Hysteria2 吗？', a: 'IEPL/IPLC 专线本身丢包接近 0%，使用 Shadowsocks-2022 或 Trojan 通常更省电且稳定；Hysteria2 更适合直连或弱网 Wi-Fi 环境。' },
    ],
  },
];

export const protocolMatrix = [
  { name: 'Shadowsocks', slug: 'reality', year: '2012', layer: 'SOCKS5 / AEAD', status: '基础兼容' },
  { name: 'ShadowsocksR', slug: 'reality', year: '2015', layer: '混淆扩展', status: '历史归档' },
  { name: 'VMess', slug: 'reality', year: '2016', layer: 'V2Ray 核心', status: '过渡兼容' },
  { name: 'Trojan', slug: 'reality', year: '2019', layer: 'TLS 443 伪装', status: '稳定主力' },
  { name: 'VLESS', slug: 'reality', year: '2020', layer: '无状态传输', status: '核心底座' },
  { name: 'REALITY', slug: 'reality', year: '2023', layer: 'TLS 借壳伪装', status: '当前旗舰' },
  { name: 'Hysteria2', slug: 'hysteria2', year: '2023', layer: 'QUIC / Brutal', status: '弱网高速' },
  { name: 'TUIC v5', slug: 'hysteria2', year: '2023', layer: 'QUIC / 0-RTT', status: '低延迟备选' },
];

export interface ClientGuide {
  slug: string;
  code: string;
  name: string;
  platform: 'Windows / macOS / Linux' | '跨平台核心' | 'iOS / macOS' | 'Android';
  version: string;
  kernel: string;
  license: string;
  summary: string;
  steps: { num: string; title: string; detail: string; code?: string; lang?: string }[];
  warnings: string[];
  troubleshooting: { symptom: string; fix: string }[];
}

export const clientGuides: ClientGuide[] = [
  {
    slug: 'clash-verge-rev',
    code: 'CLI-01',
    name: 'Clash Verge Rev',
    platform: 'Windows / macOS / Linux',
    version: 'v2.1.2 (Mihomo v1.19+)',
    kernel: 'Mihomo (Clash.Meta)',
    license: 'GPL-3.0 开源',
    summary: '桌面端最主流的 Mihomo 内核图形客户端，原生支持 TUN 虚拟网卡、REALITY、Hysteria2 与覆写脚本。',
    steps: [
      {
        num: 'STEP 01',
        title: '核验内核与系统服务权限',
        detail: '安装完成后进入「设置 → Clash 内核」，确认已切换为 Mihomo (Alpha/Release)。若需接管终端或游戏流量，点击「服务模式」旁边的安装按钮授予系统服务权限。',
      },
      {
        num: 'STEP 02',
        title: '导入机场订阅并配置全局覆写',
        detail: '在「订阅」页粘贴机场提供的订阅 URL 并点击导入。建议在全局扩展配置中开启 Fake-IP DNS 防泄漏模板：',
        lang: 'yaml',
        code: `dns:\n  enable: true\n  enhanced-mode: fake-ip\n  fake-ip-range: 198.18.0.1/16\n  nameserver:\n    - https://dns.alidns.com/dns-query\n    - https://doh.pub/dns-query`,
      },
      {
        num: 'STEP 03',
        title: '启用 TUN 模式或系统代理',
        detail: '日常浏览网页仅需打开「系统代理」；若使用 Docker、Git SSH 或桌面端 AI 客户端，请开启「TUN 模式」并选择 gvisor 堆栈以实现稳定分流。',
      },
    ],
    warnings: [
      '不要同时开启多个代理软件的 TUN 虚拟网卡，否则会导致路由表冲突断网。',
      'Windows 下若开启系统代理后浏览器仍无法访问，请检查是否安装了冲突的安全软件代理插件。',
    ],
    troubleshooting: [
      { symptom: '订阅更新提示 TLS 握手超时', fix: '勾选订阅设置中的「使用代理更新」或临时切换机场备用订阅域名。' },
      { symptom: '开启 TUN 后国内网站变慢', fix: '检查 DNS nameserver 是否错误填入了境外 DoH，确保国内域名由 223.5.5.5 解析。' },
    ],
  },
  {
    slug: 'sing-box-core',
    code: 'CLI-02',
    name: 'sing-box 核心引擎',
    platform: '跨平台核心',
    version: 'v1.11.0+',
    kernel: 'sing-box 原生',
    license: 'GPL-3.0 开源',
    summary: '新一代高性能通用代理平台，统一支持 rule-set 二进制规则集、TUN、VLESS REALITY 与 Hysteria2。',
    steps: [
      {
        num: 'STEP 01',
        title: '准备标准 JSON 配置文件',
        detail: 'sing-box 1.11+ 移除了旧版 inbound 中的部分全局嗅探字段，需在 route.rules 中显式使用 action: sniff：',
        lang: 'json',
        code: `{\n  "route": {\n    "rules": [\n      { "action": "sniff" },\n      { "protocol": "dns", "action": "hijack-dns" },\n      { "rule_set": "geosite-cn", "outbound": "direct" }\n    ]\n  }\n}`,
      },
      {
        num: 'STEP 02',
        title: '校验配置并启动服务',
        detail: '在终端执行配置校验命令，确认无语法与版本弃用警告后再启动：',
        lang: 'bash',
        code: `sing-box check -c /etc/sing-box/config.json\nsing-box run -c /etc/sing-box/config.json`,
      },
    ],
    warnings: ['sing-box 对配置版本非常敏感，升级大版本前务必阅读迁移日志。'],
    troubleshooting: [
      { symptom: '启动报错 unknown field sniff', fix: '已升级至 1.11+ 内核，请将 inbound 内的 sniff 字段迁移至 route.rules。' },
    ],
  },
];

export const clientPlatforms = [
  { os: 'Windows', items: ['Clash Verge Rev', 'Mihomo Party', 'v2rayN'], href: '/clients/clash-verge-rev/' },
  { os: 'macOS', items: ['Clash Verge Rev', 'Surge 5', 'sing-box'], href: '/clients/clash-verge-rev/' },
  { os: 'iOS / iPadOS', items: ['Shadowrocket', 'Stash', 'Quantumult X'], href: '/clients/clash-verge-rev/' },
  { os: 'Android', items: ['v2rayNG', 'NekoBox', 'Clash Meta'], href: '/clients/sing-box-core/' },
  { os: 'Linux / Router', items: ['sing-box', 'OpenClash', 'ShellCrash'], href: '/clients/sing-box-core/' },
];

export interface ArticleRecord {
  slug: string;
  code: string;
  category: string;
  title: string;
  subtitle: string;
  updatedAt: string;
  readTime: string;
  author: string;
  entities: { label: string; value: string }[];
  sections: { id: string; title: string; body: string[]; callout?: string }[];
  relatedLinks: { label: string; href: string }[];
}

export const articles: ArticleRecord[] = [
  ...longformArticles,
  ...expandedLegacyArticles,
];

export interface DiagnosticRecord {
  slug: string;
  code: string;
  title: string;
  severity: 'HIGH' | 'MEDIUM';
  symptom: string;
  causes: string[];
  checks: { step: string; cmd: string }[];
  solutions: string[];
  verification: string;
}

export const diagnostics: DiagnosticRecord[] = [
  {
    slug: 'dns-leak-and-latency',
    code: 'DIA-01',
    title: 'DNS 泄漏与网页首包延迟异常诊断流程',
    severity: 'HIGH',
    symptom: '代理节点测速可达 300Mbps，但浏览器打开境外网页依然卡顿 3–5 秒，或流媒体提示所在地区不可用。',
    causes: [
      '客户端未开启 Fake-IP 或远程 DNS 劫持，导致域名在本地运营商直接解析并返回污染/国内 CDN IP。',
      '系统启用了 IPv6，但代理客户端未接管 IPv6 DNS 请求。',
      '浏览器开启了自带的 DoH（安全 DNS），绕过了系统代理与 TUN 分流。',
    ],
    checks: [
      { step: 'CHECK 01 // 验证本地 DNS 解析出口', cmd: 'nslookup chatgpt.com' },
      { step: 'CHECK 02 // 检查浏览器安全 DNS 设置', cmd: 'chrome://settings/security -> 关闭或改为与系统一致' },
    ],
    solutions: [
      '在 Clash Verge Rev / Mihomo 中开启 enhanced-mode: fake-ip，确保所有未命中直连规则的域名由远端节点解析。',
      '在 Chrome / Edge 中关闭「使用安全 DNS」，避免浏览器绕过本地分流引擎。',
      '若本地网络不支持完整 IPv6 代理，在客户端配置中设置 ipv6: false。',
    ],
    verification: '访问 browserleaks.com/dns，确认返回的 DNS 解析服务器完全位于目标节点所属国家/地区，无境内运营商 IP。',
  },
  {
    slug: 'tls-handshake-timeout',
    code: 'DIA-02',
    title: 'TLS / REALITY 握手超时排查树',
    severity: 'MEDIUM',
    symptom: '节点延迟测试显示 Timeout，日志报错 "tls: handshake timeout" 或 "context deadline exceeded"。',
    causes: [
      '本地系统时间与标准 UTC 时间偏差超过 90 秒，导致 TLS 证书与 VMess/REALITY 时间戳校验失败。',
      '服务器目标伪装域名（dest）被阻断或不可达。',
    ],
    checks: [
      { step: 'CHECK 01 // 校准系统时间', cmd: 'w32tm /resync  # Windows 管理员终端' },
      { step: 'CHECK 02 // 测试目标端口连通性', cmd: 'Test-NetConnection -ComputerName example.com -Port 443' },
    ],
    solutions: [
      '开启操作系统「自动同步时间」，确保时钟误差小于 30 秒。',
      '更新机场订阅，确认节点端口与入口域名未发生变更。',
    ],
    verification: '客户端核心日志中出现 "outbound/vless: connection established" 且延迟恢复正常数值。',
  },
];

export const pricingTiers = [
  {
    tier: 'TIER 01 // 极客轻量档',
    priceRange: '¥10 – ¥19 / 月',
    traffic: '80 GB – 150 GB',
    multiplier: '1.0x（部分冷门 0.5x）',
    cycle: '月付 / 季付',
    routeType: '公网 BGP 中转或直连 REALITY',
    scenario: '日常查资料、GitHub、AI 对话、轻度流媒体',
    source: '2026 Q4 抽样轻量机场公开区间均值',
  },
  {
    tier: 'TIER 02 // 均衡主力档',
    priceRange: '¥20 – ¥39 / 月',
    traffic: '150 GB – 400 GB',
    multiplier: '1.0x 全节点标准',
    cycle: '月付 / 半年付 / 年付',
    routeType: '双入口 IEPL 专线 + BGP 冗余',
    scenario: '4K 视频流媒体、远程办公、稳定多设备同时在线',
    source: '2026 Q4 抽样主力专线机场公开区间均值',
  },
  {
    tier: 'TIER 03 // 高频专业档',
    priceRange: '¥45 – ¥98 / 月',
    traffic: '500 GB – 1000 GB',
    multiplier: '1.0x（含独立原生 IP 组）',
    cycle: '月付 / 年付',
    routeType: '多地 IEPL / 沪日深港 IPLC',
    scenario: '重度 AI 开发、高频跨国会议、多终端工作室',
    source: '2026 Q4 抽样高阶专线公开区间均值',
  },
  {
    tier: 'TIER 04 // 企业定制档',
    priceRange: '¥120 – ¥300+ / 月',
    traffic: '1200 GB – 3000 GB',
    multiplier: '1.0x + SLA 保障',
    cycle: '月付 / 对公合同',
    routeType: '物理 IPLC 独占通道 + 静态家宽/原生 IP',
    scenario: '跨境电商团队、多地区独立 IP 合规业务、团队共享',
    source: '2026 Q4 抽样企业级服务商公开报价',
  },
];

export const searchIndex = [
  {
    title: '机场知识库（六大分类 60 篇深度百科与教程）',
    category: '知识库',
    href: '/knowledge/',
    tags: ['知识库', '机场基础', '代理协议', 'Clash教程', '订阅配置', '线路技术', '故障排查'],
    summary: '涵盖机场基础知识、SSR与现代代理协议、Clash/Shadowrocket客户端教程、订阅配置、线路技术与故障排查的完整知识中心。',
  },
  {
    title: '机场常见问题 FAQ 中心（80 问独立问答与关键词检索）',
    category: 'FAQ 中心',
    href: '/faq/',
    tags: ['FAQ', '常见问题', '订阅', '倍率', 'Clash', 'Shadowrocket', 'IEPL', 'DNS', '超时'],
    summary: '80 条独立问答覆盖机场基础、购买套餐、品牌资料、SSR订阅、Clash/Mihomo、iOS小火箭、线路协议与故障排查。',
  },
  {
    title: '2026 机场推荐指南（稳定 / 靠谱 / 性价比 / 专线）',
    category: '机场推荐',
    href: '/recommend/',
    tags: ['机场推荐', '2026机场推荐', '稳定机场', '便宜机场', '专线机场', '月付机场'],
    summary: '涵盖稳定、靠谱、高性价比、专线、月付、年付、AI 与流媒体场景的 2026 机场推荐总览。',
  },
  {
    title: '2026 机场排行榜（12 家收录品牌横向对比）',
    category: '机场排行',
    href: '/ranking/',
    tags: ['机场排行', '机场排行榜', '边缘节点', '速界', '快狸', '可信云', '大佬云'],
    summary: '清晰区分商业展示顺序与客观核验状态的 12 家机场品牌横向对比。',
  },
  {
    title: '统一机场套餐价格中心（月付 / 季付 / 半年付 / 年付 / 一次性）',
    category: '套餐价格',
    href: '/plans/',
    tags: ['机场套餐', '机场价格', '月付', '年付', '一次性', '优惠码'],
    summary: '全站 12 家机场真实公开套餐价格透明汇总，支持按品牌、线路、周期筛选。',
  },
  {
    title: '机场品牌横向对比中心',
    category: '品牌对比',
    href: '/compare/',
    tags: ['品牌对比', '机场对比', '边缘节点', '速界', '快狸', '光年梯', '极连云'],
    summary: '自选 2–4 家机场横向对比 Logo、价格、流量、倍率、线路、协议与 AI/流媒体支持。',
  },
  ...brands.map((b) => ({
    title: `${b.name} (${b.englishName})`,
    category: '品牌评测',
    href: `/airports/${b.slug}/`,
    tags: [b.category, ...b.protocolSupport, ...b.aliases],
    summary: `${b.monthlyPrice} · ${b.routeTypes} · ${b.brandPositioning}`,
  })),
  ...protocols.map((p) => ({
    title: p.name,
    category: '协议百科',
    href: `/protocols/${p.slug}/`,
    tags: [p.transport, p.category],
    summary: p.summary,
  })),
  ...clientGuides.map((c) => ({
    title: c.name,
    category: '客户端手册',
    href: `/clients/${c.slug}/`,
    tags: [c.platform, c.kernel],
    summary: c.summary,
  })),
  ...articles.map((a) => ({
    title: a.title,
    category: '技术专题',
    href: `/articles/${a.slug}/`,
    tags: [a.category],
    summary: a.subtitle,
  })),
  ...diagnostics.map((d) => ({
    title: d.title,
    category: '故障诊断',
    href: `/diagnostics/${d.slug}/`,
    tags: [d.severity, d.code],
    summary: d.symptom,
  })),
  {
    title: '2026 机场四档套餐价格与倍率基准研究',
    category: '价格研究',
    href: '/pricing/2026-airport-tier-index/',
    tags: ['价格', '倍率', '流量', 'IEPL'],
    summary: '静态四档价格区间、流量配额、倍率规则与适用场景客观数据报告。',
  },
];
