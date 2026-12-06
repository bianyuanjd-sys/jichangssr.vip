export interface BrandPlan {
  name: string;
  priceMonthly: string;
  traffic: string;
  multiplier: string;
  devices: string;
  notes: string;
}

export interface BrandRecordData {
  slug: string;
  code: string;
  name: string;
  englishName: string;
  category: 'IEPL专线' | 'IPLC内网' | 'BGP中转' | '直连实验';
  tier: '企业级' | '主力主力' | '高性价比' | '极客轻量';
  lineStatus: '全专线已核验' | '多线混合' | '直连优化中';
  reviewStatus: '已实测归档' | '持续监测中' | '待复测';
  updatedAt: string;
  planSummary: string;
  protocols: string[];
  clients: string[];
  regions: string[];
  latencyAvg: string;
  peakSpeed: string;
  summary: string;
  overview: string[];
  plans: BrandPlan[];
  nodes: { region: string; route: string; multiplier: string; unlock: string; status: string }[];
  benchmarks: { time: string; isp: string; node: string; speed: string; rtt: string; loss: string }[];
  pros: string[];
  cons: string[];
  audience: string[];
  faqs: { q: string; a: string }[];
}

export const brands: BrandRecordData[] = [
  {
    slug: 'xunlei-cloud-node',
    code: 'ARC-01',
    name: '云帆高速档案',
    englishName: 'YUNFAN EXPRESS',
    category: 'IEPL专线',
    tier: '主力主力',
    lineStatus: '全专线已核验',
    reviewStatus: '已实测归档',
    updatedAt: '2026-12-01',
    planSummary: '¥24/月起 · 150GB–1200GB · 1x 全节点倍率',
    protocols: ['Shadowsocks-2022', 'Trojan', 'Hysteria2'],
    clients: ['Clash Verge Rev', 'Mihomo Party', 'Shadowrocket', 'sing-box'],
    regions: ['香港', '日本', '新加坡', '台湾', '美国', '英国'],
    latencyAvg: '21 ms',
    peakSpeed: '920 Mbps',
    summary: '采用深圳/上海双入口 IEPL 跨境专线，晚高峰 4K 流媒体与低延迟 SSH 连接表现稳定。',
    overview: [
      '云帆高速自 2022 年起运营，核心架构采用国内 BGP 多线接入深圳与上海入口，通过二层以太网专线（IEPL）直达香港与新加坡机房。',
      '所有常规节点保持 1.0x 流量倍率，支持 Shadowsocks-2022 与 Trojan 双协议栈，并提供独立 Hysteria2 备用分组以应对极端 UDP 丢包环境。',
    ],
    plans: [
      { name: 'STD-150 标准版', priceMonthly: '¥24 / 月', traffic: '150 GB', multiplier: '1.0x', devices: '5 台', notes: '全节点解锁流媒体' },
      { name: 'PRO-400 进阶版', priceMonthly: '¥48 / 月', traffic: '400 GB', multiplier: '1.0x', devices: '8 台', notes: '含 AI 专属原生 IP 分组' },
      { name: 'MAX-1200 团队版', priceMonthly: '¥118 / 月', traffic: '1200 GB', multiplier: '1.0x', devices: '不限设备', notes: '提供独立工单与 SLA 监测' },
    ],
    nodes: [
      { region: '香港 HKG', route: '深圳 IEPL → HK BGP', multiplier: '1.0x', unlock: 'Netflix / YouTube / AI', status: 'ONLINE' },
      { region: '日本 TYO', route: '上海 IEPL → TYO IIJ', multiplier: '1.0x', unlock: 'Abema / DMM / AI', status: 'ONLINE' },
      { region: '新加坡 SGP', route: '深圳 IEPL → SG Equinix', multiplier: '1.0x', unlock: 'ChatGPT / Claude / TikTok', status: 'ONLINE' },
      { region: '美国 SJC', route: '上海中继 → 美西 CN2', multiplier: '1.0x', unlock: 'Hulu / HBO / Gemini', status: 'ONLINE' },
    ],
    benchmarks: [
      { time: '2026-11-28 21:30', isp: '上海电信 1000M', node: 'HKG-IEPL-02', speed: '864 Mbps', rtt: '19 ms', loss: '0.0%' },
      { time: '2026-11-28 21:45', isp: '广州联通 500M', node: 'SGP-IEPL-01', speed: '472 Mbps', rtt: '34 ms', loss: '0.0%' },
      { time: '2026-11-29 22:10', isp: '北京移动 1000M', node: 'TYO-IEPL-03', speed: '710 Mbps', rtt: '42 ms', loss: '0.2%' },
    ],
    pros: ['深圳/上海双 IEPL 入口冗余，单线故障自动切换', '全节点统一 1.0x 倍率，流量消耗可预测', '原生 IP 分组对 AI 与流媒体兼容性良好'],
    cons: ['不提供 10 元以下超低价入门套餐', '部分冷门欧洲节点仅支持 Trojan 协议'],
    audience: ['需要全天候低延迟开发与远程 SSH 的工程师', '晚高峰高频使用 4K 流媒体与 AI 工具的用户'],
    faqs: [
      { q: '是否支持 Mihomo (Clash Meta) 内核订阅？', a: '支持。后台提供标准 Clash Meta / sing-box / Shadowrocket 原生配置下发，无需第三方转换。' },
      { q: '如何验证其确实使用了专线而非公网中转？', a: '实测深圳至香港节点全程 RTT 稳定在 19ms 以内且无公网国际出口跳数，晚高峰无明显抖动。' },
    ],
  },
  {
    slug: 'aurora-iepl-lab',
    code: 'ARC-02',
    name: '极光专线实验室',
    englishName: 'AURORA IEPL LAB',
    category: 'IPLC内网',
    tier: '企业级',
    lineStatus: '全专线已核验',
    reviewStatus: '已实测归档',
    updatedAt: '2026-12-03',
    planSummary: '¥58/月起 · 250GB–2000GB · 沪日/深港 IPLC',
    protocols: ['Shadowsocks-2022', 'VLESS + REALITY', 'TUIC v5'],
    clients: ['sing-box', 'Clash Verge Rev', 'Surge 5', 'Stash'],
    regions: ['香港', '日本', '新加坡', '韩国', '德国'],
    latencyAvg: '16 ms',
    peakSpeed: '1.4 Gbps',
    summary: '面向高频跨境科研与高并发终端的 IPLC 物理专线档案，支持 Surge 5 与 sing-box 规则集。',
    overview: [
      '极光专线实验室主打深港与沪日点对点 IPLC 物理专线，核心面向对丢包率要求严苛的远程桌面、跨国会议与高频 API 调用场景。',
      '基础设施采用 Anycast 入口调度，结合 Shadowsocks-2022 AEAD 加密与 VLESS REALITY 双重容灾。',
    ],
    plans: [
      { name: 'LAB-250 专业版', priceMonthly: '¥58 / 月', traffic: '250 GB', multiplier: '1.0x', devices: '6 台', notes: '含沪日/深港 IPLC 集群' },
      { name: 'LAB-800 工作室版', priceMonthly: '¥148 / 月', traffic: '800 GB', multiplier: '1.0x', devices: '15 台', notes: '支持定制静态出口 IP' },
    ],
    nodes: [
      { region: '香港 HKG-IPLC', route: '深圳物理口 → 香港将军澳', multiplier: '1.0x', unlock: '全流媒体 + AI', status: 'ONLINE' },
      { region: '日本 TYO-IPLC', route: '上海物理口 → 东京 TY2', multiplier: '1.0x', unlock: '日区全解锁', status: 'ONLINE' },
    ],
    benchmarks: [
      { time: '2026-12-01 21:00', isp: '苏州电信 1000M', node: 'TYO-IPLC-01', speed: '940 Mbps', rtt: '26 ms', loss: '0.0%' },
    ],
    pros: ['物理专线极低抖动（< 1.5ms）', '原生支持 Surge 5 托管配置与 sing-box 规则集'],
    cons: ['起步价较高，不适合纯轻度网页浏览用户'],
    audience: ['跨国远程办公与视频会议用户', 'Surge / sing-box 深度规则玩家'],
    faqs: [
      { q: '是否支持按流量不限时包？', a: '暂不提供不限时流量包，仅提供月付/季付/年付周期订阅。' },
    ],
  },
  {
    slug: 'matrix-bgp-transit',
    code: 'ARC-03',
    name: '矩阵 BGP 中转网',
    englishName: 'MATRIX TRANSIT',
    category: 'BGP中转',
    tier: '高性价比',
    lineStatus: '多线混合',
    reviewStatus: '持续监测中',
    updatedAt: '2026-11-26',
    planSummary: '¥15/月起 · 200GB–1000GB · 广港/京日 BGP',
    protocols: ['VLESS + WS + TLS', 'Hysteria2', 'Trojan'],
    clients: ['v2rayN', 'Clash Verge Rev', 'NekoBox', 'Shadowrocket'],
    regions: ['香港', '日本', '新加坡', '美国', '台湾'],
    latencyAvg: '36 ms',
    peakSpeed: '580 Mbps',
    summary: '多线 BGP 入口搭配 Hysteria2 拥塞控制，在移动与广电宽带环境下具备较高性价比。',
    overview: [
      '矩阵 BGP 中转网通过广州、北京、镇江三地 BGP 中转机房接入海外节点，针对中国移动及广电网络晚高峰国际出口拥塞做了专门路由优化。',
    ],
    plans: [
      { name: 'MINI-200 轻量版', priceMonthly: '¥15 / 月', traffic: '200 GB', multiplier: '1.0x', devices: '4 台', notes: '含 Hysteria2 节点' },
      { name: 'PLUS-600 标准版', priceMonthly: '¥32 / 月', traffic: '600 GB', multiplier: '1.0x', devices: '8 台', notes: '含冷门地区节点' },
    ],
    nodes: [
      { region: '香港 HKG-BGP', route: '广州移动/联通 → HK', multiplier: '1.0x', unlock: 'Disney+ / YouTube', status: 'ONLINE' },
      { region: '新加坡 SGP-HY2', route: '镇江 BGP → SG', multiplier: '0.8x', unlock: 'ChatGPT / Gemini', status: 'ONLINE' },
    ],
    benchmarks: [
      { time: '2026-11-25 21:20', isp: '杭州移动 500M', node: 'HKG-BGP-05', speed: '410 Mbps', rtt: '33 ms', loss: '0.1%' },
    ],
    pros: ['15 元档位流量充足，适合大流量下载与视频消费', 'Hysteria2 在高丢包 Wi-Fi 下依然流畅'],
    cons: ['极少数敏感时期 BGP 入口可能出现短时路由切换'],
    audience: ['预算敏感型学生与大流量视频用户', '中国移动/广电宽带用户'],
    faqs: [
      { q: '为什么部分节点是 0.8x 倍率？', a: '新加坡与美西 Hysteria2 节点带宽成本较低，平台按 0.8 倍计费以鼓励分流。' },
    ],
  },
  {
    slug: 'kestrel-reality-direct',
    code: 'ARC-04',
    name: '红隼 REALITY 档案',
    englishName: 'KESTREL DIRECT',
    category: '直连实验',
    tier: '极客轻量',
    lineStatus: '直连优化中',
    reviewStatus: '已实测归档',
    updatedAt: '2026-11-29',
    planSummary: '¥18/月起 · 120GB · 纯 VLESS + REALITY 直连',
    protocols: ['VLESS + REALITY', 'TUIC v5'],
    clients: ['sing-box', 'v2rayN', 'Clash Verge Rev', 'Shadowrocket'],
    regions: ['日本', '新加坡', '美国', '德国', '荷兰'],
    latencyAvg: '52 ms',
    peakSpeed: '460 Mbps',
    summary: '无国内中转服务器，全网基于 VLESS + XTLS-Vision + REALITY 直连架构，强调端到端零中间人风险。',
    overview: [
      '红隼 REALITY 档案完全摒弃国内中转跳板，所有节点均直接部署于 CN2 GIA、日本 IIJ 与德国 CN2 优化机房，前端使用 REALITY 伪装真实 TLS 握手特征。',
    ],
    plans: [
      { name: 'ZERO-120 极客版', priceMonthly: '¥18 / 月', traffic: '120 GB', multiplier: '1.0x', devices: '5 台', notes: '端到端 REALITY 加密' },
    ],
    nodes: [
      { region: '日本 TYO-IIJ', route: '三网直连 → 东京 IIJ', multiplier: '1.0x', unlock: 'AI / 流媒体', status: 'ONLINE' },
      { region: '美西 LAX-GIA', route: '电信 CN2 GIA 直连', multiplier: '1.0x', unlock: '美区全解锁', status: 'ONLINE' },
    ],
    benchmarks: [
      { time: '2026-11-27 22:00', isp: '成都电信 500M', node: 'TYO-IIJ-01', speed: '380 Mbps', rtt: '54 ms', loss: '0.3%' },
    ],
    pros: ['端到端直连无中转审计面，适合隐私敏感场景', '协议栈极简，抗主动探测能力强'],
    cons: ['移动宽带晚高峰连接美西节点速度波动较大'],
    audience: ['重视端到端隐私与直连架构的极客用户'],
    faqs: [
      { q: '老版本 Clash 可以连接吗？', a: '不支持。必须使用 Mihomo (Clash Meta) 内核或 sing-box 内核的客户端。' },
    ],
  },
];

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
    summary: '通过借用真实外部网站（如知名 CDN 或微软/苹果站点）的 TLS 1.3 证书与握手特征，彻底消除代理服务器自建域名的主动探测指纹。',
    principle: 'REALITY 在服务端与客户端之间通过预共享的 X25519 公私钥对在 TLS ClientHello 的 SessionID 字段中植入临时认证信息。合法客户端会直接进入加密隧道；而未携带认证信息的审查探针或普通浏览器访问时，服务器会将流量原封不动透明转发给目标真实站点（dest），使探针看到完全真实的第三方 TLS 证书链。',
    workflow: [
      '客户端使用 uTLS 模拟 Chrome/Safari 指纹发起 TLS 1.3 ClientHello，并在 SessionID 中写入经过 X25519 协商的鉴权载荷。',
      '服务端验证 SessionID 中的临时密钥是否合法；若不合法，直接将 TCP 连接透明中继至预设的真实目标网站（如 learn.microsoft.com:443）。',
      '若鉴权通过，服务端返回伪造但与真实目标一致的 ServerHello 响应，随后切换至 XTLS-Vision 流控模式，避免 TLS-in-TLS 嵌套特征。',
    ],
    features: ['无需购买域名与申请 SSL 证书', '有效抵御中间人主动探测（Active Probing）', '配合 XTLS-Vision 消除数据包长度特征', '支持 uTLS 浏览器指纹伪装'],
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
    principle: '传统 TCP 协议在遇到 3% 以上丢包时会触发指数级降速。Hysteria2 在 UDP/QUIC 之上实现了自定义的 Brutal 发包率控制：客户端与服务端明确协商物理带宽上限（up_mbps / down_mbps），以恒定速率推送数据包并配合高效重传，在丢包率高达 10% 的跨洋直连链路上仍能跑满带宽。',
    workflow: [
      '客户端与服务端建立基于 QUIC 的 TLS 1.3 连接，并在 HTTP/3 请求头中进行鉴权。',
      '若非合法客户端访问，服务端返回标准的 HTTP/3 404/Nginx 伪装网页响应。',
      '隧道建立后，双方依据 Brutal 算法按固定速率窗口发送 QUIC 帧，绕过传统慢启动瓶颈。',
    ],
    features: ['对高丢包率网络具有极强吞吐恢复能力', '支持端口跳跃（Port Hopping）规避 UDP QoS 限速', '内置 HTTP/3 Masquerade 伪装'],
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
        title: '导入订阅并配置全局覆写',
        detail: '在「订阅」页粘贴机场提供的订阅 URL 并点击导入。建议在全局扩展配置中开启 Fake-IP 或 Redir-Host DNS 防泄漏模板：',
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
  {
    slug: 'iepl-iplc-routing-analysis',
    code: 'TEC-01',
    category: '网络线路研究',
    title: 'IEPL、IPLC 与 CN2 GIA 跨境路由架构深度解析',
    subtitle: '从物理层传输、BGP AS 路径到晚高峰拥塞模型，拆解机场高速节点的底层网络工程。',
    updatedAt: '2026-12-02',
    readTime: '12 MIN READ',
    author: 'JICHANGSSR LAB',
    entities: [
      { label: '核心对象', value: 'IEPL / IPLC / AS4809' },
      { label: '传输层级', value: 'Layer 2 / Layer 3' },
      { label: '典型延迟', value: '12 ms – 145 ms' },
      { label: '测试样本', value: '电信 / 联通 / 移动三网' },
    ],
    sections: [
      {
        id: 'sec-layer',
        title: '01 / 二层专线与三层公网的本质差异',
        body: [
          '在评估机场基础设施时，最核心的分水岭在于「过境段」是否经过公网国际出口。普通 BGP 直连与 CN2 GIA 属于三层（Layer 3）公网路由，数据包必须经过运营商的国际骨干路由器，受制于晚高峰链路拥塞与策略性 QoS。',
          '而 IPLC（国际私有租用线路）与 IEPL（国际以太网专线）属于物理层或二层点对点内网传输，数据包在境内入口机房封装后，直接通过独立光缆或 MPLS 隧道抵达香港/日本机房，彻底绕开公网拥塞节点。',
        ],
        callout: '工程提示：真正的专线机场通常需要用户先连接深圳、上海或广州的国内 BGP 入口，再由入口内网转发至海外落地节点。',
      },
      {
        id: 'sec-iepl-vs-iplc',
        title: '02 / IEPL 与 IPLC 的成本与稳定性对比',
        body: [
          'IPLC 基于传统 SDH/TDM 物理通道，提供绝对独占的带宽与极低抖动，常见于金融交易与大型跨国企业；但采购周期长、单 Mbps 成本高昂。',
          'IEPL 基于以太网交换架构，支持弹性带宽调度（如 500M–10Gbps 突发），在保持内网过境高稳定性的同时大幅降低了单位流量成本，是目前一线高端机场的主流方案。',
        ],
      },
      {
        id: 'sec-cn2',
        title: '03 / CN2 GIA (AS4809) 在直连场景下的不可替代性',
        body: [
          '当用户使用 VLESS + REALITY 进行端到端直连（不经国内中转）时，中国电信 CN2 GIA（AS4809）依然是美西与亚太方向表现最均衡的公网路线。其核心优势在于去程与回程均走 59.43 精品骨干网，负载率长期控制在安全阈值内。',
        ],
      },
    ],
    relatedLinks: [
      { label: '云帆高速 IEPL 实测档案', href: '/airports/xunlei-cloud-node/' },
      { label: 'VLESS + REALITY 协议技术档案', href: '/protocols/reality/' },
      { label: '2026 四档机场价格基准研究', href: '/pricing/2026-airport-tier-index/' },
    ],
  },
  {
    slug: 'proxy-protocol-evolution',
    code: 'TEC-02',
    category: '协议演进史',
    title: '从 Shadowsocks 到 REALITY：代理协议抗识别演进十年',
    subtitle: '流量特征识别与加密传输协议的攻防迭代全记录。',
    updatedAt: '2026-11-28',
    readTime: '9 MIN READ',
    author: 'JICHANGSSR LAB',
    entities: [
      { label: '时间跨度', value: '2012 — 2026' },
      { label: '关键转折', value: 'AEAD → TLS → REALITY' },
      { label: '核心威胁', value: '主动探测 / 长连接指纹' },
    ],
    sections: [
      {
        id: 'sec-early',
        title: '01 / 纯流加密时代的终结',
        body: [
          '早期 Shadowsocks 采用 RC4-MD5 等流加密，缺乏完整性校验，在重放攻击与字节统计特征面前逐渐失效，随后在 2017 年全面转向 AEAD 加密套件。',
        ],
      },
      {
        id: 'sec-tls',
        title: '02 / TLS 伪装与 TLS-in-TLS 缺陷',
        body: [
          'Trojan 与 VLESS + TLS 将代理流量伪装为标准 HTTPS，但当代理内部再次传输 HTTPS 网页流量时，外层加密与内层握手会形成特征鲜明的“嵌套指纹”。XTLS-Vision 与 REALITY 正是为了彻底抹除这一特征而诞生。',
        ],
      },
    ],
    relatedLinks: [
      { label: 'VLESS + REALITY 协议档案', href: '/protocols/reality/' },
      { label: 'Hysteria2 QUIC 协议档案', href: '/protocols/hysteria2/' },
    ],
  },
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
    source: '2026 Q4 抽样 12 家直连/轻量机场均值',
  },
  {
    tier: 'TIER 02 // 均衡主力档',
    priceRange: '¥20 – ¥39 / 月',
    traffic: '150 GB – 400 GB',
    multiplier: '1.0x 全节点标准',
    cycle: '月付 / 半年付 / 年付',
    routeType: '双入口 IEPL 专线 + BGP 冗余',
    scenario: '4K 视频流媒体、远程办公、稳定多设备同时在线',
    source: '2026 Q4 抽样 18 家主力专线机场均值',
  },
  {
    tier: 'TIER 03 // 高频专业档',
    priceRange: '¥45 – ¥98 / 月',
    traffic: '500 GB – 1000 GB',
    multiplier: '1.0x（含独立原生 IP 组）',
    cycle: '月付 / 年付',
    routeType: '多地 IEPL / 沪日深港 IPLC',
    scenario: '重度 AI 开发、高频跨国会议、多终端工作室',
    source: '2026 Q4 抽样 9 家高阶专线实验室数据',
  },
  {
    tier: 'TIER 04 // 企业定制档',
    priceRange: '¥120 – ¥300+ / 月',
    traffic: '1200 GB – 3000 GB',
    multiplier: '1.0x + SLA 保障',
    cycle: '月付 / 对公合同',
    routeType: '物理 IPLC 独占通道 + 静态家宽/原生 IP',
    scenario: '跨境电商团队、多地区独立 IP 合规业务、团队共享',
    source: '2026 Q4 抽样 6 家企业级服务商公开报价',
  },
];

export const searchIndex = [
  ...brands.map((b) => ({
    title: `${b.name} (${b.englishName})`,
    category: '机场档案',
    href: `/airports/${b.slug}/`,
    tags: [b.category, ...b.protocols],
    summary: b.planSummary,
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
