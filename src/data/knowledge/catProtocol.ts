import type { KnowledgeArticle } from './types';

export const catProtocolArticles: KnowledgeArticle[] = [
  {
    slug: 'ssr-protocol-guide',
    categorySlug: 'protocol',
    url: '/knowledge/protocol/ssr-protocol-guide/',
    code: 'KB-P01',
    categoryName: '代理协议百科',
    title: 'SSR协议基础知识与使用原理：协议插件、混淆机制与历史定位',
    seoTitle: 'SSR协议是什么？ShadowsocksR协议插件、混淆原理与现网历史定位详解 | 机场SSR',
    metaDescription:
      '深入解析 SSR（ShadowsocksR）协议的诞生背景、Protocol 协议插件与 Obfs 混淆层工作机制、流加密历史遗留问题，以及为什么现代机场已全面迁移至 AEAD、Trojan 与 REALITY。',
    subtitle: '从 Shadowsocks 分支演化而来的经典代理协议，拆解其协议插件、HTTP/TLS 伪装混淆与退役原因',
    primaryKeyword: 'SSR协议',
    secondaryKeywords: ['ShadowsocksR', 'SSR混淆原理', 'auth_aes128_md5', 'tls1.2_ticket_auth', 'SSR与SS区别'],
    searchIntent: '技术科普与概念厘清',
    updatedAt: '2026-04-12',
    readTime: '11 分钟',
    author: '机场SSR 网络工程组',
    popular: true,
    layoutKind: 'protocol',
    entities: [
      { label: '协议全称', value: 'ShadowsocksR（简称 SSR）' },
      { label: '原始分支', value: '派生自早期 Shadowsocks（SS）流加密架构' },
      { label: '核心扩展', value: 'Protocol（协议插件）+ Obfs（混淆插件）双层封装' },
      { label: '典型加密', value: 'aes-256-cfb / chacha20 / rc4-md5（均属旧式流加密）' },
      { label: '现网状态', value: '上游已于 2017 年停止维护，仅极少数遗留环境保留兼容' },
      { label: '推荐替代', value: 'Shadowsocks-2022 / Trojan / VLESS-REALITY' },
    ],
    sections: [
      {
        id: 'origin-and-split',
        title: 'SSR 协议为何诞生？还原 2015 年的架构分叉',
        body: [
          '在中文跨境网络语境中，“SSR”几乎成了一代代理工具的代名词，甚至许多新手在 2026 年依然习惯把所有机场服务统称为“买 SSR”。但从严格的网络协议工程视角看，SSR 的全称是 ShadowsocksR，它是开发者 breakwa11 在 2015 年基于原版 Shadowsocks 分叉出来的独立分支。',
          '原版 Shadowsocks 的早期版本设计极其克制：它只负责在 SOCKS5 语义之上套一层对称流加密（如 AES-256-CFB、RC4-MD5），既不做完整的身份完整性认证，也不主动伪装外层流量形态。这种设计在早期带来了极低的 CPU 开销和出色的转发吞吐，但随着深度包检测（DPI）与主动探测技术的普及，原始流加密暴露出两个致命短板：第一，缺乏防重放校验，攻击者可以截取首包并反复重放，通过观察服务端返回行为识别节点；第二，纯随机高熵字节流本身在统计特征上与常规网页流量差异明显，容易触发基于数据包长度分布与熵值的机器学习分类器。',
          '为了在不彻底推翻原版生态的前提下补齐抗探测能力，SSR 在加密层与传输层之间插入了两道可插拔的处理管道——Protocol（协议插件）和 Obfs（混淆插件）。这两层机制构成了 SSR 区别于早期 SS 的全部核心特征，也是此后数年间“机场面板 + 多用户单端口”商业形态得以大规模运转的技术基石。',
        ],
        callout: {
          type: 'note',
          title: '名称辨析：站名“SSR”与现网协议选型',
          text: '历史习惯让“SSR”成为代理行业的通用检索词，但在当前真实生产环境中，主流机场早已淘汰 SSR 节点，转而交付 Shadowsocks AEAD、Trojan、VLESS-REALITY 或 Hysteria2。理解 SSR 的价值在于读懂协议演进脉络，而不是将其作为新部署的首选。',
        },
      },
      {
        id: 'three-layer-pipeline',
        title: '三层封装管道：加密、协议插件与混淆层的协作逻辑',
        body: [
          '一个标准的 SSR 数据包在离开客户端之前，需要依次穿过三道逻辑边界：底层对称加密、Protocol 协议层封包、Obfs 混淆层伪装。服务端收到 TCP 字节流后则严格按逆序拆包。理解这三层各自的职责边界，就能立刻明白为什么 SSR 配置文件里总是出现 method、protocol、protocol_param、obfs、obfs_param 这五个让人眼花缭乱的参数。',
        ],
        subsections: [
          {
            id: 'cipher-layer',
            title: '第一层：流加密（Method）与安全短板',
            body: [
              'SSR 继承了早期 Shadowsocks 的流密码体系，常见选项包括 aes-256-cfb、aes-128-ctr、chacha20-ietf 以及 rc4-md5。流加密的工作方式是通过初始化向量（IV）与预共享密钥生成伪随机密钥流，再与明文按位异或。由于原版 SSR 在停止维护前并未原生完整合并 AEAD（认证加密）规范，仅靠加密层本身无法验证密文在传输过程中是否被中间人篡改。如果关闭协议插件（即设置为 origin），攻击者只需翻转特定比特位，就能利用服务端的错误响应实施选择密文攻击与主动探测。',
            ],
          },
          {
            id: 'protocol-plugin',
            title: '第二层：协议插件（Protocol）的校验与多用户复用',
            body: [
              '为了弥补流加密缺乏完整性和防重放保护的缺陷，SSR 引入了 auth_sha1_v4、auth_aes128_md5、auth_aes128_sha1 以及后期的 auth_chain_a 系列协议插件。以部署最广的 auth_aes128_md5 为例，它会在每个数据分片前附加时间戳、客户端 ID、连接计数器与 HMAC 校验码，并将真实载荷切分成随机长度的小块，再填充不等长的随机字节。这样一方面迫使服务端能够拒绝超时或重复的重放探测包，另一方面打乱了原始应用层的数据包长度特征。',
              '更具商业意义的是，协议插件允许在报头里携带独立的 User ID 与密钥派生参数，这直接催生了早期机场广泛使用的“单端口多用户”架构：同一台服务器的 443 端口可以同时服务上千名不同套餐的付费用户，后台只需在协议层拆出用户 ID 就能完成精准的流量计费与限速，无需为每个人单独开放防火墙端口。',
            ],
          },
          {
            id: 'obfs-plugin',
            title: '第三层：混淆插件（Obfs）的流量伪装尝试',
            body: [
              'Obfs 层位于最外侧，负责给已经加密并分片的字节流披上一层“看似常见明文协议”的外衣。最典型的两个插件是 http_simple 与 tls1.2_ticket_auth。前者会在首包拼接伪造的 HTTP GET 请求头，并将混淆参数中的域名填入 Host 字段；后者则模拟 TLS 1.2 的 ClientHello 握手报文，将认证信息藏匿在 SessionTicket 扩展字段中，试图让审查设备误以为这是一条正常的 HTTPS 会话。',
            ],
          },
        ],
        codeBlock: {
          lang: 'text',
          title: 'SSR 客户端出站封包流程示意',
          code: `应用层明文 (HTTP/HTTPS 请求)
   │
   ▼
[1] Protocol 协议插件 (如 auth_aes128_md5)
    ├─ 注入 UTC 时间戳 + Client ID + 连接序号
    ├─ 切分数据块 + 随机长度填充 (Padding)
    └─ 附加 HMAC 完整性校验标签
   │
   ▼
[2] Cipher 流加密层 (如 aes-256-cfb)
    └─ 生成随机 IV，对协议封装后的字节流执行流加密
   │
   ▼
[3] Obfs 混淆插件 (如 tls1.2_ticket_auth)
    ├─ 首包伪装为 TLS 1.2 ClientHello (携带伪造 SNI 与 SessionTicket)
    └─ 后续数据包封装为 TLS Application Data 记录头 (0x17 0x03 0x03)
   │
   ▼
公网 TCP 传输 -> SSR 服务端按 [3]->[2]->[1] 逆序解包`,
        },
      },
      {
        id: 'why-obfs-failed',
        title: '为什么 SSR 的伪装混淆在现代网络环境下失效了？',
        body: [
          '如果只看纸面设计，SSR 的“校验 + 填充 + 伪装 TLS”思路在 2016 年前后确实颇具前瞻性。然而，网络攻防是动态演进的，SSR 在停止维护后暴露出三个无法靠调参修复的结构性缺陷。',
          '首先是“画皮不画骨”的协议状态机漏洞。tls1.2_ticket_auth 并没有运行一套真实的 TLS 密码学握手，它只是用硬编码模板拼凑了 ClientHello 与 ServerHello 的字节外观。现代深度检测系统只需比对加密套件列表、扩展字段顺序（JA3/JA4 指纹）、证书链交互以及握手往返时序，就能在毫秒级识别出这种“静态伪造的 TLS 壳”。更致命的是，当审查节点向 SSR 服务端主动发起一个真实的 HTTPS 请求时，SSR 服务端无法返回合法网站页面，只能静默丢弃或直接断开连接，这种异常行为本身就是强特征。',
          '其次是时间窗口与重放缓存的工程局限。auth_chain 系列虽然尝试通过伪随机状态机隐藏包长规律，但底层代码库自 2017 年原作者删除仓库后长期缺乏安全审计，各类第三方魔改分支（如 SSRR、各种面板魔改后端）在加密实现与异常处理上参差不齐，反而引入了可被指纹化的错误响应特征。',
          '最后是客户端生态的全面断代。新一代代理内核如 Mihomo（Clash.Meta）、sing-box 与 Xray-core 的主力研发精力全部集中在 VLESS、REALITY、Shadowsocks-2022 与 QUIC 协议族上。虽然部分客户端仍保留了基础 SSR 解析代码，但在内存安全、UDP FullCone 转发效率以及多路复用支持上都远逊于现代协议。',
        ],
        subsections: [
          {
            id: 'ssr-udp-and-panel-debt',
            title: '历史遗留债务：UDP 转发缺陷与面板生态碎片化',
            body: [
              '除了抗探测能力落后，SSR 在现代网络应用中最容易被忽视的短板是对 UDP 与高并发长连接的孱弱支持。原版 SSR 协议插件（如 auth_aes128_md5、auth_chain_a）主要针对 TCP 字节流设计，在游戏语音、QUIC 网页加速以及 WebRTC 实时通信等 UDP 密集型业务上，经常出现单包分片异常、NAT 映射表迅速耗尽或随机丢包导致语音断续的现象。',
              '与此同时，由于上游停止维护后社区分裂出 SSRR、SSR-libev 魔改版、Python 魔改后端（如早期的 SS-Panel 后端）等数十个互不兼容的衍生版本，同一组 `protocol_param` 或 `obfs_param` 在不同客户端内核里的解析行为可能存在细微出入。用户在排障时经常陷入“同一条订阅链接在电脑端勉强能连、在手机端却直接超时”的泥潭，维护成本远高于统一规范的现代协议。',
            ],
          },
        ],
      },
      {
        id: 'migration-checklist',
        title: '如果你手中仍有 SSR 订阅，应该如何平稳过渡？',
        body: [
          '目前仍有极少数老旧路由器固件、怀旧自建脚本或历史遗留小众机场在分发 `ssr://` 链接。如果你发现自己正在使用这类节点，建议按照以下步骤完成评估与迁移，既能立刻提升晚高峰稳定性，也能显著降低账号与数据暴露风险。',
        ],
        steps: [
          {
            num: '01',
            title: '核查节点协议类型与加密方式',
            detail: '在客户端节点详情页检查协议字段。若看到 SSR 搭配 rc4-md5、aes-256-cfb 或 plain/http_simple 混淆，说明链路完全暴露于已知特征库中，且缺乏现代 AEAD 认证保护。',
          },
          {
            num: '02',
            title: '检查机场后台是否提供现代订阅格式',
            detail: '绝大多数存活至今的老牌机场早已升级后端，只是为了兼容老客户才保留旧链接。登录面板查看是否提供 Clash（Mihomo）、sing-box 或标准 Trojan/Shadowsocks AEAD 订阅入口。',
          },
          {
            num: '03',
            title: '升级本地代理内核与客户端',
            detail: '停用多年未更新的 ShadowsocksR-Windows（小飞机粉色图标）等远古客户端，桌面端迁移至 Clash Verge Rev 或 v2rayN，iOS 端使用最新版 Shadowrocket 或 Stash，确保内核具备完整 TLS 1.3 与 QUIC 能力。',
          },
          {
            num: '04',
            title: '按线路形态选择替代协议',
            detail: '若机场采用 IEPL/IPLC 专线或国内 BGP 中转，优先选用 Shadowsocks AEAD / SS-2022 或 Trojan 降低加密损耗；若为公网直连或自建 VPS，直接切换至 VLESS + REALITY 或 Hysteria2。',
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'SSR 与现代主流代理协议核心机制对比',
      headers: ['对比维度', 'SSR（ShadowsocksR）', 'Shadowsocks-2022', 'Trojan', 'VLESS + REALITY'],
      rows: [
        ['维护状态', '上游已停更（2017）', '活跃维护（SIP022）', '成熟稳定、广泛兼容', 'Xray/sing-box 活跃演进'],
        ['加密认证机制', '旧式流加密 + 插件 HMAC', '强制 AEAD（AES-GCM / ChaCha20）', '依赖外部标准 TLS 1.3', '真实 TLS 1.3 + X25519 校验'],
        ['抗主动探测', '弱（伪造 TLS 易被指纹识别）', '中（依赖专线或外层插件）', '强（非法流量回落真实网站）', '极强（无自签证书借壳伪装）'],
        ['UDP 转发与游戏', '支持不完整、易丢包', '原生完整支持 UDP over TCP/UDP', '支持标准 UDP 封装', '支持 XUDP 与多路复用'],
        ['客户端生态', '逐步边缘化', 'Mihomo / sing-box 全支持', '全平台几乎 100% 兼容', '主流现代内核全面支持'],
      ],
    },
    prosCons: {
      pros: [
        '率先在代理领域实践了“单端口多用户”与协议层防重放设计，奠定了早期机场商业化基础。',
        '协议参数配置灵活，在纯内网或老旧低算力嵌入式路由器上仍具备极低的内存占用。',
        '历史资料极为丰富，作为理解流加密、HMAC 校验与混淆思想的入门教材很有参考价值。',
      ],
      cons: [
        '核心仓库早已停止维护，缺乏现代密码学审计，底层流加密与伪造混淆均存在已知特征缺陷。',
        '无法抵抗现代主动探测与 JA3/JA4 TLS 指纹分析，公网直连环境下封锁概率极高。',
        '不支持标准 TLS 1.3、0-RTT 握手优化或现代拥塞控制，高丢包链路下吞吐衰减严重。',
      ],
    },
    scenarios: [
      {
        title: '历史知识溯源与协议对比学习',
        desc: '适合希望从头理清 Shadowsocks → SSR → V2Ray → Trojan → REALITY 技术演进脉络的网络学习者。',
      },
      {
        title: '老旧设备或遗留订阅排障',
        desc: '当你接手一台多年未升级固件的路由器或老账号订阅时，读懂 protocol 与 obfs 参数有助于快速定位连接失败原因并规划迁移。',
      },
      {
        title: '不建议用于任何新购或新部署环境',
        desc: '无论是日常办公、流媒体解锁还是自建跨境代理，均应直接选用 Shadowsocks AEAD/2022、Trojan、VLESS-REALITY 或 Hysteria2。',
      },
    ],
    relatedFaqIds: ['faq-38', 'faq-39', 'faq-59'],
    relatedArticleUrls: [
      { label: 'Shadowsocks 协议演进：从流加密到 SS-2022', href: '/knowledge/protocol/shadowsocks-protocol-guide/' },
      { label: '代理协议演进全景图', href: '/articles/proxy-protocol-evolution/' },
      { label: 'Trojan 协议标准 TLS 回落解析', href: '/knowledge/protocol/what-is-trojan-protocol/' },
      { label: '机场代理协议实战选型指南', href: '/knowledge/protocol/airport-protocol-selection/' },
    ],
    sources: [
      'ShadowsocksR 历史设计文档与协议插件规范（breakwa11 归档）',
      'USENIX Security 相关论文：How China Detects and Blocks Shadowsocks',
      'SIP022 Shadowsocks 2022 Edition Protocol Specification',
    ],
  },
  {
    slug: 'shadowsocks-protocol-guide',
    categorySlug: 'protocol',
    url: '/knowledge/protocol/shadowsocks-protocol-guide/',
    code: 'KB-P02',
    categoryName: '代理协议百科',
    title: 'Shadowsocks协议详解：从流加密到 AEAD 与 Shadowsocks-2022',
    seoTitle: 'Shadowsocks协议详解：AEAD认证加密与Shadowsocks-2022（SIP022）深度解析 | 机场SSR',
    metaDescription:
      '系统解析 Shadowsocks（SS）协议的 SOCKS5 轻量设计、为什么旧式流加密被废弃、AEAD 分块认证机制，以及 Shadowsocks-2022 在防重放、时钟校验与多用户性能上的全面革新。',
    subtitle: '长青十余年的极简代理基石，读懂它如何借由 AEAD 与 SIP022 完成向现代高速协议的蜕变',
    primaryKeyword: 'Shadowsocks协议',
    secondaryKeywords: ['SS协议', 'AEAD加密', 'Shadowsocks-2022', 'SIP022', 'aes-256-gcm'],
    searchIntent: '技术原理解析与协议选型',
    updatedAt: '2026-04-12',
    readTime: '12 分钟',
    author: '机场SSR 网络工程组',
    layoutKind: 'protocol',
    entities: [
      { label: '协议名称', value: 'Shadowsocks（简称 SS）' },
      { label: '设计哲学', value: '极简无状态加密 SOCKS5 代理，最小化握手与封装开销' },
      { label: '三代演进', value: '流加密（已废弃）→ AEAD（SIP004/007）→ Shadowsocks-2022（SIP022）' },
      { label: '推荐套件', value: '2022-blake3-aes-128-gcm / 2022-blake3-aes-256-gcm / aes-256-gcm' },
      { label: '握手延迟', value: '0-RTT 应用层建连（TCP 握手完成后首包即携带目标地址与密文）' },
      { label: '典型场景', value: 'IEPL/IPLC 专线机场主力协议、高吞吐大带宽下载、低功耗软路由转发' },
    ],
    sections: [
      {
        id: 'minimalist-architecture',
        title: '极简主义的胜利：Shadowsocks 的核心架构基因',
        body: [
          '如果把代理协议家族比作交通工具，V2Ray 是模块化重型卡车，Trojan 是披着商务车外壳的越野车，那么 Shadowsocks 就是剥离了一切冗余装饰的碳纤维单车。它最初由 clowwindy 在 2012 年设计，目标非常纯粹：把局域网常用的 SOCKS5 代理拆成客户端（ss-local）和服务端（ss-server）两半，在两者穿越公网的那一段路程上套一层轻量对称加密。',
          '与传统 VPN（如 OpenVPN、IPsec）在操作系统三层网卡封装完整 IP 数据包不同，Shadowsocks 工作在传输层与应用层之间，只代理具体的 TCP 连接与 UDP 数据报。它不需要漫长的证书交换、密钥协商和虚拟网卡握手——只要 TCP 三次握手建立，客户端发出的第一个有效载荷包就可以直接携带加密后的目标域名、端口以及首批业务数据。这种“应用层 0-RTT”的特性，让 Shadowsocks 在低延迟专线环境下拥有几乎贴近物理带宽上限的转发效率和极低的内存占用。',
        ],
      },
      {
        id: 'three-generations',
        title: '三代密码学演进：从流加密崩溃到 AEAD 与 SS-2022',
        body: [
          'Shadowsocks 之所以历经十余年仍稳居高端专线机场的头号主力协议，靠的不是吃老本，而是社区在 2017 年与 2022 年完成的两次刮骨疗毒式密码学重构。很多用户看到节点列表里既有 `aes-256-gcm`，又有 `2022-blake3-aes-128-gcm`，却不清楚背后发生了什么质变。',
        ],
        subsections: [
          {
            id: 'legacy-stream-ciphers',
            title: '第一代：纯流加密（AES-CFB / RC4-MD5）的彻底退场',
            body: [
              '早期 Shadowsocks 采用 CFB、CTR 等纯流加密模式，只保证机密性而不提供完整性认证。2019 至 2020 年间，学术界公开的多篇研究证实，攻击者可以通过“重定向攻击”与“比特翻转探测”稳定识别流加密服务端：向目标端口发送截获的密文并微调首部字节，服务端解密出错误的目标地址后会立即发起异常连接或主动重置 TCP，从而彻底暴露代理身份。目前所有主流客户端与机场后端均已将流加密标记为不安全并废弃。',
            ],
          },
          {
            id: 'aead-era',
            title: '第二代：AEAD 认证加密（AES-GCM / ChaCha20-IETF-Poly1305）',
            body: [
              '为根除密文篡改漏洞，社区通过 SIP004 与 SIP007 提案引入了 AEAD（Authenticated Encryption with Associated Data）规范。在 AEAD 模式下，每一条 TCP 流都会先交换一个随机盐值（Salt），再通过 HKDF-SHA1 从预共享主密钥派生出本次连接独有的会话子密钥。随后，所有数据被切分为最大 16KB 的独立分块，每个分块由“加密长度 + 长度认证标签 + 加密载荷 + 载荷认证标签”四段组成。只要网络中哪怕有一个比特被篡改，Poly1305 或 GHASH 校验就会立即失败，服务端直接静默丢弃而不泄露任何状态反馈。',
              'AEAD 极大提升了安全性，但仍留有三个工程痛点：第一，原版规范未强制要求请求头包含时间戳，必须依赖全局 Salt 去重表防止重放攻击，内存开销随并发量增长；第二，首包长度与熵值特征固定，公网直连时容易被识别为“纯高熵未知协议”；第三，UDP 数据包仍缺乏统一的多用户标识与高效填充机制。',
            ],
          },
          {
            id: 'ss-2022-sip022',
            title: '第三代：Shadowsocks-2022（SIP022）的现代重构',
            body: [
              'Shadowsocks-2022（正式规范编号 SIP022）是针对现代高并发与严苛检测环境设计的全面升级版，由 sing-box 与 shadowsocks-rust 生态共同推动落地。它用高强度、固定长度的 Base64 随机密钥取代了过去人类可记忆的弱口令，并用高性能哈希函数 BLAKE3 替换了老旧的 HKDF-SHA1 密钥派生流程。',
              '更重要的是，SS-2022 在 TCP 和 UDP 请求头中强制引入了 64 位 Unix 时间戳（允许正负 30 秒误差）以及可扩展随机填充（Padding，长度 0 至 900 字节），彻底终结了历史重放攻击，并打破了首包长度特征。同时，规范原生定义了基于独立 PSK 的多用户鉴权机制（EIH，Extensible Identity Headers），让机场能够在不魔改协议的前提下安全实现单端口多用户与极速零拷贝转发。',
            ],
          },
        ],
        codeBlock: {
          lang: 'text',
          title: 'Shadowsocks-2022 (SIP022) TCP 请求流结构',
          code: `[Salt: 16 或 32 字节随机数]
[加密的定长报头 Chunk]
   ├─ Type (1B: 0x00 表示客户端请求)
   ├─ Timestamp (8B: 64-bit Unix 时间戳，防重放窗口 ±30s)
   └─ Header Length (2B: 变长报头长度)
   + [16B AEAD Tag]
[加密的变长报头 Chunk]
   ├─ Target Address (ATYP + Host + Port)
   ├─ Padding Length (2B) + Random Padding (0~900B 随机填充)
   └─ Initial Payload (可选，实现 0-RTT 首包携带业务数据)
   + [16B AEAD Tag]
[后续数据分块 Payload Chunks ...]`,
        },
      },
      {
        id: 'hardware-acceleration-and-ciphers',
        title: 'AES-GCM 与 ChaCha20 怎么选？硬件指令集决定真实吞吐',
        body: [
          '在机场节点或自建配置中，用户常在 `aes-128-gcm`、`aes-256-gcm` 和 `chacha20-ietf-poly1305`（以及对应的 `2022-blake3-*` 变体）之间犹豫。选错加密套件不会导致连不上，但在千兆宽带或入门级软路由上，吞吐差距可能高达数倍。',
          '现代桌面处理器（x86_64 Intel/AMD）以及绝大多数中高端手机芯片（ARMv8 架构，包括苹果 A/M 系列和高通骁龙主流芯片）都内置了硬件级 AES-NI 或 ARMv8 Crypto 加速指令集。在这类设备上，AES-128-GCM 与 AES-256-GCM 的加解密速度可轻松突破数 Gbps，CPU 占用几乎可以忽略不计；且从密码学安全余量来看，128 位密钥在对称加密中已经完全足够抵抗暴力破解，同时比 256 位减少约 20%~30% 的加密轮次开销。',
          '相反，如果你的代理运行在没有 AES 硬件指令集的低端 MIPS 路由器、老旧树莓派（如树莓派 3B/4B 未开启指令集扩展）或极低配 ARMv7 盒子上，纯软件模拟 AES-GCM 会迅速打满单核 CPU。此时选择 `chacha20-ietf-poly1305` 或 `2022-blake3-chacha20-poly1305` 才是正解——ChaCha20 天生为通用 CPU 的 ARX（加、旋、异或）运算优化，在无硬件加速设备上吞吐往往是软件 AES 的 3 到 5 倍。',
        ],
        callout: {
          type: 'tip',
          title: '为什么专线机场偏爱 Shadowsocks AEAD / SS-2022？',
          text: '当流量通过 IEPL/IPLC 物理专线或国内 BGP 入口加密隧道出境时，最外层已经避开了公网敏感国际出口的深度包检测。此时再套用沉重的 TLS-in-TLS 协议只会白白增加握手往返延迟（RTT）与服务端 CPU 负担。使用极简的 Shadowsocks AEAD 或 SS-2022，既能保证客户端到入口机之间的传输机密性，又能把专线原本的低延迟和大带宽优势发挥到极致。',
        },
      },
      {
        id: 'direct-vs-relay-boundary',
        title: '直连陷阱与正确定位：Shadowsocks 什么时候不该裸奔？',
        body: [
          '必须清醒地认识到，Shadowsocks（包括 Shadowsocks-2022）的核心定位是“高效加密传输协议”，而不是“伪装成合法网站的隐蔽隧道”。哪怕 SS-2022 加入了随机填充和严格的时间戳防重放，它在线路上呈现的依然是一段没有标准明文握手头的纯随机加密流（Fully Encrypted Traffic）。',
          '在直接穿越敏感公网国际出口的自建 VPS 场景中，审查系统近年来已经部署了针对“全加密未知协议”的统计阻断策略（通过计算首包 1 的比特比例、可打印字符连续长度与端口行为特征直接阻断）。因此，如果你是个人租用海外直连 VPS 自建节点，不建议直接裸跑纯 Shadowsocks，而应搭配外层 TLS 伪装，或者直接改用 VLESS-REALITY、Trojan 与 Hysteria2。',
          '反之，只要你的流量架构属于“国内合规 BGP 入口 → 跨境专线（IEPL/IPLC）→ 海外落地机”，或者用于企业内网加密转发，Shadowsocks-2022 凭借零冗余握手、原生 UDP 性能与超低资源消耗，依然是目前综合工程效率最高的协议之一。',
        ],
        subsections: [
          {
            id: 'ss-sip003-plugins',
            title: '补充知识：SIP003 插件生态（simple-obfs / v2ray-plugin）为何式微？',
            body: [
              '在 AEAD 时代，社区曾通过 SIP003 规范为 Shadowsocks 挂载外部流量混淆插件，最常见的是 `simple-obfs`（伪装为 HTTP 或 TLS 报文）和 `v2ray-plugin`（将 Shadowsocks 流量封装进 WebSocket + TLS）。这套外挂插件方案在 2018 至 2020 年间确实延长了直连 SS 节点的生命周期，也帮助许多老牌面板在无需重写核心后端的情况下实现了短暂的流量伪装过渡。',
              '但外挂进程模式的工程缺陷很快显现：每一次连接都需要把数据包在 Shadowsocks 主程序与插件子进程之间额外拷贝转发，既增加了本地回环端口的资源消耗，也大幅提升了移动端（尤其是内存受限的 iOS Network Extension）崩溃的概率。随着 Trojan 与 VLESS-REALITY 原生把标准 TLS 融合进单一二进制内核，外挂 SIP003 插件已经基本退出主流舞台。',
            ],
          },
          {
            id: 'ss2022-udp-and-uot',
            title: 'Shadowsocks-2022 的 UDP 会话升级与 UDP-over-TCP（UoT）',
            body: [
              '早期 Shadowsocks 转发 UDP 时采用无状态单包加密，不仅无法防重放，在遇到严格限制 UDP 的运营商宽带或企业防火墙时更是束手无策。Shadowsocks-2022 在 UDP 报头中正式引入了 64 位会话标识（Session ID）、64 位数据包序号与时间戳，大幅提升了 NAT 穿透与防重放能力；与此同时，配合现代内核普遍支持的 **UDP-over-TCP（UoT）** 扩展，客户端可以将 DNS 查询、外服游戏小包等 UDP 流量无缝封装进已建立的 TCP 隧道中传输，既规避了运营商的 UDP QoS 限速，又保留了接近原生的交互响应。对于需要在家宽环境下稳定使用外服主机联机或 Discord 实时语音的用户而言，选择支持 SS-2022 与 FullCone NAT 的专线节点，体验往往比传统老式节点高出一个档次。',
            ],
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'Shadowsocks 三代协议演进对比',
      headers: ['特性维度', '传统流加密（已废弃）', 'Shadowsocks AEAD', 'Shadowsocks-2022（SIP022）'],
      rows: [
        ['代表套件', 'aes-256-cfb / rc4-md5', 'aes-128-gcm / chacha20-ietf-poly1305', '2022-blake3-aes-128-gcm / chacha20'],
        ['完整性校验', '无（易遭比特翻转探测）', '有（逐分块 16B AEAD Tag）', '有（报头与载荷全链路认证）'],
        ['防重放机制', '无', '依赖服务端内存 Salt 过滤器', '强制 64 位时间戳（±30s）+ Salt 校验'],
        ['密钥生成方式', '任意口令 + EVP_BytesToKey', '任意口令 + HKDF-SHA1', '强制高熵 Base64 密钥 + BLAKE3'],
        ['UDP 协议体验', '基础封装、无会话标识', '无状态单包加密', '原生会话 ID、时间戳与分片支持'],
        ['多用户支持', '需多端口或第三方魔改', '需多端口或面板魔改', '协议原生 EIH 单端口多用户'],
      ],
    },
    prosCons: {
      pros: [
        '应用层 0-RTT 建连，在 IEPL/IPLC 专线和中转机场架构下拥有极致的响应速度与吞吐率。',
        '协议规范极其简洁，内存与 CPU 开销远低于全栈 TLS 隧道，对软路由与老旧移动设备非常友好。',
        'Shadowsocks-2022 补齐了时间戳防重放、随机填充、BLAKE3 高速派生与原生多用户等全部现代特性。',
      ],
      cons: [
        '属于“全加密无伪装”协议，在严格审查的公网直连环境下容易触发全加密流量特征阻断。',
        'Shadowsocks-2022 要求客户端与服务端时钟误差在 30 秒内，系统时间偏差过大会直接握手失败。',
        '部分多年未更新的老旧客户端不支持 SIP022 格式，需要迁移至 Mihomo、sing-box 或新版 Shadowrocket。',
      ],
    },
    scenarios: [
      {
        title: 'IEPL / IPLC 专线与 BGP 中转机场主力使用',
        desc: '在无需公网过墙伪装的专线架构下，Shadowsocks AEAD 与 SS-2022 能把线路原本的毫秒级延迟和大带宽优势完整交付给终端。',
      },
      {
        title: 'OpenWrt 软路由与家庭局域网透明代理',
        desc: '低 CPU 占用与成熟的 UDP 转发能力，使其成为家庭网关、游戏主机加速以及多线程大文件下载的理想选择。',
      },
      {
        title: '公网直连 VPS 需谨慎评估',
        desc: '若服务器直接面向敏感公网出口直连，裸跑 SS 存在较高端口阻断风险，建议切换至 VLESS + REALITY 或 Trojan。',
      },
    ],
    relatedFaqIds: ['faq-39', 'faq-63', 'faq-75'],
    relatedArticleUrls: [
      { label: 'SSR 协议原理与历史定位', href: '/knowledge/protocol/ssr-protocol-guide/' },
      { label: '什么是 IEPL 专线？为什么它常配 SS 协议', href: '/knowledge/network/what-is-iepl-line/' },
      { label: 'sing-box 客户端与 SS-2022 支持指南', href: '/knowledge/clients/sing-box-install-config/' },
      { label: '机场代理协议选型全攻略', href: '/knowledge/protocol/airport-protocol-selection/' },
    ],
    sources: [
      'Shadowsocks SIP004 / SIP007 AEAD Ciphers Specification',
      'Shadowsocks SIP022 Shadowsocks 2022 Edition Protocol Specification',
      'sing-box & shadowsocks-rust 官方技术文档',
    ],
  },
  {
    slug: 'what-is-v2ray',
    categorySlug: 'protocol',
    url: '/knowledge/protocol/what-is-v2ray/',
    code: 'KB-P03',
    categoryName: '代理协议百科',
    title: 'V2Ray是什么？Project V 架构、核心演进与多协议路由机制',
    seoTitle: 'V2Ray是什么？Project V内核架构、多协议路由与Xray/sing-box演进关系详解 | 机场SSR',
    metaDescription:
      '全面澄清 V2Ray 不是单一代理协议，而是 Project V 旗下的模块化网络代理平台。深入拆解 Inbound/Routing/Outbound 管道、底层传输解耦以及向 Xray-core 演进的完整历史。',
    subtitle: '厘清“V2Ray 是内核平台而非单一协议”的认知误区，读懂现代代理路由架构的起点',
    primaryKeyword: 'V2Ray是什么',
    secondaryKeywords: ['Project V', 'v2ray-core', 'V2Ray路由机制', 'V2Ray与Xray区别', 'V2Ray客户端'],
    searchIntent: '概念厘清与架构解析',
    updatedAt: '2026-04-12',
    readTime: '11 分钟',
    author: '机场SSR 网络工程组',
    layoutKind: 'protocol',
    entities: [
      { label: '所属项目', value: 'Project V（开源网络代理工具集合）' },
      { label: '真实定位', value: '模块化代理内核平台（非单一协议名称）' },
      { label: '核心架构', value: 'Inbound（入站）→ Routing（路由分流）→ Outbound（出站）' },
      { label: '原生代表协议', value: 'VMess（早期主力）、VLESS（后期核心）' },
      { label: '底层传输解耦', value: '支持 TCP / WebSocket / HTTP/2 / gRPC / mKCP / QUIC 自由组合' },
      { label: '生态演进', value: 'v2ray-core v4/v5、Xray-core（XTLS/REALITY 分支）、sing-box' },
    ],
    sections: [
      {
        id: 'platform-not-protocol',
        title: '先纠偏：V2Ray 并不是某一种具体的加密协议',
        body: [
          '在很多机场套餐介绍里，经常能看到“支持 V2Ray 协议”或“提供 V2Ray 订阅”的字样。这种口语化表述其实让不少初学者产生了根深蒂固的误解：以为 V2Ray 和 Shadowsocks、Trojan 一样，是一种具体的数据包加密协议。',
          '从工程定义上讲，V2Ray 是开源项目 Project V 的核心程序（v2ray-core），它是一个高度模块化的多协议网络代理平台。如果把 Shadowsocks 比作一把只负责拧十字螺丝的专用螺丝刀，那么 V2Ray 就是一套带有标准化快拆接口的电动工具箱——它本身既可以充当客户端，也可以充当服务端，甚至可以同时作为中转网关运行。',
          '当年大家口中常说的“V2Ray 协议”，十有八九指的是 V2Ray 团队最初原创的 VMess 协议；而今天在机场订阅里看到的“V2Ray 订阅链接”，实际上往往是把 VMess、VLESS、Trojan 甚至 Shadowsocks 节点链接拼接后再做一次 Base64 编码的通用文本格式。分清“内核平台”“代理协议”与“订阅格式”这三个层次，是真正看懂现代代理生态的第一步。',
        ],
        callout: {
          type: 'note',
          title: '一句话区分 V2Ray、VMess 与 v2rayN',
          text: 'V2Ray（v2ray-core）是负责转发和加解密的底层命令行内核；VMess 是 V2Ray 原创的其中一种代理协议；而 v2rayN（Windows）或 v2rayNG（Android）则是给内核套上图形界面的第三方外壳客户端。',
        },
      },
      {
        id: 'three-stage-pipeline',
        title: '核心架构拆解：Inbound、Routing 与 Outbound 的解耦设计',
        body: [
          'V2Ray 对整个代理行业最深远的影响，并不是发明了某一种加密算法，而是确立了“入站—路由—出站”三段式解耦架构。此后诞生的 Clash（Mihomo）、Xray-core 和 sing-box，几乎全都在这套架构哲学之上继续演进。',
        ],
        subsections: [
          {
            id: 'inbound-layer',
            title: 'Inbound（入站管理器）：统一承接多源流量',
            body: [
              '一个 V2Ray 实例可以同时监听多个入站端口。在本地电脑上，它可以同时开放 10808 端口的 SOCKS5 入站和 10809 端口的 HTTP 代理入站，供浏览器和终端程序接入；在海外服务器上，它可以同时在 443 端口运行 VLESS/Trojan 入站、在另一个端口运行 Shadowsocks 入站，甚至通过 Dokodemo-door（任意门）实现透明代理接管与端口转发。所有入站流量进入内核后，都会被抽象为统一的内部连接流。',
            ],
          },
          {
            id: 'routing-engine',
            title: 'Routing（路由引擎）：按域名、IP 与协议精准分流',
            body: [
              '当连接进入内核，Routing 模块会结合内置的 DNS 解析器与流量嗅探器（Sniffing，能从明文 HTTP Host 或 TLS SNI 中还原真实域名），按照用户预设的规则链进行顺序匹配。匹配维度涵盖 GeoSite 域名集合（如国内网站直连、广告域名拦截）、GeoIP 地理库、目标端口、入站标签乃至源 IP 地址。这让 V2Ray 在单个进程内就能轻松实现“国内走直连、海外走主力节点、流媒体走解锁落地机、BT 下载强制阻断”的复杂流量编排。',
            ],
          },
          {
            id: 'outbound-and-transport',
            title: 'Outbound（出站）与 Transport（底层传输）的乐高式组合',
            body: [
              'V2Ray 极具创造性地将“应用代理协议”与“底层传输方式”彻底拆开。传统代理协议往往把加密逻辑死死绑在裸 TCP 上，而 V2Ray 允许你像拼乐高一样自由组合：上层可以是 VMess、VLESS、Trojan 或 Shadowsocks，下层传输（streamSettings）则可以任意切换为原生 TCP、WebSocket（WS）、gRPC、HTTP/2、mKCP（基于 UDP 的可靠传输）或 QUIC，最外层再决定是否叠加 TLS 加密。',
              '正是这种正交解耦设计，催生了后来极其经典的“VMess/VLESS + WebSocket + TLS + CDN”套壳架构：即便服务器真实 IP 被封锁，只要把 WebSocket 流量接入 Cloudflare 等 CDN 节点，就能借助 CDN 的边缘 IP 继续提供稳定中转。',
            ],
          },
        ],
        codeBlock: {
          lang: 'json',
          title: 'V2Ray / Xray 核心三段式配置逻辑骨架',
          code: `{
  "inbounds": [
    { "tag": "socks-in", "port": 10808, "protocol": "socks", "sniffing": { "enabled": true, "destOverride": ["http", "tls"] } }
  ],
  "routing": {
    "domainStrategy": "IPIfNonMatch",
    "rules": [
      { "type": "field", "domain": ["geosite:cn"], "outboundTag": "direct" },
      { "type": "field", "ip": ["geoip:private", "geoip:cn"], "outboundTag": "direct" },
      { "type": "field", "inboundTag": ["socks-in"], "outboundTag": "proxy-out" }
    ]
  },
  "outbounds": [
    { "tag": "proxy-out", "protocol": "vless", "streamSettings": { "network": "ws", "security": "tls" } },
    { "tag": "direct", "protocol": "freedom" },
    { "tag": "block", "protocol": "blackhole" }
  ]
}`,
        },
      },
      {
        id: 'ecosystem-evolution',
        title: '从 v2ray-core 到 Xray-core 与 sing-box：内核生态如何分合？',
        body: [
          '如果你去 GitHub 搜索 V2Ray，会发现除了官方的 `v2fly/v2ray-core` 之外，还有 `XTLS/Xray-core` 和 `SagerNet/sing-box` 两个极其活跃的项目。很多新手搞不清楚它们谁取代了谁，其实它们代表了三条清晰的技术路线。',
          '2020 年底，由于围绕 XTLS（旨在消除 TLS-in-TLS 双重加密性能损耗的技术）的开源协议与开发理念分歧，原 V2Ray 核心贡献者分叉出 Xray-core。Xray-core 保持了对 V2Ray 配置的向下兼容，并以极快的迭代速度先后推出了 XTLS-Vision 流控、REALITY 无证书伪装协议以及 SplitHTTP/XHTTP 等创新传输层，迅速成为自建用户和新一代客户端（如 v2rayN、Shadowrocket）的事实标准内核。',
          '与此同时，官方的 v2fly/v2ray-core 则迈入 v5 架构，更加侧重模块化配置重构与稳健维护，但对 REALITY、Hysteria2 等前沿抗审查特性的跟进相对保守。而后来崛起的 sing-box（以及 Clash 系的 Mihomo 内核）则跳出了单一 V2Ray 阵营，主打“全协议通用平台”——一个内核同时原生支持 VLESS、REALITY、Shadowsocks-2022、Trojan、Hysteria2、TUIC 与 WireGuard，且在 TUN 虚拟网卡、内存占用和移动端适配上表现极为出色。',
        ],
        subsections: [
          {
            id: 'v2ray-dns-and-fakedns',
            title: '被低估的核心组件：内置 DNS 引擎与防污染分流闭环',
            body: [
              '除了入站与出站管道，V2Ray 架构中极其关键却常被新手忽略的模块是内置 DNS 路由引擎。在跨境代理环境中，如果把所有域名都交由本地运营商 DNS 解析，海外网站会遭遇严重的 DNS 污染并返回虚假 IP；而如果把所有域名都发往海外节点解析，国内网站又会被 CDN 错误调度到绕路海外的边缘服务器，导致访问国内视频和网盘奇慢无比。',
              'V2Ray 的内置 DNS 允许按域名列表指定不同的上游解析服务器：命中 `geosite:cn` 的国内域名直接走阿里或腾讯 DoH/UDP 解析，并携带国内真实客户端子网信息以获得最近的 CDN 节点；命中海外规则或未匹配的域名则通过代理出站发往 Cloudflare 或 Google 的加密 DNS 解析。配合 FakeDNS（虚拟 IP 映射）与 Sniffing 嗅探技术，客户端甚至可以在真正发出 DNS 查询之前就完成域名级精准分流，大幅降低网页首屏打开延迟。',
            ],
          },
          {
            id: 'v2ray-mux-and-xudp',
            title: '多路复用（Mux.Cool）与 XUDP：何时该开，何时必须关？',
            body: [
              'V2Ray 较早引入了名为 Mux.Cool 的多路复用技术，允许将多条并发的浏览器短连接复用进同一条底层 TCP 代理连接中，从而省去频繁建立 TCP 与 TLS 握手的开销。在早期单连接延迟较高的 WebSocket + CDN 场景下，开启 Mux 确实能改善多图网页的加载体验。',
              '但在现代代理实践中，盲目开启 Mux 往往适得其反：第一，如果底层本身已经是 TCP，在一条 TCP 里嵌套多条内层 TCP 会触发严重的“TCP-over-TCP 队头阻塞与双层拥塞控制冲突”，一旦发生轻微丢包，所有复用的网页请求都会同时卡死；第二，VLESS 搭配 `xtls-rprx-vision` 流控时，协议规范明确禁止开启传统 Mux，否则会直接破坏 Vision 的零拷贝直通机制。目前更推荐仅在 UDP 转发场景中使用 Xray 原生的 XUDP，或在传输层直接采用原生支持多路复用的 gRPC 与 QUIC。',
              '此外，对于从旧版 V2Ray 配置迁移到现代桌面客户端的用户，还应留意 GeoIP 与 GeoSite 规则数据库文件的定期更新。由于国内互联网服务商的云机房 IP 段与海外流媒体域名清单都在持续变动，如果客户端里加载的还是两三年前的陈旧路由数据库，即便 V2Ray 路由引擎本身写得再严密，也会不断出现国内站点误走代理浪费流量、或海外新上线 AI 服务被误判直连而无法访问的尴尬现象。养成每周自动更新一次规则库的习惯，就能让多协议路由始终保持高精度运转。',
            ],
          },
        ],
      },
      {
        id: 'when-you-meet-v2ray',
        title: '日常使用机场时，遇到“V2Ray 订阅”该怎么正确处理？',
        body: [
          '理解架构演进后，回到实际使用场景就会清晰很多。当前绝大多数机场后台都会同时提供“Clash 订阅”和“V2Ray 通用订阅（Base64）”两个按钮。你可以按以下原则判断何时该选它、用什么软件接管。',
        ],
        steps: [
          {
            num: '01',
            title: '明确本地客户端所偏好的订阅格式',
            detail: '如果你使用 Clash Verge Rev、Mihomo Party 或 Stash，应优先复制机场提供的 Clash YAML 订阅，因为里面已经预置了完善的策略组与自动测速规则；若使用 v2rayN、v2rayNG 或 Shadowrocket，则可直接导入 V2Ray 通用订阅链接。',
          },
          {
            num: '02',
            title: '警惕客户端内核版本过旧导致的新协议报错',
            detail: '现代“V2Ray 订阅”里经常混杂着 VLESS-REALITY 或 Hysteria2 节点。如果使用多年前的老版 v2ray-core 内核导入，会出现无法识别参数或直接跳过节点的情况，务必在客户端设置中将核心切换至最新 Xray-core 或 sing-box。',
          },
          {
            num: '03',
            title: '开启域名嗅探（Sniffing）避免分流失效',
            detail: '当使用透明代理或 TUN 模式时，客户端看到的往往只有目标 IP。开启 V2Ray/Xray 的 Sniffing 嗅探功能后，内核能自动从 TLS 握手中提取 SNI 域名重新触发路由匹配，大幅降低国内直连误判率。',
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'V2Ray 生态三大主流代理内核对比',
      headers: ['对比维度', 'v2ray-core（v2fly）', 'Xray-core（XTLS）', 'sing-box'],
      rows: [
        ['核心定位', 'Project V 官方稳健版内核', 'VLESS / REALITY / XHTTP 创新主力', '全协议现代化通用代理平台'],
        ['VLESS + REALITY', '不支持原生 REALITY', '首发且最完整支持', '原生完整支持'],
        ['Hysteria2 / TUIC', '不支持', '不支持（专注 TCP/TLS 生态）', '原生完整支持'],
        ['Shadowsocks-2022', '部分版本支持有限', '完整支持', '规范核心推动者，支持最全'],
        ['TUN 虚拟网卡支持', '需借助外部工具或客户端封装', '需借助客户端封装', '原生内置高性能 TUN 协议栈'],
        ['常见搭配客户端', '早期 v2rayN / Qv2ray', 'v2rayN / v2rayNG / Nekoray', 'sing-box 官方客户端 / Hiddify / GUI.for.SingBox'],
      ],
    },
    prosCons: {
      pros: [
        '“入站—路由—出站”三层解耦架构极其灵活，能够满足从个人分流到企业级多级中转的几乎所有网络拓扑需求。',
        '传输层与代理协议正交组合，WebSocket + TLS + CDN 等方案在极端封锁环境下具备极强的生存与救援能力。',
        '催生了 Xray-core 与现代分流规则生态（GeoIP / GeoSite），文档与社区排障资源极其丰富。',
      ],
      cons: [
        '原生 JSON 配置文件冗长晦涩，手工编写门槛明显高于 Clash YAML 或传统 Shadowsocks 配置。',
        '原版 v2ray-core 对 REALITY、Hysteria2 等近两年主流新协议支持滞后，实际部署往往需要转向 Xray-core 或 sing-box。',
        '命名历史上容易让新手混淆“内核”“协议”和“订阅格式”，增加初期沟通和排障成本。',
      ],
    },
    scenarios: [
      {
        title: '复杂分流与多级链式代理拓扑',
        desc: '需要按域名、源 IP 或端口将流量精准分发给不同出口，甚至搭建“国内中转 → 海外落地 → 流媒体解锁机”链式转发时，V2Ray/Xray 路由引擎极为得心应手。',
      },
      {
        title: '借助 CDN 抢救被封锁的海外服务器',
        desc: '利用 V2Ray 的底层传输解耦能力，将代理流量封装为标准 WebSocket + TLS 或 gRPC + TLS，通过 CDN 边缘节点中转恢复可用性。',
      },
      {
        title: '移动端与桌面端通用订阅接入',
        desc: '通过 v2rayN、v2rayNG 等集成 Xray-core 的客户端直接导入 Base64 节点集合，配合 GeoSite 规则库实现开箱即用的国内外分流。',
      },
    ],
    relatedFaqIds: ['faq-44', 'faq-63', 'faq-75'],
    relatedArticleUrls: [
      { label: 'VMess 协议原理：时钟校验与 AEAD 升级', href: '/knowledge/protocol/vmess-protocol-guide/' },
      { label: 'VLESS 协议与 XTLS-Vision 流控解析', href: '/knowledge/protocol/what-is-vless-protocol/' },
      { label: 'Mihomo 内核基础知识与配置解析', href: '/knowledge/clients/mihomo-core-basics/' },
      { label: 'sing-box 安装与多协议配置教程', href: '/knowledge/clients/sing-box-install-config/' },
    ],
    sources: [
      'Project V（v2fly）官方架构文档与路由规范',
      'XTLS / Xray-core 官方设计说明与版本演进记录',
      'SagerNet sing-box 官方多协议文档',
    ],
  },
  {
    slug: 'what-is-vless-protocol',
    categorySlug: 'protocol',
    url: '/knowledge/protocol/what-is-vless-protocol/',
    code: 'KB-P04',
    categoryName: '代理协议百科',
    title: 'VLESS协议是什么？轻量无状态设计与 XTLS-Vision 流控解析',
    seoTitle: 'VLESS协议是什么？无加密轻量设计、UUID鉴权与XTLS-Vision流控深度解析 | 机场SSR',
    metaDescription:
      '深入剖析 VLESS 协议为什么主动放弃内置加密层、它与 VMess 的本质差异、TLS-in-TLS 双重加密指纹问题，以及 XTLS-Vision 流控如何实现高效直通与抗识别。',
    subtitle: '做减法的现代代理协议典范：卸下冗余加密包袱，把安全交给 TLS 1.3，把效率交给 XTLS-Vision',
    primaryKeyword: 'VLESS协议',
    secondaryKeywords: ['VLESS是什么', 'XTLS-Vision', 'VLESS与VMess区别', 'TLS-in-TLS', 'xtls-rprx-vision'],
    searchIntent: '协议原理与技术选型',
    updatedAt: '2026-04-12',
    readTime: '11 分钟',
    author: '机场SSR 网络工程组',
    popular: true,
    layoutKind: 'protocol',
    entities: [
      { label: '协议名称', value: 'VLESS（无状态轻量级代理协议）' },
      { label: '提出团队', value: 'Xray-core / Project X（前身源自 V2Ray 社区提案）' },
      { label: '鉴权方式', value: '16 字节 UUID 明文校验（完全依赖外层传输加密）' },
      { label: '核心理念', value: '协议本身不加密，彻底消除外层 TLS 与内层加密的双重损耗' },
      { label: '关键流控', value: 'xtls-rprx-vision（打散内层 TLS 特征并实现加密数据直通）' },
      { label: '黄金搭档', value: 'VLESS + TLS + Vision 或 VLESS + REALITY + Vision' },
    ],
    sections: [
      {
        id: 'why-vless-drops-encryption',
        title: '反直觉的工程哲学：为什么 VLESS 敢“不做加密”？',
        body: [
          '初次接触 VLESS 的用户，往往会在配置面板里看到 `encryption: none` 这一行字段，心里难免咯噔一下：“一个代理协议居然不加密，那我的上网数据岂不是全在公网裸奔？”',
          '这恰恰是 VLESS 设计中最精妙的“减法哲学”。在 VLESS 诞生之前，VMess 搭配 TLS 传输（例如 VMess + WS + TLS）已经成为主流部署形态。仔细审视这条链路你会发现严重的资源浪费：用户在浏览器访问 HTTPS 网站时，业务数据已经被目标网站加密了第一遍；进入 VMess 协议后，VMess 的 AEAD 引擎又把它加密了第二遍；离开节点前，外层传输通道的 TLS 1.3 再把它加密第三遍。',
          '这种层层套娃的加密不仅白白消耗了服务器与手机端宝贵的 CPU 算力（在千兆转发和高并发机场节点上尤为明显），还引入了 VMess 强依赖系统时钟同步、报头冗长等历史包袱。VLESS 的设计者非常干脆地提出：既然现代代理在公网上几乎必然运行在 TLS 1.3、REALITY 或专线加密隧道之上，那代理协议层就只负责做“极简身份鉴权（UUID）+ 目标地址指令传递 + 协议版本协商”，把传输机密性和完整性完全交托给外层更成熟、且受硬件广泛加速的 TLS 1.3 或 REALITY 协议栈。',
        ],
        callout: {
          type: 'warning',
          title: '绝对不要在公网裸奔纯 VLESS（无 TLS / 无 REALITY）',
          text: '因为 VLESS 本身默认不加密载荷（encryption 固定为 none），如果脱离 TLS、REALITY 或已加密的内部专线直接暴露在公网 TCP 上，你的 UUID 和访问流量将会以明文形式穿行网络。公网环境下，VLESS 必须与 TLS 或 REALITY 绑定使用。',
        },
      },
      {
        id: 'protocol-header-and-fallback',
        title: '极简二进制报头与智能回落（Fallback）协同机制',
        body: [
          '卸下加密模块后，VLESS 的握手报头精简到了极致。客户端在建立外层安全通道后，只需发送一段紧凑的二进制指令头：1 字节协议版本号、16 字节标准 UUID 身份标识、可选的附加信息长度与 Protobuf 扩展字段（用于携带流控指令如 Vision）、1 字节请求指令（TCP / UDP / Mux）以及目标端口与地址。服务端验证 UUID 通过后，回复极短的响应头即可立刻开始双向流转发。',
          '更重要的是，VLESS 放弃了 VMess 严格依赖正负 90 秒系统时间校验的设计。这意味着哪怕用户的老旧手机、虚拟机或软路由时钟慢了几分钟，只要外层 TLS 证书有效期校验没有出错，VLESS 依然可以秒连，大幅降低了机场客服最头疼的“时间不同步导致全节点超时”工单。',
          '在服务端部署中，VLESS 通常与多级回落（Fallback）机制紧密配合：443 端口收到的合法 UUID 流量直接交由代理转发；若遇到来自浏览器、爬虫或审查系统的非 VLESS 探测请求，服务端会无缝将其转发到本地监听的 Nginx 或 Caddy 静态网站，返回真实合规的网页内容，让代理端口在外部视角下与普通 HTTPS 网站浑然一体。',
        ],
      },
      {
        id: 'tls-in-tls-and-vision',
        title: '核心突破：什么是 TLS-in-TLS 特征，XTLS-Vision 如何化解它？',
        body: [
          '哪怕用上了 VLESS + 标准 TLS 1.3，安全研究人员在 2022 年前后还是发现了一个极其隐蔽的流量识别切入点——“TLS-in-TLS”（套娃 TLS）握手特征。',
          '试想一下，如今超过 95% 的网页流量本身都是 HTTPS（即内层 TLS）。当你通过一条常规代理隧道（外层 TLS）访问某个 HTTPS 网站时，外层隧道虽然加密了内容，却没有藏住“数据包大小与交互节拍”。内层浏览器发出的 ClientHello（约 500 字节）、服务端返回的证书链（数个连续满载包）以及 Finished 确认帧，在外层 TLS 记录层里会呈现出高度同步的包长与方向节奏。审查防火墙无需破解密文，只需统计外层 TLS 隧道前几个数据包的长度序列与往返规律，就能高置信度判定“这条 HTTPS 连接里面还套着另一条加密隧道”。',
          '为了根治这一顽疾，Xray-core 推出了 `xtls-rprx-vision` 流控模式，它分两步优雅地拆解了 TLS-in-TLS 问题：',
        ],
        subsections: [
          {
            id: 'vision-padding',
            title: '第一步：握手阶段智能随机填充（打散内层 TLS 指纹）',
            body: [
              '在代理连接刚建立、且内层流量正在执行 HTTPS 握手的最初几个数据包期间，Vision 流控会自动介入，对外层数据包施加符合真实网页特征的随机长度填充（Padding）并重写分片边界。这样一来，原本清晰可辨的内层 ClientHello 与证书链包长轮廓被彻底抹平，旁路统计模型无法再从包长序列中提取出套娃特征。',
            ],
          },
          {
            id: 'vision-splice',
            title: '第二步：识别内层加密完成后触发外层“直通”（免双重加解密）',
            body: [
              '一旦 Vision 引擎检测到内层流量本身已经是安全的 TLS 1.3 加密应用数据（Application Data），继续在外层反复加解密不仅毫无安全增益，还浪费算力。此时两端通过隐蔽指令切换至直通模式：外层不再对已经加密的内层密文进行二次加密，而是直接利用 Linux 内核的 `splice` 零拷贝机制在网卡套接字间高效搬运数据。这既消除了 TLS-in-TLS 的长度特征，又让单核服务器的转发吞吐暴涨数倍，实现了安全性与性能的双赢。',
            ],
          },
        ],
        codeBlock: {
          lang: 'text',
          title: 'VLESS + XTLS-Vision 流量处理状态机示意',
          code: `客户端发起外层连接 (TLS 1.3 或 REALITY 握手完成)
   │
   ▼
发送 VLESS 精简报头 [Ver(1B) | UUID(16B) | Addons(Vision) | Cmd | Target]
   │
   ├─► 阶段 A：内层 HTTPS 握手期 (ClientHello / ServerHello / Cert)
   │      └─► Vision 自动注入随机 Padding，彻底抹平 TLS-in-TLS 包长指纹
   │
   └─► 阶段 B：检测到内层进入加密 Application Data 阶段
          └─► 触发 Vision 加密直通 (Linux 环境下支持 splice 零拷贝转发)
              └─► 避免双重加密开销，吞吐贴近物理网卡线速`,
        },
      },
      {
        id: 'vless-transport-variants',
        title: 'VLESS 常见传输组合怎么选？TCP Vision、WS、gRPC 与 XHTTP',
        body: [
          '在机场订阅或自建脚本里，VLESS 从不单独出现，总是带着不同的传输后缀。不同组合的适用边界非常分明：',
          '第一种是 `VLESS + REALITY + Vision`（或 `VLESS + TLS + Vision`）：这是目前直连 VPS 与高端直连节点的最强形态。它直接运行在原生 TCP 之上，既保留了 Vision 的抗 TLS-in-TLS 能力与极致吞吐，又免除了 WebSocket/gRPC 的额外分帧开销。',
          '第二种是 `VLESS + WebSocket + TLS` 与 `VLESS + gRPC + TLS`：这类组合不能开启 Vision 流控，主要价值在于兼容 Cloudflare 等 CDN 反向代理，以及穿越只放行标准 HTTP/2 或 WebSocket 网关的严苛企业内网。其中 gRPC 支持多路复用（单条 TCP 并发承载多个请求），在频繁建立短连接的网页浏览场景下比 WS 延迟更平稳。',
          '第三种是新兴的 `VLESS + XHTTP（SplitHTTP）`：它将上行与下行流拆分为标准的 HTTP/1.1、HTTP/2 或 HTTP/3 请求，既能穿透各类 CDN 与中间代理，又支持上下行物理线路分离，成为复杂审查环境下的前沿补充方案。',
        ],
        subsections: [
          {
            id: 'vless-encryption-future',
            title: '进阶补充：VLESS 的原生后量子加密扩展与纯传输安全边界',
            body: [
              '尽管“默认 `encryption: none`”是 VLESS 最广为人知的标签，但设计者在协议诞生之初就刻意保留了 `encryption` 字段的扩展接口。随着社区对纯 CDN 或不完全受信任中转链路安全性的进一步探索，新版 Xray-core 也开始引入可选的 VLESS 原生后量子/轻量加密扩展（基于 ML-KEM 与 X25519 混合密钥交换），用于在无法部署端到端 REALITY 的特殊中转环境下防止中间节点窥探明文。',
              '对于绝大多数日常使用机场或常规自建 VPS 的普通读者而言，仍应牢记最朴素的安全底线：检查客户端里的节点参数，确保 `security` 字段明确为 `reality` 或 `tls`（切勿出现 `security: none` 的公网直连节点），同时在原生 TCP 传输下确认 `flow` 字段已正确启用 `xtls-rprx-vision`，即可兼得极致的转发效率与现代级别的抗探测能力。',
            ],
          },
          {
            id: 'vless-client-pitfalls',
            title: '常见配置踩坑：为什么导入 VLESS 节点后测速全是 -1 或超时？',
            body: [
              '在实际排障中，VLESS 节点连不上最常见的原因有三个：第一是内核版本滞后——老版 Clash 内核（Premium/原版闭源核心）根本不认识 VLESS 协议，必须更换为 Mihomo（Clash.Meta）、sing-box 或 Xray-core；第二是 `flow` 字段错配——当传输方式为 `ws`、`grpc` 或 `xhttp` 时，如果不小心填入了 `xtls-rprx-vision`，客户端会直接报语法或握手错误；第三是客户端未开启 `uTLS` 指纹或填错了与服务端不一致的 `SNI / PublicKey`，导致外层安全握手在第一轮就被服务端静默丢弃。',
              '另一个容易被忽略的细节是客户端之间的订阅转换兼容性。许多用户习惯把机场的 V2Ray 通用链接粘贴到第三方在线订阅转换后端，再导出为 Clash 配置文件。如果所选的在线转换后端版本过于陈旧，它可能会在转换过程中直接丢弃 `flow: xtls-rprx-vision`、REALITY 公钥或 `client-fingerprint` 字段，导致导入后的 VLESS 节点全部报错或退化为无法握手的残缺配置。最稳妥的做法是直接使用机场原生提供的 Clash Meta / Mihomo 订阅，或使用本地客户端直接解析原始 VLESS 链接，同时在隐私层面也能避免把个人节点密钥暴露给陌生第三方服务器。',
            ],
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'VLESS 与 VMess、Trojan 核心特性深度对比',
      headers: ['对比维度', 'VLESS（+ Vision）', 'VMess（AEAD）', 'Trojan'],
      rows: [
        ['协议层加密', '默认无（依赖外层 TLS/REALITY）', '强制内置 AEAD 加密', '无（完全依赖标准 TLS）'],
        ['时钟同步依赖', '无（不因几分钟时差断连）', '强依赖（误差超过 90 秒拒绝）', '无'],
        ['抗 TLS-in-TLS 指纹', '极强（Vision 填充 + 零拷贝直通）', '弱（无原生抗套娃填充）', '中（纯透传易暴露内层包长节奏）'],
        ['协议开销与 CPU', '极低（支持零拷贝直通）', '偏高（外层 TLS 时存在双重加密）', '低（无额外加密层）'],
        ['CDN 中转兼容性', '极佳（WS / gRPC / XHTTP）', '良好（WS / gRPC）', '良好（WS / gRPC 扩展）'],
        ['客户端支持广度', '现代主流内核全面支持', '几乎所有老旧与新客户端均支持', '全平台兼容性极高'],
      ],
    },
    prosCons: {
      pros: [
        '彻底摆脱冗余协议加密与严苛时钟校验，报头精简、容错率高，服务端并发承载能力远超 VMess。',
        '配合 xtls-rprx-vision 流控可同时解决 TLS-in-TLS 指纹泄露与双重加密 CPU 瓶颈两大难题。',
        '扩展性极强，向上兼容 REALITY 无证书伪装，向下兼容 WS/gRPC/XHTTP 穿透 CDN。',
      ],
      cons: [
        '协议本身不加密，若误配置为公网裸 TCP（无 TLS/REALITY）将直接暴露明文流量与 UUID。',
        'Vision 流控仅适用于原生 TCP 传输（TLS 或 REALITY），无法在套 CDN 的 WebSocket 或 gRPC 模式下开启。',
        '部分极其老旧的代理客户端（如停更多年的原版 Clash）不支持 VLESS，必须升级至 Mihomo、sing-box 或 Xray 系客户端。',
      ],
    },
    scenarios: [
      {
        title: '海外直连 VPS 与抗审查主力节点',
        desc: '搭配 REALITY 与 xtls-rprx-vision，是目前公网直连环境下兼顾隐蔽性、零证书维护成本与高速转发的黄金组合。',
      },
      {
        title: '高并发机场节点与千兆带宽转发',
        desc: '利用无双重加密特性与零拷贝直通，在相同服务器硬件配置下能承载远高于 VMess 的并发连接与晚高峰吞吐。',
      },
      {
        title: 'CDN 套壳中转与企业防火墙穿透',
        desc: '切换底层传输为 WebSocket 或 gRPC + TLS 后，可无缝接入主流 CDN 边缘网络，在 IP 被阻断或企业网关限流时充当可靠备用通道。',
      },
    ],
    relatedFaqIds: ['faq-75', 'faq-63', 'faq-51'],
    relatedArticleUrls: [
      { label: 'REALITY 协议原理：无自签证书借壳伪装', href: '/knowledge/protocol/what-is-reality-protocol/' },
      { label: 'VMess 协议介绍与历史兼容定位', href: '/knowledge/protocol/vmess-protocol-guide/' },
      { label: 'V2Ray 与 Xray-core 架构演进解析', href: '/knowledge/protocol/what-is-v2ray/' },
      { label: 'REALITY 专题深度指南', href: '/protocols/reality/' },
    ],
    sources: [
      'XTLS / Xray-core VLESS 协议规范与 XTLS-Vision 技术白皮书',
      'Xray-core GitHub 讨论区：TLS-in-TLS 流量特征分析与 Padding 设计',
      'Mihomo 与 sing-box 官方 VLESS 出站配置文档',
    ],
  },
  {
    slug: 'what-is-reality-protocol',
    categorySlug: 'protocol',
    url: '/knowledge/protocol/what-is-reality-protocol/',
    code: 'KB-P05',
    categoryName: '代理协议百科',
    title: 'REALITY是什么？无自签证书 TLS 借壳伪装与抗主动探测原理',
    seoTitle: 'REALITY协议是什么？无证书TLS借壳伪装、uTLS指纹与抗主动探测深度解析 | 机场SSR',
    metaDescription:
      '深度拆解 XTLS REALITY 协议如何彻底消除自建域名与 TLS 证书特征：从 X25519 密钥交换、SessionID 隐写鉴权到真实目标网站证书链借用，以及偷自己与选站原则。',
    subtitle: '把“伪装像大厂网站”推进到极致：不买域名、不签证书，直接借用真实合规站点的完整 TLS 身份',
    primaryKeyword: 'REALITY协议',
    secondaryKeywords: ['VLESS REALITY', '无证书TLS', 'uTLS指纹', '抗主动探测', 'X25519公钥'],
    searchIntent: '前沿协议原理解析与部署选型',
    updatedAt: '2026-04-12',
    readTime: '12 分钟',
    author: '机场SSR 网络工程组',
    featured: true,
    popular: true,
    layoutKind: 'protocol',
    entities: [
      { label: '协议全称', value: 'XTLS REALITY（下一代 TLS 传输安全层）' },
      { label: '首发内核', value: 'Xray-core v1.8.0+（现已被 sing-box、Mihomo 全面支持）' },
      { label: '核心突破', value: '彻底消除服务端自定义域名与 Let’s Encrypt 证书指纹' },
      { label: '鉴权载体', value: 'X25519 临时公钥协商 + TLS ClientHello SessionID 隐写验证' },
      { label: '客户端必备', value: 'uTLS 指纹模拟（chrome / firefox / safari / randomized）' },
      { label: '经典组合', value: 'VLESS + REALITY + xtls-rprx-vision' },
    ],
    sections: [
      {
        id: 'why-traditional-tls-leaks',
        title: '传统 TLS 代理的阿喀琉斯之踵：为什么买了域名和证书还是会被认出来？',
        body: [
          '在 REALITY 出现之前，Trojan 和 VLESS + TLS 曾被认为已经触及伪装天花板：只要买一个正经域名、申请一张 Let’s Encrypt 的合法 SSL 证书、在 443 端口后面挂一个 Nginx 伪装站，外人看起来就和普通 HTTPS 网站一模一样。',
          '然而，实战攻防很快揭示了传统 TLS 代理在“元信息层面”的暴露点。审查系统哪怕根本不破解加密内容，也能通过三条旁路线索精准勾勒出可疑节点：第一，证书透明度日志（Certificate Transparency）与域名画像——一个昨天刚注册的冷门后缀域名、挂在知名机房的廉价 VPS IP 上、由免费 CA 签发证书，且每天只有极少数固定国内 IP 与其保持长达数小时的大流量长连接，这在风控模型眼里几乎等同于自我举报；第二，服务端 TLS 指纹差异——Go 语言原生 `crypto/tls` 库的 ServerHello 扩展顺序与主流商业 CDN 或 Nginx 存在细微差别；第三，客户端如果直接用程序默认库发请求，其 JA3/JA4 客户端指纹会瞬间暴露“你不是真正的 Chrome 浏览器”。',
          'REALITY 给出的解法堪称降维打击：既然买域名、签证书、搭伪装站全是破绽，那干脆全部删掉——我们直接“借用”互联网上本来就拥有极高信誉、支持 TLS 1.3 和 H2 的真实大厂网站作为盾牌。',
        ],
      },
      {
        id: 'handshake-cryptography',
        title: '借壳而不破壳：REALITY 握手的密码学魔术拆解',
        body: [
          '很多人听到“借用别人网站的域名和证书”，第一反应是怀疑：“我没有微软或苹果的私钥，怎么可能骗过 TLS 1.3 的证书签名验证？”答案是：REALITY 根本没有去伪造大厂的私钥，而是把“面向审查者的外部视角”和“面向合法客户端的内部视角”做了极其精密的双向分流。',
        ],
        subsections: [
          {
            id: 'client-hello-steganography',
            title: '1. 客户端发起伪装握手与 SessionID 隐写鉴权',
            body: [
              '部署 REALITY 时，服务端会生成一对 X25519 椭圆曲线公私钥（PrivateKey 留在服务器，PublicKey 与 ShortId 写入客户端配置）。当合法客户端发起连接时，它先借助 uTLS 库生成一份与真实 Chrome 或 Safari 浏览器比特级一致的 TLS 1.3 ClientHello 报文，将 SNI 填为选定的真实目标网站域名（例如某高信誉海外站点）。同时，客户端利用服务端公钥与自己的临时密钥算出共享密钥，把协议版本、时间戳和 ShortId 加密后，严丝合缝地塞进 ClientHello 原本就是 32 字节随机数的 `SessionID` 字段中。',
            ],
          },
          {
            id: 'prober-vs-legit-branch',
            title: '2. 服务端的毫秒级双轨分流：探测者见真身，自己人进隧道',
            body: [
              '数据包抵达 REALITY 服务端 443 端口后，服务端用自己的 PrivateKey 尝试解密 ClientHello 中的 SessionID。如果解密校验失败——意味着来访者是普通爬虫、误闯的浏览器，或是审查系统的主动探测机器人——REALITY 服务端会立刻化身为一台纯粹的 TCP 透明转发器，把探测者的原始字节流原封不动转发给真正的目标网站，再把目标网站返回的真实 ServerHello、权威 CA 证书链、OCSP 装订和真实网页内容原样传回给探测者！',
              '从主动探测者的视角看，这台 IP 返回的证书签名完全合法（由目标网站真实私钥签发）、TLS 指纹无懈可击、网页内容货真价实，甚至连证书吊销状态都丝毫不差——因为它本质上就是由真实大厂服务器实时回答的。',
            ],
          },
          {
            id: 'temp-trusted-cert',
            title: '3. 合法客户端如何完成真实验证且防中间人攻击？',
            body: [
              '如果是携带了合法加密 SessionID 的自己人，REALITY 服务端则无需再向目标网站申请网页，而是直接在内存中利用双方已知的共享密钥（AuthKey）派生出一张“临时可信证书”签名，并完全模仿目标网站的 ServerHello 报文结构与扩展顺序完成 TLS 1.3 握手。因为合法客户端提前掌握了服务端公钥，能够准确验证这份临时签名，所以不仅不会发生“忽略证书校验”的安全漏洞，反而彻底免疫了传统中间人（MITM）攻击——任何企图劫持并替换证书的中间节点都会因为没有服务端私钥而被客户端瞬间识破并断连。',
            ],
          },
        ],
        codeBlock: {
          lang: 'text',
          title: 'REALITY 服务端双向分流与零自签证书工作流',
          code: `                      ┌─► [非法流量 / 主动探测]
                      │    原样 TCP 透传至真实目标站 (dest:443)
ClientHello (带 SNI) ──┼─►  探测者收到 100% 真实的权威 CA 证书与官网页面
 (SessionID 藏鉴权)   │
                      └─► [合法客户端 (X25519 + ShortId 验证通过)]
                           服务端用 AuthKey 签发临时证书完成 TLS 1.3 握手
                           ─► 结合 xtls-rprx-vision 进入高速加密代理隧道`,
        },
      },
      {
        id: 'choosing-dest-target',
        title: '工程落地关键：目标伪装站（Dest / SNI）该如何科学挑选？',
        body: [
          'REALITY 虽强，但并非随便填一个大厂域名就能高枕无忧。不恰当的伪装目标（Target/SNI）不仅会拖慢探测回落响应，反而可能制造新的统计异常。在生产环境部署或评估机场 REALITY 节点时，有四条黄金工程准则：',
        ],
        steps: [
          {
            num: '01',
            title: '必须硬性满足 TLS 1.3、X25519 与 HTTP/2',
            detail: 'REALITY 握手严格建立在 TLS 1.3 与 X25519 密钥交换之上。所选目标网站本身必须原生支持 TLS 1.3 和 H2，且不能强制跳转至其他子域名，否则探测回落时的特征行为会与客户端真实连接不一致。',
          },
          {
            num: '02',
            title: '优先同机房或低延迟邻近站点（“偷邻居”）',
            detail: '如果你的代理服务器位于日本东京机房，却去借用一个远在欧洲法兰克福的目标站，主动探测包经过转发后 RTT 会凭空多出 200ms 以上，且 IP 归属地与目标站 ASN 严重错位。理想做法是寻找位于同地区、同云厂商甚至同自治系统（ASN）下的大型合规站点，让路由延迟与网络拓扑高度自洽。',
          },
          {
            num: '03',
            title: '避开被大规模滥用的“网红默认域名”',
            detail: '部分一键脚本长期把某两三个固定大厂域名写死为默认示例，导致全网成千上万台廉价 VPS 都在朝同一个域名发送异常比例的流量。选择正常但不过度扎堆的海外知名企业官网、开源镜像或大型 SaaS 域名，隐蔽性远胜于千篇一律的默认项。',
          },
          {
            num: '04',
            title: '客户端务必开启 uTLS 指纹模拟',
            detail: '服务端再天衣无缝，如果客户端发出的是裸 Go TLS 指纹，依然会在第一步暴露。客户端配置中必须明确指定 `fingerprint: chrome`、`safari` 或 `randomized`，让 ClientHello 的加密套件与扩展排序贴合真实主流浏览器。',
          },
        ],
        callout: {
          type: 'tip',
          title: '进阶实践：如果手里已有自建合规站，为什么“偷自己”也是好方案？',
          text: 'REALITY 本意是免去买域名的麻烦，但对于原本就运营着海外业务官网或高速静态站的团队，也可以将 dest 指向同机房的其他合规站点甚至合规反向代理。关键在于避免把 REALITY 套在 CDN 后面——REALITY 必须客户端与服务端直连 TCP，不支持经过 Cloudflare 等中间 TLS 终结节点。',
        },
      },
      {
        id: 'reality-limits-and-misconceptions',
        title: '客观看待边界：REALITY 并不是能治百病的“防封神药”',
        body: [
          '虽然 REALITY 在协议伪装和抗主动探测上达到了近乎极致的工程水准，但用户仍需警惕两种常见误区。',
          '第一，REALITY 不能过 CDN。因为 CDN 边缘节点必须在边缘层终结客户端的 TLS 握手，这会直接破坏 REALITY 客户端与源站之间基于 X25519 与 SessionID 的端到端密码学验证。因此，如果你的服务器 IP 已经被彻底拉黑（ICMP 与 TCP 均不可达），REALITY 无法像 WS+TLS 那样借道 Cloudflare 复活。',
          '第二，REALITY 无法解决物理线路拥塞与高丢包问题。它底层依然运行在标准 TCP 协议之上，如果晚高峰期间运营商国际出口出现 15% 以上的剧烈丢包，TCP 拥塞控制依然会大幅降速。在这种极端弱网场景下，应当配合 Hysteria2 等基于 QUIC/UDP 的协议互为备份。',
        ],
        subsections: [
          {
            id: 'reality-spiderx-and-shortid',
            title: '参数深解：PublicKey、ShortId 与 SpiderX 到底分别起什么作用？',
            body: [
              '拿到一条 REALITY 节点链接时，除了常见的服务器 IP、端口和 UUID 外，还会看到 `pbk`（PublicKey）、`sid`（ShortId）和 `spx`（SpiderX）三个专属参数。其中 `pbk` 是由服务端私钥派生的 X25519 公钥，客户端必须凭借它完成临时共享密钥协商与防中间人证书验签；`sid` 是长度为 0 至 16 位十六进制字符的短标识符列表，服务端可以通过配置多个 `shortIds` 精细控制不同客户端分组的准入权限，哪怕未来需要吊销某组老配置也无需更换整台服务器的公私钥；而 `spx`（如 `/` 或特定子路径）主要用于配合服务端主动爬虫探测行为，用于模拟真实客户端在回落校验时的请求路径特征。',
            ],
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'REALITY 与传统 Trojan / VLESS-TLS 架构核心差异',
      headers: ['对比维度', 'VLESS + REALITY', 'VLESS + 标准 TLS', 'Trojan（标准 TLS）'],
      rows: [
        ['自购域名与 SSL 证书', '完全不需要', '必须自备域名与定时续签证书', '必须自备域名与定时续签证书'],
        ['主动探测回落体验', '原样透传真实大厂官网与真证书', '回落本地自建 Nginx 静态站', '回落本地自建 Nginx 静态站'],
        ['TLS 服务端指纹风险', '极低（镜像真实目标站特征）', '低至中（存在自签/冷门域名画像）', '低至中（依赖伪装站质量）'],
        ['防中间人攻击能力', '极强（X25519 公私钥端到端绑定）', '强（依赖 CA 证书链校验）', '强（依赖 CA 证书链校验）'],
        ['是否支持套 CDN', '不支持（必须端到端 TCP 直连）', '支持（搭配 WS / gRPC / XHTTP）', '支持（搭配 WS / gRPC）'],
        ['部署维护成本', '极低（生成密钥对即可上线）', '中（需维护域名、DNS 与证书续签）', '中（需维护域名、证书与伪装站）'],
      ],
    },
    prosCons: {
      pros: [
        '彻底告别域名购买、证书续签和自建伪装网站，从根源上消除了冷门域名与免费证书的元数据特征。',
        '主动探测流量实时透传至真实高信誉网站，探测者看到的是 100% 合法的权威 CA 证书与完整页面。',
        '与 VLESS + xtls-rprx-vision 天然绝配，同时兼顾抗 TLS-in-TLS 指纹、防中间人劫持与极高转发吞吐。',
      ],
      cons: [
        '不支持经由 Cloudflare 等第三方 CDN 中转，依赖服务端 IP 本身的连通性。',
        '底层基于 TCP，在跨洋晚高峰剧烈丢包的廉价直连线路上吞吐表现不如 Hysteria2。',
        '对伪装目标站（SNI/Dest）的选取有一定网络常识要求，乱填不支持 TLS 1.3 或跨洲高延迟站点会降低隐蔽性。',
      ],
    },
    scenarios: [
      {
        title: '公网直连 VPS 与高安全要求自建主力',
        desc: '无需域名和建站维护，即可在优质直连线路（如 CN2 GIA、日本软银、新加坡直连）上获得目前最顶级的抗主动探测与隐蔽能力。',
      },
      {
        title: '无专线直连机场的主力 TCP 协议',
        desc: '对于不采用昂贵 IEPL 专线、而是依托优质海外直连机房的性价比机场，VLESS + REALITY 是保障晚高峰节点存活率的核心技术底座。',
      },
      {
        title: '对 TLS 证书安全与防劫持敏感的科研/开发场景',
        desc: '借助 X25519 公钥双向校验机制，即使在复杂的公共 Wi-Fi 或企业代理网关环境下也能有效抵御中间人流量窥探。',
      },
    ],
    relatedFaqIds: ['faq-75', 'faq-51', 'faq-63'],
    relatedArticleUrls: [
      { label: 'VLESS 协议与 XTLS-Vision 流控详解', href: '/knowledge/protocol/what-is-vless-protocol/' },
      { label: 'REALITY 协议专题与部署实践', href: '/protocols/reality/' },
      { label: 'Hysteria2 弱网加速协议解析', href: '/knowledge/protocol/hysteria2-protocol-guide/' },
      { label: 'Trojan 协议标准 TLS 回落解析', href: '/knowledge/protocol/what-is-trojan-protocol/' },
    ],
    sources: [
      'XTLS / REALITY 官方设计白皮书（GitHub XTLS/REALITY）',
      'Xray-core v1.8+ uTLS 指纹模拟与 Vision 流控技术文档',
      'RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3',
    ],
  },
  {
    slug: 'what-is-trojan-protocol',
    categorySlug: 'protocol',
    url: '/knowledge/protocol/what-is-trojan-protocol/',
    code: 'KB-P06',
    categoryName: '代理协议百科',
    title: 'Trojan协议是什么？标准 TLS 443 伪装与回落机制深度解析',
    seoTitle: 'Trojan协议是什么？标准TLS 443伪装、密码哈希鉴权与回落原理详解 | 机场SSR',
    metaDescription:
      '系统讲解 Trojan 协议“放弃混淆、直接融入标准 HTTPS”的设计理念，剖析其 SHA224 密码头结构、443 端口合法回落机制、与 Shadowsocks 及 REALITY 的差异与机场实战定位。',
    subtitle: '以木马之名行大道至简之实：把代理流量藏进最寻常的 443 端口标准 HTTPS 网页会话中',
    primaryKeyword: 'Trojan协议',
    secondaryKeywords: ['Trojan是什么', 'Trojan回落机制', 'Trojan与VLESS区别', 'Trojan-Go', 'TLS443伪装'],
    searchIntent: '技术原理解析与协议对比',
    updatedAt: '2026-04-12',
    readTime: '11 分钟',
    author: '机场SSR 网络工程组',
    layoutKind: 'protocol',
    entities: [
      { label: '协议名称', value: 'Trojan（特洛伊木马协议）' },
      { label: '核心思想', value: '不做自定义加密或伪造混淆，直接运行在标准 TLS 1.2/1.3 之上' },
      { label: '默认端口', value: 'TCP 443（与全球 HTTPS 网页流量完全一致）' },
      { label: '鉴权方式', value: '56 字节十六进制 SHA224(Password) + CRLF' },
      { label: '抗探测核心', value: '真实域名证书 + 非法请求无缝回落至本地 Web 服务器' },
      { label: '现网地位', value: '全平台客户端兼容性极高，机场中转与直连生态的常青主力' },
    ],
    sections: [
      {
        id: 'imitate-not-obfuscate',
        title: '“不再伪装，直接成为 HTTPS”：Trojan 的破局思路',
        body: [
          '2019 年前后，代理协议正处于一场艰难的路线拉锯战中：一方面，Shadowsocks 纯随机加密流在公网直连环境下频频遭遇精准阻断；另一方面，SSR 那套手写模板拼凑出来的 `tls1.2_ticket_auth` 假混淆早已被深度包检测识破。行业迫切需要一种既不用造轮子写脆弱加密、又能彻底隐匿于互联网海量正常流量中的新范式。',
          'Trojan（取名自希腊神话中的“特洛伊木马”）用一种极其克制的方式打破了僵局。它的设计者敏锐地指出：全球互联网上占比最高、且审查防火墙最不可能一刀切封禁的加密协议，就是运行在 443 端口上的标准 HTTPS（HTTP over TLS）。既然如此，代理协议根本不需要自己再发明一套加密算法，也不需要去“假装”成 TLS——直接调用标准 OpenSSL 或 BoringSSL 建立一条 100% 货真价实的 TLS 1.3 加密通道，然后把极简的代理指令悄悄塞进这条合法通道的载荷里。',
          '这一设计思路直接启发了后来整个代理协议界的发展方向。可以说，没有 Trojan 在 443 端口跑通“标准 TLS + 合法网站回落”的工程闭环，就不会有后续 VLESS 与 REALITY 的水到渠成。',
        ],
      },
      {
        id: 'wire-format-and-fallback',
        title: '协议帧结构与回落机制（Fallback）全链路拆解',
        body: [
          'Trojan 的协议规范简短得令人惊讶，整份核心定义几乎可以在一页纸内写完。正是这种极致的简洁，让它拥有极低的解析开销和近乎 100% 的跨客户端兼容性。',
        ],
        subsections: [
          {
            id: 'trojan-header',
            title: '应用层首包结构：56 字节 SHA224 哈希 + 类 SOCKS5 请求',
            body: [
              '当客户端与 Trojan 服务端完成标准的 TCP 三次握手与标准 TLS 1.3 握手后，外层通道已经处于强加密保护之下。此时客户端在 TLS 隧道内发出的第一段数据，格式非常简单：首先是 56 字节的密码十六进制哈希值（`hex(SHA224(password))`），紧接着是一个回车换行符（`\\r\\n`）；随后是标准 SOCKS5 风格的指令头——1 字节命令码（`0x01` 代表 TCP 连接，`0x03` 代表 UDP 关联）、目标地址类型与域名/IP、2 字节目标端口，再加一个 `\\r\\n`，之后紧跟真实业务载荷。',
              '因为外层 TLS 已经提供了完备的机密性、防篡改和前向保密，Trojan 内部完全不做二次加密。这也是为什么在相同硬件下，Trojan 的转发吞吐远高于早期的 VMess + TLS。',
            ],
          },
          {
            id: 'trojan-fallback-engine',
            title: '抗主动探测的灵魂：443 端口的静默回落（Fallback）',
            body: [
              '假设现在有一个主动探测程序（或者好奇的路人）直接用浏览器访问你的 Trojan 域名 `https://example.com`，或者向 443 端口发送畸形的 HTTP/非代理探测包。双方同样会先完成合法的 TLS 握手——因为服务端配置的是真实权威 CA 签发的有效证书，握手不会报任何警告。',
              '握手结束后，浏览器发出的第一行数据是 `GET / HTTP/1.1\\r\\n...`。Trojan 服务端读取首包前 56 字节，发现它不匹配数据库里任何合法用户的 SHA224 密码哈希。此时，Trojan 绝对不会粗暴地重置 TCP 连接（RST），而是立刻将刚才已经读入缓冲区的原始明文数据，原封不动地转发给本机 80 端口运行着的 Nginx、Caddy 或 Apache 网站服务，并将网站返回的 HTML、CSS 和图片通过同一条 TLS 连接正常发回给探测者。在外部观察者眼里，这台服务器从头到尾就是一座安静运转的普通企业官网或技术博客。',
            ],
          },
        ],
        codeBlock: {
          lang: 'text',
          title: 'Trojan 协议首包结构与服务端分流逻辑',
          code: `[外层标准 TLS 1.3 隧道 (使用真实域名权威 CA 证书)]
   │
   ▼ 隧道内首包明文校验：
   ├─ 匹配成功：[56B hex(SHA224(password))] [0x0D 0x0A] [CMD] [ATYP+DST.ADDR+DST.PORT] [0x0D 0x0A] [Payload]
   │              └─► 放行至代理转发引擎 (TCP / UDP 双向流直通)
   │
   └─ 匹配失败：例如普通 HTTP 请求 "GET /index.html HTTP/1.1\\r\\n..."
                  └─► 静默回落 (Fallback) 至 127.0.0.1:80 (真实 Nginx 伪装网站)`,
        },
      },
      {
        id: 'trojan-ecosystem-and-variants',
        title: '从原版 Trojan 到 Trojan-Go、Mihomo 与机场大规模落地',
        body: [
          '原版 Trojan（由 trojan-gfw 团队用 C++ 编写）功能极其纯粹，但也留下了一些扩展空白，比如不支持经由 Cloudflare CDN 中转、不支持多路复用（Mux）以及缺乏客户端浏览器 TLS 指纹伪装。',
          '随后社区涌现出 Go 语言重写的 Trojan-Go，并由 Xray-core、sing-box 与 Mihomo 全面吸收进化，为 Trojan 补齐了三项关键能力：其一是 **Trojan over WebSocket / gRPC**，让 Trojan 流量得以穿越 CDN 边缘节点，在源站 IP 受限时作为灾备路径；其二是 **uTLS 指纹模拟**，让客户端发出的 TLS ClientHello 与 Chrome/Safari 保持一致；其三是 **机场多用户面板原生集成**，服务端只需在内存中维护一张用户密码 SHA224 哈希表，就能在单个 443 端口上以极低的内存消耗承载数万名并发用户的鉴权与流量统计。',
        ],
        callout: {
          type: 'note',
          title: '为什么很多高端中转与专线机场依然首选 Trojan？',
          text: '在机场商业运维中，稳定性与“零售后成本”比盲目追新更重要。相比需要客户端升级到最新内核才能解析的 REALITY 或 Hysteria2，Trojan 从 2020 年起就被几乎所有桌面端、手机端和路由器客户端原生支持。把 Trojan 部署在国内 BGP 入口或 IEPL 专线前段，既能保证客户端到入口之间的标准 TLS 加密，又能确保哪怕用户用的是三年前的旧版 Shadowrocket 或老旧软路由固件也能一键连通。',
        },
      },
      {
        id: 'trojan-weaknesses-today',
        title: '客观评估：Trojan 在 2026 年的公网直连环境下有哪些局限？',
        body: [
          '尽管 Trojan 在兼容性与工程简洁度上无可挑剔，但在直接穿越严格审查公网出口的自建场景中，它已经逐步让位于 VLESS + REALITY。原因主要集中在两点：',
          '第一是运维与域名暴露成本。部署一个合格的 Trojan 直连节点，你必须拥有一个独立域名、维护证书自动续签（如 ACME / Let’s Encrypt），并搭建一个像模像样的本地伪装站点。一旦域名在证书透明度日志或 SNI 流量统计中被标记为高风险代理域名，整条链路就需要更换域名重新配置。',
          '第二是缺乏原生的抗 TLS-in-TLS 填充流控。标准 Trojan 在完成外层 TLS 握手后，直接透传内层浏览器的 HTTPS 数据流，不会像 XTLS-Vision 那样在握手初期主动打散内层包长轮廓。在高度敏感的直连链路上，长期高强度使用纯 Trojan 节点暴露 TLS-in-TLS 统计特征的概率要高于 VLESS + REALITY + Vision。',
        ],
        subsections: [
          {
            id: 'trojan-sni-and-cert-pitfalls',
            title: '排障与安全细节：skip-cert-verify 隐患与 SNI/ALPN 握手要点',
            body: [
              '在使用机场提供的 Trojan 订阅时，用户偶尔会在 YAML 配置文件里看到 `skip-cert-verify: true`（跳过证书校验）这个字段。为什么机场要这么写？因为部分中转机场为了节省为几十个动态国内入口 IP 频繁签发正规域名证书的运维成本，可能会在入口端直接使用自签名证书，或者把多个不同域名的入口指向同一张泛域名证书。',
              '从纯安全工程角度看，如果在不可信的公网直连环境下强制开启 `skip-cert-verify: true`，就相当于主动放弃了 TLS 的身份防伪屏障，使连接暴露于中间人劫持风险之下。因此，对于自建 Trojan 节点，务必配置合法的权威 CA 证书（如 Let’s Encrypt 或 ZeroSSL）并在客户端严格关闭跳过校验；对于机场提供的 Trojan 节点，则应尽量选择正规部署了有效域名的服务商，并确认客户端的 `alpn` 字段设置合理（如 `h2,http/1.1`），以免在握手阶段因 ALPN 协商不匹配而被老旧网关拦截。只要把证书校验、伪装站点与 ALPN 三个细节落实到位，Trojan 依然是一套极难出错的长期稳健方案。',
            ],
          },
          {
            id: 'trojan-udp-handling',
            title: 'Trojan 的 UDP 封装特性与游戏/语音场景表现',
            body: [
              '由于 Trojan 运行在 TCP 443 的 TLS 隧道内部，所有发往代理节点的 UDP 数据报（例如 DNS 查询、Telegram 语音、FPS 外服游戏心跳包）都会在客户端被封装成带有目标地址和长度前缀的帧，经由这条 TCP 隧道转发至服务端后再还原为真实 UDP 包发出。这种“UDP-over-TCP over TLS”的机制在低丢包的 IEPL 专线与优质中转线路上表现非常稳定，完全不受运营商 UDP QoS 限速干扰；但在丢包率偏高的普通直连线路上，一旦外层 TCP 发生丢包重传，内层 UDP 游戏包也会被迫排队等待，延迟抖动会明显高于原生基于 UDP/QUIC 的 Hysteria2 或 Shadowsocks-2022。因此，如果你重度依赖跨境实时语音或竞技游戏联机，建议优先挑选采用国内多线 BGP 入口加物理专线的 Trojan 节点，而尽量避开高延迟普通公网直连的 Trojan 链路。',
            ],
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'Trojan 与主流协议在机场及自建场景中的综合定位对比',
      headers: ['评估维度', 'Trojan', 'Shadowsocks AEAD / 2022', 'VLESS + REALITY', 'Hysteria2'],
      rows: [
        ['客户端历史兼容性', '极高（几乎全平台零门槛）', '高（SS-2022 需现代内核）', '中高（需 Xray/sing-box/Mihomo）', '中（需现代内核支持 QUIC）'],
        ['协议层加密开销', '无（仅外层标准 TLS）', '单层高效 AEAD 加密', '无（Vision 可实现加密直通）', 'QUIC TLS 1.3（UDP 用户态）'],
        ['专线/中转机场适配', '极佳（入口加密稳健通用）', '极佳（吞吐最高、延迟最低）', '良好（专线内略显冗余）', '适合直连或弱网补充'],
        ['公网直连抗探测', '强（依赖域名信誉与伪装站）', '弱（全加密无伪装）', '极强（无自签证书借壳伪装）', '强（HTTP/3 伪装 + 认证）'],
        ['跨洋高丢包抗性', '一般（受限于标准 TCP）', '一般（受限于标准 TCP）', '一般（受限于标准 TCP）', '极强（Brutal 拥塞控制）'],
      ],
    },
    prosCons: {
      pros: [
        '协议规范极其简洁，无双重加密开销，全平台客户端（包括老旧路由器与多年前版本 App）兼容性近乎 100%。',
        '依托标准 443 端口 TLS 1.3 与真实网站回落机制，天然能够穿透绝大多数只放行 HTTPS 的企业防火墙与校园网网关。',
        '天然契合机场多用户哈希鉴权架构，在中转/专线机场入口段运维成熟度极高。',
      ],
      cons: [
        '自建部署必须购买独立域名、维护 SSL 证书续签与本地 Web 伪装服务，前期搭建门槛高于 REALITY。',
        '原版协议缺少类似 XTLS-Vision 的内层包长随机填充机制，公网直连存在一定的 TLS-in-TLS 统计识别风险。',
        '受制于标准 TCP 传输栈，在晚高峰严重丢包的普通直连线路上容易触发拥塞降速。',
      ],
    },
    scenarios: [
      {
        title: '主流中转机场与多终端全兼容日常主力',
        desc: '当你同时在 Windows、macOS、iOS、Android 甚至老旧电视盒子与软路由上使用同一份订阅时，Trojan 是兼容性最省心的万金油协议。',
      },
      {
        title: '受限企业内网与校园网 443 端口穿透',
        desc: '许多公司办公网或酒店 Wi-Fi 会封锁非标准端口与 UDP 协议，只放行 443 端口的标准 TLS 流量，此时 Trojan（尤其是配合 WS/gRPC）连通率极高。',
      },
      {
        title: '已有独立域名与建站资源的稳健自建节点',
        desc: '如果本身已有一台部署了正常网站与 HTTPS 证书的海外服务器，顺手挂载 Trojan 回落即可实现极低成本的合规隐蔽代理。',
      },
    ],
    relatedFaqIds: ['faq-75', 'faq-63', 'faq-44'],
    relatedArticleUrls: [
      { label: 'REALITY 协议：如何告别自签证书与域名维护', href: '/knowledge/protocol/what-is-reality-protocol/' },
      { label: 'Shadowsocks 协议详解与专线适配', href: '/knowledge/protocol/shadowsocks-protocol-guide/' },
      { label: 'VLESS 协议与 XTLS-Vision 解析', href: '/knowledge/protocol/what-is-vless-protocol/' },
      { label: '如何根据线路选择机场代理协议', href: '/knowledge/protocol/airport-protocol-selection/' },
    ],
    sources: [
      'Trojan-GFW 官方协议规范文档（Protocol Specification）',
      'Trojan-Go 扩展规范与 WebSocket/Mux 传输文档',
      'Mihomo（Clash.Meta）与 Xray-core Trojan 实现源码文档',
    ],
  },
  {
    slug: 'hysteria2-protocol-guide',
    categorySlug: 'protocol',
    url: '/knowledge/protocol/hysteria2-protocol-guide/',
    code: 'KB-P07',
    categoryName: '代理协议百科',
    title: 'Hysteria2协议介绍：QUIC 传输、Brutal 拥塞控制与弱网优化',
    seoTitle: 'Hysteria2协议是什么？QUIC传输、Brutal拥塞控制、端口跳跃与弱网提速详解 | 机场SSR',
    metaDescription:
      '深度解析 Hysteria 2（Hy2）代理协议的核心机制：为什么基于 UDP/QUIC 能在晚高峰高丢包线路跑满带宽、Brutal 激进发包算法原理、HTTP/3 伪装、端口跳跃抗 QoS 策略与合理使用边界。',
    subtitle: '专为跨洋弱网与晚高峰高丢包线路而生的 QUIC 加速引擎，拆解 Brutal 发包与端口跳跃机制',
    primaryKeyword: 'Hysteria2协议',
    secondaryKeywords: ['Hysteria 2', 'Hy2协议', 'Brutal拥塞控制', 'QUIC代理', 'UDP端口跳跃'],
    searchIntent: '技术原理解析与弱网优化指南',
    updatedAt: '2026-04-12',
    readTime: '12 分钟',
    author: '机场SSR 网络工程组',
    featured: true,
    popular: true,
    layoutKind: 'protocol',
    entities: [
      { label: '协议名称', value: 'Hysteria 2（简称 Hy2）' },
      { label: '底层传输', value: '修改版 QUIC（基于 UDP + 内置 TLS 1.3 + HTTP/3 伪装）' },
      { label: '核心算法', value: 'Brutal 拥塞控制（基于预设带宽与实时丢包率动态补偿发包）' },
      { label: '抗 QoS 利器', value: 'Port Hopping（UDP 多端口定时跳跃）+ Salamander 流量混淆' },
      { label: '核心优势', value: '在 5%~20% 高丢包跨洋廉价线路下依然可实现高速视频与下载' },
      { label: '主要制约', value: '依赖 UDP 连通性，部分地区运营商晚高峰存在激进 UDP QoS 限速' },
    ],
    sections: [
      {
        id: 'why-tcp-collapses-on-lossy-links',
        title: 'TCP 的宿命：为什么普通直连线路一到晚高峰就只剩几百 KB/s？',
        body: [
          '租过廉价海外直连 VPS 或用过平价直连机场的用户，几乎都体会过这种令人抓狂的反差：凌晨三点测速能轻松跑出 300Mbps，可一到晚上八点黄金时段，哪怕服务器 CPU 和出口带宽明明还有大量富余，网页图片却像回到了拨号时代，YouTube 4K 死活转圈。',
          '罪魁祸首并不是物理带宽彻底归零，而是传统 TCP 协议在“高延迟（RTT > 150ms）+ 跨洋随机丢包（丢包率 5%~15%）”环境下的结构性退缩。无论是传统的 Cubic 还是相对激进的 BBR 算法，TCP 的核心设计哲学都是“礼让网络”——一旦检测到连续丢包或队列延迟上升，就会大幅削减发送窗口（Congestion Window），并且因为 TCP 严格的按序交付机制（队头阻塞，Head-of-Line Blocking），只要一个数据包在跨洋海底光缆中丢失，后续已经抵达的所有字节流都必须干等它重传到位才能提交给浏览器。',
          'Hysteria 2（简称 Hy2）彻底跳出了传统 TCP 的束缚。它构建在基于 UDP 的现代 QUIC 协议栈之上，从握手阶段就原生消除了跨流队头阻塞，并用一套反传统的 Brutal 拥塞控制引擎，专门为那些“延迟高、丢包重但总带宽充裕”的垃圾直连线路强行劈出一条高速通道。',
        ],
      },
      {
        id: 'brutal-and-quic-engine',
        title: '拆解核心黑科技：QUIC 多路复用、Brutal 发包与 HTTP/3 伪装',
        body: [
          '相较于初代 Hysteria 1，2023 年全面重构发布的 Hysteria 2 在协议架构上完成了彻底的现代化改造：丢弃了自研控制帧，全面拥抱标准 HTTP/3 语义与 RFC 9000 QUIC 规范，同时将抗探测与弱网提速打磨到了全新高度。',
        ],
        subsections: [
          {
            id: 'brutal-congestion-control',
            title: '1. Brutal 拥塞控制：用数学公式硬扛丢包',
            body: [
              '传统拥塞控制把丢包视为“路堵死了，赶紧踩刹车”；而 Hysteria 2 的 Brutal 算法则由客户端和服务端在握手阶段互相声明各自愿意分配的上下行目标带宽（例如 `up_mbps: 50`、`down_mbps: 200`）。在传输过程中，Brutal 会持续统计最近一小段滑动窗口内的真实 ACK 确认率。',
              '假如用户声明的下行目标速度是 100Mbps，当前线路丢包率为 20%（即每发 5 个包丢 1 个），Brutal 不会降速，而是按照 `实际发送速率 = 目标速率 / (1 - 丢包率)` 的补偿逻辑，主动以约 125Mbps 的节奏平稳发包（同时内置了丢包率安全上限与动态退避机制，防止在链路彻底拥堵崩溃时雪上加霜）。结果就是，在别人 TCP 节点卡成幻灯片的跨洋 10% 丢包线路上，Hysteria 2 依然能稳稳拉满你的本地宽带。',
            ],
          },
          {
            id: 'http3-masquerade',
            title: '2. 协议级 HTTP/3 伪装与合法 Web 回落',
            body: [
              'Hysteria 2 把整条代理连接伪装成一个完全符合标准的 HTTP/3 网站服务。客户端建立 QUIC（TLS 1.3）连接后，向服务端发送一个携带 `Hysteria-Auth` 认证头和带宽参数的特定 HTTP/3 POST 请求（路径固定为 `/auth`）。鉴权成功后，服务端返回 `233` 状态码，随后所有的 TCP 代理请求作为独立的 QUIC Stream 并行传输，UDP 代理请求则通过 QUIC Datagram（RFC 9221）实现无阻塞零重传转发。',
              '如果遇到未知探针或浏览器以 HTTP/3 访问该端口且未携带合法密码，Hysteria 2 会像 Trojan 一样将其无缝回落至伪装配置（反向代理指定网站、返回本地静态页面或标准 404 响应），彻底消除协议特征。',
            ],
          },
          {
            id: 'port-hopping-and-salamander',
            title: '3. 端口跳跃（Port Hopping）与 Salamander 混淆对抗 UDP QoS',
            body: [
              '运营商对单端口长期大流量的 UDP 连接极其敏感，许多地区宽带会在检测到某条 UDP 流持续跑满 10 秒后，直接触发严厉的 UDP QoS 限速甚至临时丢弃该五元组。Hysteria 2 为此在生态中广泛配套了“端口跳跃”机制：服务端通过防火墙 DNAT 规则将一段连续的 UDP 端口（例如 `20000-50000`）映射到监听端口，客户端每隔几十秒自动无缝切换一个新的目标 UDP 端口继续通信。借助 QUIC 原生的连接迁移（Connection Migration）特性，端口切换时网页与视频连接完全不中断，却能有效绕过针对单一 UDP 端口的流控惩罚。',
              '此外，如果某些极端网络直接阻断所有标准 QUIC 握手特征，Hysteria 2 还提供可选的 `Salamander` 混淆插件，对 QUIC 外层 UDP 载荷执行基于 BLAKE2b 的轻量随机异或加密，使其脱离 QUIC 指纹特征（但开启后将不再表现为标准 HTTP/3）。',
            ],
          },
        ],
        codeBlock: {
          lang: 'text',
          title: 'Hysteria 2 客户端握手与多路传输逻辑',
          code: `客户端 (配置 up/down 带宽) ──[UDP / QUIC TLS 1.3 (支持端口跳跃)]──► 服务端
   │
   ├─► 发送 HTTP/3 POST /auth
   │      ├─ Hysteria-Auth: <共享密码>
   │      ├─ Hysteria-CC-RX: <客户端期望下行带宽>
   │      └─ Hysteria-Padding: <随机长度填充>
   │
   ├─► 鉴权失败 ─► 表现为普通 HTTP/3 网站 (返回伪装站点或 404)
   │
   └─► 鉴权成功 (HTTP 233 Auth OK)
          ├─ TCP 业务流 ─► 映射为独立 QUIC Streams (无队头阻塞)
          ├─ UDP 业务流 ─► 映射为 QUIC Datagrams (原生游戏/语音低延迟)
          └─ 拥塞控制  ─► 激活 Brutal 算法，按实时丢包率动态补偿发包`,
        },
      },
      {
        id: 'bandwidth-config-and-qos',
        title: '实战调优与误区：为什么 Hy2 带宽参数绝对不能乱填 1000Mbps？',
        body: [
          '不少新手拿到支持 Hysteria 2 的机场订阅或自己部署完服务端后，顺手把客户端里的 `up` 和 `down` 带宽全部改成 `1000 Mbps`，以为填得越大速度越快。结果恰恰相反：网页反而更卡，甚至几分钟后整个节点彻底断流。',
          '这背后的物理原因非常直接。Brutal 拥塞控制完全信任你声明的带宽值。如果你的家庭宽带实际只有 200Mbps 下行 / 30Mbps 上行，或者你的 VPS 出口真实可用带宽只有 100Mbps，你却强行填了 1000Mbps，Brutal 就会盲目向远远超过物理容量的瓶颈管道灌入海量数据包。这些超额数据包在路由器队列里被大量丢弃后，Brutal 又会误判为“线路自然丢包”，进而进一步加大发包倍率，瞬间制造出严重的缓冲区膨胀（Bufferbloat）与灾难性自拥塞，同时极易触发机房抗 DDoS 清洗或运营商 UDP 限速。',
          '正确的调优原则是：将客户端的 `up` 和 `down` 严格设置为你本地宽带实际测速值的 **70%~85%**（且不超过对端服务器单用户上限）；若处于机场多用户共享环境，优先遵循机场订阅下发的推荐带宽或留空让协议自动退回标准 BBR 拥塞控制。',
        ],
        callout: {
          type: 'warning',
          title: '注意宽带运营商的 UDP QoS 与企业网限制',
          text: 'Hysteria 2 依赖 UDP 协议传输。在国内部分省份的晚高峰跨省/跨境链路中，或部分严格管控的公司办公网、校园网中，UDP 流量可能会被直接阻断或限速至 1~5Mbps。因此，无论 Hysteria 2 在你家宽带上跑得多快，主力方案中都应同时保留一条基于 TCP 的 VLESS-REALITY 或 Trojan 节点作为双保险。',
        },
      },
      {
        id: 'hy2-vs-tuic',
        title: '同门对比：Hysteria 2 与 TUIC v5 该怎么选？',
        body: [
          '在基于 QUIC 的代理协议家族中，另一个经常被提及的名字是 TUIC v5。两者同源共祖于 UDP/QUIC，但在拥塞控制哲学上走了两条截然不同的路。',
          'Hysteria 2 主打“极端弱网下的极限带宽榨取”，凭借 Brutal 发包机制，在 10% 甚至 15% 丢包的廉价直连线路上表现堪称奇迹；代价是在多用户共享的小口子线路上略显“霸道”，且高丢包补偿会带来额外的流量倍率消耗（发出的冗余重传包同样计入服务器流量）。',
          'TUIC v5 则更像 QUIC 世界的“绅士”：它默认采用温和且高效的 BBR 拥塞控制，并极其注重 0-RTT 握手与低延迟网页秒开体验。在丢包率低于 3% 的优质直连或专线线路上，TUIC v5 的网页响应与流媒体起播非常丝滑，且不会产生额外的激进重传流量浪费。',
        ],
        subsections: [
          {
            id: 'hy2-deployment-and-client-tips',
            title: '终端排查清单：Hysteria 2 连上却没速度或频繁断流怎么查？',
            body: [
              '当你的 Hysteria 2 节点能通过连通性测试，但在实际看视频或下载时速度骤降甚至断流，通常可以按以下三步快速锁定根因：第一，排查端口跳跃是否生效——如果服务端开启了多端口范围映射（如 `ports: 20000-50000`），但客户端订阅没有正确下发 `ports` 与 `hop-interval`（例如 30 秒），单端口跑满几秒后极易被宽带运营商精准 UDP 限速；第二，检查带宽参数是否虚标——试着把客户端的 `up` 与 `down` 调低至本地物理带宽的一半，甚至临时置空以退回标准 BBR 模式，若断流立刻消失，说明此前触发了 Brutal 自拥塞；第三，切换手机 5G 热点做对照测试——若 5G 下满速而家庭宽带或公司 Wi-Fi 下纹丝不动，即可确认为本地宽带网关或企业防火墙对 UDP 实施了硬性 QoS 拦截，此时直接切回 TCP 系的 VLESS-REALITY 或 Trojan 即可。此外，在移动设备上长期挂载 Hysteria 2 后台常驻时，可适当调长心跳保活间隔以降低用户态 UDP 唤醒带来的额外电量消耗，并在路由器端合理增大 UDP 连接跟踪超时时间以避免长连接意外掉线。',
            ],
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'Hysteria 2 与 TUIC v5、VLESS-REALITY 实战特性对比',
      headers: ['对比维度', 'Hysteria 2（Hy2）', 'TUIC v5', 'VLESS + REALITY'],
      rows: [
        ['底层传输协议', 'UDP / QUIC（HTTP/3 伪装）', 'UDP / QUIC（原生 QUIC）', 'TCP / TLS 1.3'],
        ['拥塞控制机制', 'Brutal（丢包率动态补偿）', '标准 BBR / Cubic', '操作系统 TCP BBR / Cubic'],
        ['高丢包弱网提速', '极强（10%~20% 丢包仍可高速）', '中强（优于 TCP，弱于 Brutal）', '弱（高丢包下 TCP 明显降速）'],
        ['额外流量消耗', '高丢包时会产生明显冗余重传流量', '极低（按标准拥塞窗口发送）', '极低'],
        ['企业网/UDP QoS 适应', '易受 UDP 阻断或限速影响', '易受 UDP 阻断或限速影响', '极佳（TCP 443 通用放行）'],
        ['抗主动探测伪装', '强（标准 HTTP/3 + 合法回落）', '中（纯 QUIC 无完整 HTTP/3 回落）', '极强（借壳真实大厂网站）'],
      ],
    },
    prosCons: {
      pros: [
        '在跨洋晚高峰高延迟、高丢包的廉价直连线路上拥有颠覆性的提速能力，能把“废线”救活。',
        '基于 QUIC 原生支持多路无队头阻塞与 UDP Datagram，4K 视频拖动缓冲和外服游戏响应极其干脆。',
        '具备标准 HTTP/3 伪装、真实回落机制以及端口跳跃能力，现代客户端（Mihomo / sing-box / Shadowrocket）已广泛原生支持。',
      ],
      cons: [
        '高度依赖 UDP 通道质量，遇到运营商严厉 UDP QoS 或封禁 UDP 的企业/校园网时会直接降速甚至失联。',
        'Brutal 的丢包补偿发包机制在恶劣线路下会消耗更多实际传输流量，且错误调大带宽参数极易引发自拥塞。',
        '用户态 QUIC 协议栈的 CPU 占用高于内核态 TCP 零拷贝，在低算力软路由上跑千兆带宽时负载偏高。',
      ],
    },
    scenarios: [
      {
        title: '晚高峰严重丢包的廉价直连 VPS / 性价比直连机场',
        desc: '当你手头的直连线路延迟在 180ms 以上且晚间丢包频发时，Hysteria 2 是目前最立竿见影的“起死回生”提速方案。',
      },
      {
        title: '跨国 4K/8K 流媒体播放与大文件高速下载',
        desc: '在家庭宽带 UDP 通畅的前提下，Hy2 能迅速跑满单线程下行带宽，彻底消除视频高码率卡顿。',
      },
      {
        title: '移动端弱网漫游与蜂窝网络切换',
        desc: '依托 QUIC 的连接迁移能力，手机在 Wi-Fi 与 5G 蜂窝网络间切换或处于信号边缘地带时，恢复速度明显快于传统 TCP 协议。',
      },
    ],
    relatedFaqIds: ['faq-73', 'faq-74', 'faq-63'],
    relatedArticleUrls: [
      { label: 'Hysteria2 协议专题与部署调优', href: '/protocols/hysteria2/' },
      { label: 'REALITY 协议：与 Hy2 互补的 TCP 主力', href: '/knowledge/protocol/what-is-reality-protocol/' },
      { label: 'sing-box 安装与 Hysteria2 配置指南', href: '/knowledge/clients/sing-box-install-config/' },
      { label: '机场代理协议选型实战指南', href: '/knowledge/protocol/airport-protocol-selection/' },
    ],
    sources: [
      'Aperture Internet Laboratory: Hysteria 2 Official Protocol Specification',
      'RFC 9000 (QUIC Transport) & RFC 9114 (HTTP/3)',
      'Mihomo 与 sing-box 官方 Hysteria2 出站与端口跳跃配置文档',
    ],
  },
  {
    slug: 'vmess-protocol-guide',
    categorySlug: 'protocol',
    url: '/knowledge/protocol/vmess-protocol-guide/',
    code: 'KB-P08',
    categoryName: '代理协议百科',
    title: 'VMess协议介绍：时钟校验、AEAD 升级与现网兼容定位',
    seoTitle: 'VMess协议是什么？时钟校验、AlterID与AEAD认证升级及现网定位详解 | 机场SSR',
    metaDescription:
      '全面解析 V2Ray 原创主力协议 VMess 的加密鉴权原理、为什么严格要求 90 秒内系统时间同步、AlterID 到强制 AEAD 的安全升级过程，以及在 2026 年现网中的真实兼容价值。',
    subtitle: '曾统治中转机场与 CDN 代理时代的经典协议，读懂它的时钟机制、AEAD 进化与当今定位',
    primaryKeyword: 'VMess协议',
    secondaryKeywords: ['VMess是什么', 'VMess时间同步', 'AlterID与AEAD', 'VMess WS TLS', 'VMess与VLESS区别'],
    searchIntent: '概念科普与故障排错理解',
    updatedAt: '2026-04-12',
    readTime: '10 分钟',
    author: '机场SSR 网络工程组',
    layoutKind: 'protocol',
    entities: [
      { label: '协议名称', value: 'VMess（Project V 原创无状态加密传输协议）' },
      { label: '身份标识', value: '16 字节 UUID（服务端与客户端共享）' },
      { label: '核心特征', value: '协议内置完整认证加密 + 严格依赖 UTC 时间戳（±90 秒）' },
      { label: '关键演进', value: '早期 AlterID MD5 认证（已淘汰）→ 强制 VMess AEAD（AlterID = 0）' },
      { label: '经典搭档', value: 'VMess + WebSocket + TLS（CDN 套壳）或 VMess + TCP（专线中转）' },
      { label: '现网角色', value: '存量机场与全平台老旧客户端的高兼容性稳健协议' },
    ],
    sections: [
      {
        id: 'vmess-historical-role',
        title: '从一统江湖到退居二线：VMess 在代理史上的真实坐标',
        body: [
          '如果你在 2018 至 2022 年之间接触过机场或自建节点，VMess 几乎是你绕不开的第一个协议名词。作为 Project V（V2Ray）诞生的原生协议，VMess 最初就是为了弥补早期 Shadowsocks 流加密缺乏防重放和完整性校验而设计的。',
          '与后来“协议本身不做加密”的 VLESS 和 Trojan 不同，VMess 是一款“自带全套装甲”的独立加密协议。哪怕不套任何外层 TLS，VMess 自身也完成了身份认证、防重放校验、动态密钥派生和载荷认证加密。正是这种“开箱即完整加密”的特性，让它在过去数年间成为了中转机场、软路由固件以及几乎所有主流图形客户端的默认标配。',
          '即便到了 2026 年，虽然新部署的公网直连节点大多转向了 VLESS-REALITY 和 Hysteria2，但打开很多老牌中转机场的节点列表，你依然能看到大量稳健运行的 VMess 节点。理解它的内部逻辑，既能帮你在面对存量节点时游刃有余，更能让你秒懂“为什么换了台电脑时钟慢两分钟，整个 VMess 节点就全红超时”这个经典疑难杂症。',
        ],
      },
      {
        id: 'timestamp-and-aead-upgrade',
        title: '核心机制剖析：为什么 VMess 死磕系统时间，AlterID 又去哪了？',
        body: [
          'VMess 的通信结构分为“认证信息”“指令部分”和“数据部分”三段。其中最具辨识度、也最容易引发新手连接报错的设计，就是它基于实时 UTC 时间戳的动态认证机制，以及从 AlterID 到纯 AEAD 的强制安全升级。',
        ],
        subsections: [
          {
            id: 'utc-clock-check',
            title: '1. 强时钟校验（±90 秒窗口）的防重放逻辑',
            body: [
              '当客户端发起一次 VMess 连接时，它会读取本机当前的 UTC Unix 时间戳（精确到秒），将其与用户的 UUID 一起参与密码学运算，生成本次连接独一无二的 16 字节认证标签。服务端收到请求后，会在当前服务器时间的“前 90 秒至后 90 秒”这 180 秒窗口内逐一比对验证。',
              '这套机制的好处是无需在网络上传输明文 UUID，也无需服务端长期缓存海量历史盐值即可抵御跨时间窗口的重放探测；但副作用极其明显——一旦用户电脑主板电池没电、虚拟机休眠恢复后时间漂移、或者手机关闭了“自动设置日期与时间”，只要本地时钟与标准 UTC 时间偏差超过 90 秒，服务端就会直接静默丢弃所有请求，客户端日志里只会出现冰冷的 `EOF` 或 `timeout`。',
            ],
          },
          {
            id: 'alterid-to-aead',
            title: '2. 历史包袱的终结：为什么现代 VMess 必须设置 AlterID = 0？',
            body: [
              '早期版本的 VMess 指令报头采用的是基于 MD5 派生密钥的 AES-128-CFB 加密（无完整性认证）。为了降低被统计分析的风险，早期文档建议配置一个大于 0 的 `alterId`（如 64），让客户端和服务端根据主 UUID 派生出几十个额外的备用 ID 轮换使用。',
              '然而在 2020 年，安全研究者成功演示了对旧版 VMess 指令头的长度预测与主动探测攻击。v2ray-core 与 Xray-core 团队随后迅速推出了 **VMess AEAD** 规范：彻底废除了脆弱的 MD5/CFB 指令头，改用 KDF + AES-128-GCM 对认证头、指令长度与指令载荷进行全链路认证加密，并将 `alterId: 0` 正式确立为启用 VMess AEAD 的唯一标准信号。如今在所有现代机场和客户端中，只要看到 `alterId > 0` 的旧配置，都应视为不安全且已被新内核默认拒绝的过时参数。',
            ],
          },
          {
            id: 'data-encryption-modes',
            title: '3. 数据段加密选项：auto、aes-128-gcm、chacha20 与 zero',
            body: [
              '在指令头校验通过后，VMess 的真实业务数据载荷支持灵活指定加密方式：默认推荐 `auto`（在 x86/ARM64 等支持硬件 AES 的设备上自动选用 `aes-128-gcm`，无硬件加速则回退至 `chacha20-poly1305`）。特别值得一提的是 `zero` 模式——它表示只加密指令头而不加密后续业务数据载荷，专门用于在“外层已经套了标准 TLS（如 VMess + WS + TLS）”的架构下减轻双重加密的 CPU 压力。',
            ],
          },
        ],
        codeBlock: {
          lang: 'text',
          title: 'VMess AEAD（AlterID = 0）请求报文结构示意',
          code: `[16B AuthID: AES-ECB(KDF(UUID), UTC时间戳(8B) + 随机数(4B) + CRC32(4B))]
[18B 加密报头长度: AEAD_AES_128_GCM(指令长度 2B + 16B Tag)]
[8B Nonce: 随机连接现时值]
[加密指令段: AEAD_AES_128_GCM(Ver + 数据IV + 数据Key + 指令选项 + 目标地址 + 填充 + 16B Tag)]
[加密数据分块流: 按 aes-128-gcm / chacha20-poly1305 / zero 逐块认证转发]`,
        },
      },
      {
        id: 'vmess-today-positioning',
        title: '2026 年的真实定位：为什么专线机场依然保留 VMess，而自建不再推荐？',
        body: [
          '客观评估一个协议的价值，不能只看它是不是最新发布的，而要看它所处的真实网络架构。',
          '在 **IEPL/IPLC 专线或国内 BGP 中转机场** 场景下，VMess（通常是 `VMess AEAD + TCP` 或 `VMess + WS`）依然拥有极高的工程实用价值。一方面，流量走专线出境不需要依赖复杂的 TLS 伪装，VMess 自带的 AEAD 加密就能安全护送客户端到国内入口机的这一段公网路程；另一方面，VMess 在客户端生态里已经深耕了近十年，从老旧的 Clash for Windows、OpenClash 旧固件到各类电视盒子和手机客户端，几乎不存在“内核不支持”的售后摩擦。',
          '但在 **公网直连自建 VPS** 场景下，VMess 的短板就非常突出了。如果不套 TLS，裸奔 VMess 与裸奔 Shadowsocks 一样属于纯随机高熵全加密流量，极易在严苛公网出口遭到阻断；如果套上 `WebSocket + TLS`，又会产生内层 VMess 加密与外层 TLS 加密的双重 CPU 损耗，且不支持类似 VLESS 的 XTLS-Vision 抗 TLS-in-TLS 填充与零拷贝直通。因此，新建公网直连节点时，VLESS-REALITY、Trojan 或 Hysteria2 在性能与隐蔽性上均全面领先。',
        ],
        callout: {
          type: 'tip',
          title: '排错速查：VMess 节点突然全部超时怎么办？',
          text: '如果同一份订阅里其他协议正常，唯独 VMess 节点全部无法握手，或者换了一台新设备后 VMess 节点完全连不上，请第一时间检查本机系统时间与时区（尤其是双系统切换 Windows/Linux 后、或虚拟机挂起恢复后）。开启操作系统自动 NTP 对时并将误差校准至 10 秒以内，90% 的莫名断连会瞬间恢复。',
        },
      },
      {
        id: 'vmess-best-practices',
        title: '使用存量 VMess 节点时的三项安全与性能优化检查',
        body: [
          '如果你当前订阅的机场主力节点仍是 VMess，或者需要兼容一台无法升级新内核的老设备，建议顺手核对以下三个关键参数，避免踩入过时配置的坑。',
        ],
        steps: [
          {
            num: '01',
            title: '确认 AlterID 已归零（强制 AEAD）',
            detail: '在客户端节点编辑界面查看 `alterId`（额外 ID）字段，确保其为 `0`。若机场仍下发 `alterId: 64` 等旧参数，说明后端版本极其陈旧，存在已知主动探测风险。',
          },
          {
            num: '02',
            title: '检查加密方式与外层 TLS 是否重复叠加',
            detail: '如果是专线直连的无 TLS 节点，加密方式务必保持 `auto`、`aes-128-gcm` 或 `chacha20-poly1305`；如果外层已经套用了完整的 TLS 1.3，部分支持 `zero` 的服务可显著降低老旧路由器的加解密 CPU 负载。',
          },
          {
            num: '03',
            title: '开启系统自动 NTP 网络对时',
            detail: '在 Windows、macOS、Linux 或 OpenWrt 路由器上确保 NTP 时间同步服务正常运行，杜绝因时间漂移超过 ±90 秒触发的服务端静默拒绝。',
          },
        ],
        subsections: [
          {
            id: 'vmess-ws-tls-legacy-pattern',
            title: '经典组合回顾：为什么“VMess + WebSocket + TLS”曾风靡多年？',
            body: [
              '在 REALITY 诞生之前的很长一段时间里，“VMess + WebSocket + TLS + Nginx/CDN”几乎是中文技术社区教程覆盖率最高的代理架构。这套方案的核心魅力在于把原本属于自定义加密流的 VMess 装进了标准 HTTP WebSocket 升级请求（`Upgrade: websocket`）里，再由 Nginx 在 443 端口终结标准 TLS 1.3 并按指定 URL 路径（例如 `/ray`）将合法流量反代给本地 V2Ray 进程。',
              '由于主流商业 CDN（如 Cloudflare）原生支持转发 WebSocket 长连接，这套组合赋予了普通自建用户极强的“免死金牌”——即便源站 VPS 的真实公网 IP 不幸被阻断，只要在 DNS 面板点亮 CDN 代理云朵，流量就能借道全球边缘节点继续穿行。今天，虽然新建同款架构已普遍用更轻量的 VLESS 替换了 VMess，但了解这套经典模式依然有助于你快速读懂机场订阅中残留的 `network: ws` 与 `ws-opts` 配置项。',
              '同样值得提醒的是客户端对 `vmess://` 分享链接的解析差异。历史遗留的 V2RayN 标准链接格式是把整段 JSON 对象做 Base64 编码，不同老旧客户端对其中 `aid`（AlterID）、`scy`（安全加密方式）与 `tls` 字段的默认值处理并不完全一致。如果你在把存量 VMess 节点导入新客户端后遇到握手失败，除了优先校准系统 UTC 时间之外，还应逐项核对 `alterId` 是否为 `0`、`network` 与 `path` 路径斜杠是否完全匹配，以及开启 TLS 时是否正确填写了与证书一致的 SNI 域名。若所在网络环境同时存在老旧嵌入式设备与新款电脑，建议在客户端策略组里把 VMess 仅保留为老设备兼容入口，而让主力桌面与手机终端优先使用更高效的现代协议。',
            ],
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'VMess（AEAD）与 VLESS、Shadowsocks-2022 关键指标对比',
      headers: ['对比维度', 'VMess（AEAD / AlterID=0）', 'VLESS（+ Vision）', 'Shadowsocks-2022'],
      rows: [
        ['内置传输加密', '有（AES-GCM / ChaCha20）', '无（强绑定外层 TLS/REALITY）', '有（强制 AEAD + BLAKE3）'],
        ['系统时钟误差容忍', '严格 ±90 秒（超时直接断连）', '无协议层时钟限制', '严格 ±30 秒（超时直接断连）'],
        ['协议报头与开销', '较复杂（多层 AEAD 分段）', '极简（支持零拷贝直通）', '极简（应用层 0-RTT）'],
        ['老旧客户端兼容性', '极高（近十年全平台通吃）', '中高（需现代内核版本）', '中（需支持 SIP022 的新内核）'],
        ['公网直连隐蔽性', '需套 WS/gRPC + TLS，效率偏低', '极强（原生配合 REALITY）', '弱（纯随机全加密流）'],
        ['专线中转适用度', '良好（兼容稳健、略逊于 SS）', '良好（专线内无需复杂伪装）', '极佳（吞吐与延迟双优）'],
      ],
    },
    prosCons: {
      pros: [
        '自带完整 AEAD 认证加密与传输层解耦能力，既能直接跑在专线 TCP 上，也能通过 WS/gRPC + TLS 穿透 CDN。',
        '生态沉淀长达近十年，几乎所有新老客户端、软路由固件与商业机场面板均提供开箱即用的原生支持。',
        '升级至强制 AEAD（AlterID=0）后，彻底修复了早期 MD5/CFB 报头的主动探测安全漏洞。',
      ],
      cons: [
        '强依赖本机与服务端 ±90 秒内的 UTC 时间同步，时钟漂移会直接导致全节点静默超时。',
        '在配合外层 TLS 使用时存在双重加密开销，且缺乏类似 XTLS-Vision 的抗 TLS-in-TLS 填充与直通优化。',
        '协议报头结构相对繁琐，单核极限吞吐与内存效率逊色于 Shadowsocks-2022 与 VLESS-Vision。',
      ],
    },
    scenarios: [
      {
        title: '老牌中转 / 专线机场的存量高兼容节点',
        desc: '在不需要公网过墙伪装的专线入口段，VMess AEAD 凭借极高的客户端覆盖率依然能提供长期稳定的日常代理体验。',
      },
      {
        title: '无法升级最新内核的老旧设备与嵌入式固件',
        desc: '部分停更客户端、老旧版本 OpenClash 或低版本移动端 App 不支持 REALITY 和 SS-2022，此时 VMess 是最稳妥的兜底选择。',
      },
      {
        title: '借助 Cloudflare CDN 进行 WS + TLS 应急中转',
        desc: '当需要利用 CDN 边缘节点中转流量且客户端仅支持传统协议时，VMess + WS + TLS 依然能够稳定工作。',
      },
    ],
    relatedFaqIds: ['faq-76', 'faq-63', 'faq-75'],
    relatedArticleUrls: [
      { label: 'V2Ray 是什么？Project V 核心架构全解', href: '/knowledge/protocol/what-is-v2ray/' },
      { label: 'VLESS 协议为何能全面接棒 VMess', href: '/knowledge/protocol/what-is-vless-protocol/' },
      { label: 'Shadowsocks-2022 现代加密演进', href: '/knowledge/protocol/shadowsocks-protocol-guide/' },
      { label: '机场代理协议选型完全指南', href: '/knowledge/protocol/airport-protocol-selection/' },
    ],
    sources: [
      'Project V（v2fly）官方 VMess 协议规范与 AEAD 迁移说明',
      'Xray-core 安全通告：彻底移除旧版 VMess MD5 认证（AlterID=0）',
      'Mihomo 与 sing-box 官方 VMess 协议兼容文档',
    ],
  },
  {
    slug: 'airport-protocol-selection',
    categorySlug: 'protocol',
    url: '/knowledge/protocol/airport-protocol-selection/',
    code: 'KB-P10',
    categoryName: '代理协议百科',
    title: '如何理解机场支持的代理协议？专线与直连场景的协议适配指南',
    seoTitle: '机场代理协议怎么选？IEPL专线、BGP中转与公网直连协议适配决策指南 | 机场SSR',
    metaDescription:
      '打破“协议越新机场越好”的选购误区！深入剖析为什么高端 IEPL 专线机场反而偏爱 Shadowsocks 与 Trojan，直连机场为何主打 REALITY 与 Hysteria2，以及用户端的完整协议与客户端选型矩阵。',
    subtitle: '协议不是孤立的标签，而是物理线路架构的镜子——看懂机场节点协议列表背后的真实线路成本',
    primaryKeyword: '机场代理协议怎么选',
    secondaryKeywords: ['专线用什么协议', '直连用什么协议', '机场协议对比', 'SS与REALITY怎么选', '机场节点协议'],
    searchIntent: '选购决策与实战场景匹配',
    updatedAt: '2026-04-12',
    readTime: '12 分钟',
    author: '机场SSR 网络工程组',
    layoutKind: 'protocol',
    entities: [
      { label: '核心认知', value: '协议选型必须服从物理线路形态（专线/中转 vs 公网直连）' },
      { label: '专线机场主流', value: 'Shadowsocks AEAD / SS-2022、Trojan（追求低延迟与零冗余）' },
      { label: '直连机场主流', value: 'VLESS + REALITY、Hysteria2、TUIC v5（追求抗封锁与弱网提速）' },
      { label: '常见选购误区', value: '误以为用 SS 就是“落后”、用 REALITY 就一定比专线更快' },
      { label: '客户端匹配', value: '桌面推荐 Clash Verge Rev（Mihomo），跨端全协议推荐 sing-box' },
      { label: '高可用原则', value: '主力线路（TCP 稳健协议）+ 弱网/受限环境备用（QUIC 或 TLS 443）' },
    ],
    sections: [
      {
        id: 'protocol-mirrors-network-line',
        title: '反常识真相：为什么高端专线机场反而用“最朴素”的 Shadowsocks？',
        body: [
          '很多刚升级认知的用户在挑选机场时，容易陷入一个看似专业、实则跑偏的误区：“这家月付 40 元的高端机场竟然还在用 Shadowsocks 和 Trojan，连 REALITY 都没有，是不是技术太落后了？隔壁 9.9 元的机场全都上了 VLESS-REALITY 和 Hysteria2！”',
          '如果你真正理解了跨境代理的两段式物理链路，就会立刻明白这恰恰是完全相反的工程逻辑。协议的本质是解决当前物理线路面临的最大瓶颈，而不是堆砌流行名词。',
          '在一条典型的 **IEPL / IPLC 专线机场** 链路中，用户的本地电脑先连接到国内的合规 BGP 多线入口服务器（例如深圳、上海或广州的国内机房），数据进入入口机后，通过运营商级物理二层内网专线直接跨境送达香港、日本或新加坡的海外落地机。由于跨境段走的是独立物理专线而非拥挤的公网国际出口，这条链路既没有剧烈的晚高峰公网丢包，也不会在过境瞬间遭遇面向公网加密流量的深度包检测。',
          '在这种“高洁净、低延迟、低丢包”的专线环境下，代理协议的首要任务不再是复杂的伪装或激进重传，而是**把握手延迟压到最低、把带宽损耗降到最小、把老中青全平台客户端兼容性做到最高**。于是，应用层 0-RTT、加解密开销极低的 Shadowsocks AEAD / Shadowsocks-2022，以及全平台零门槛兼容的 Trojan，自然成了高端专线机场最理性、最务实的选择。',
        ],
        callout: {
          type: 'note',
          title: '一句话看穿机场协议与线路的对应关系',
          text: '专线与高质量中转解决的是“路况本身极好”，所以配轻量高效的 SS/Trojan 跑得最快；公网直连面对的是“路况颠簸且设卡严密”，所以必须靠 VLESS-REALITY 强伪装过关、靠 Hysteria2 强行对抗高丢包。协议越“重装甲”，往往说明底层线路越需要自力更生。',
        },
      },
      {
        id: 'three-architecture-archetypes',
        title: '拆解三类机场底层架构与各自的最佳协议匹配',
        body: [
          '当你打开一份机场订阅，看到节点名称或详情页里混杂着 SS、VMess、Trojan、VLESS、Hysteria2 等协议标签时，其实是在直接阅读这家机场的运维成本账单。市面上的机场基本可以归纳为以下三大架构原型：',
        ],
        subsections: [
          {
            id: 'archetype-iepl-iplc',
            title: '类型一：IEPL / IPLC 专线与高品质国内 BGP 中转机场',
            body: [
              '这类机场将大部分预算投入在昂贵的跨境专线带宽与多线 BGP 国内入口上。在入口端，它们最常交付 **Shadowsocks AEAD（aes-128-gcm / aes-256-gcm）**、**Shadowsocks-2022** 或 **Trojan**，少数老牌服务商也会保留 **VMess AEAD** 以照顾历史用户。',
              '用户在面对这类机场时，完全不必纠结“为什么没有 REALITY”。在专线架构上强行部署 REALITY + Vision，不仅因为多了一次 TLS 1.3 完整握手导致首包响应变慢，还会无端拔高入口服务器的 CPU 负载与客户端适配门槛，属于典型的过度设计。如果这类机场同时提供 SS 和 Trojan，追求极限响应与软路由低负载选 SS/SS-2022；身处屏蔽非 443 端口的公司办公网则选 Trojan。',
            ],
          },
          {
            id: 'archetype-direct-vps',
            title: '类型二：公网直连机场与高性价比大流量机场',
            body: [
              '直连机场不租用昂贵的国内入口机和跨境专线，而是让用户的设备直接跨越公网国际出口连接海外机房（包括普通直连、CMI、日本软银或 CN2 GIA 线路）。由于数据必须正面穿越公网审查边界与晚高峰运营商骨干拥塞，协议层的抗探测与抗丢包能力就成了生死线。',
              '因此，优秀的直连机场一定会把 **VLESS + REALITY** 作为核心 TCP 协议（对抗主动探测、降低封 IP 频率），并同步提供 **Hysteria 2** 或 **TUIC v5** 作为 UDP 加速通道（在晚高峰 10% 丢包的廉价跨洋线路上抢回 4K 视频与下载带宽）。如果一家公网直连机场至今还在让你裸连纯 Shadowsocks 或无 TLS 的 VMess，那么它的节点在敏感时期大概率会频繁大面积失联。',
            ],
          },
          {
            id: 'archetype-hybrid-airport',
            title: '类型三：混合架构机场（专线主力 + 直连大流量补充）',
            body: [
              '近两年越来越多成熟机场采取了分层混排策略：面向办公、AI 工具（ChatGPT/Claude）与游戏加速的高倍率/主力节点走 IEPL 专线，配发 SS-2022 或 Trojan；而面向海量视频刷剧、网盘下载的 0.1x~0.5x 低倍率节点则采用海外大带宽直连机房，配发 Hysteria 2 或 VLESS-REALITY。这种“专线保下限、直连扩容量”的组合，对用户的客户端提出了全协议兼容的新要求。',
            ],
          },
        ],
      },
      {
        id: 'user-side-decision-workflow',
        title: '实操决策树：同一份订阅里多个协议并存时，普通用户该怎么选？',
        body: [
          '如果你订阅的机场后台同时提供了多种协议分组，或者你正在对比两家支持不同协议的服务商，可以严格按照以下四个步骤做出不踩坑的实战选择：',
        ],
        steps: [
          {
            num: '01',
            title: '第一步：先看物理网络环境有没有限制 UDP 与端口',
            detail: '在家庭宽带与手机 5G 网络下，TCP 与 UDP 通常都畅通无阻；但在许多企业内网、学校校园网或医院/酒店 Wi-Fi 中，网关经常直接封杀 UDP 流量与非常规高位端口。在受限内网中，果断优先选用运行在 TCP 443 端口的 Trojan 或 VLESS-REALITY，跳过 Hysteria 2。',
          },
          {
            num: '02',
            title: '第二步：按业务类型区分“低延迟交互”与“大带宽吞吐”',
            detail: '如果是写代码、SSH 远程终端、打外服竞技游戏或高频调用 AI API，对连接稳定性和抖动（Jitter）极其敏感，优先选择专线 SS-2022、Trojan 或优质直连的 VLESS-REALITY；如果是晚高峰刷 4K 流媒体、同步大体积网盘文件且专线额度紧张，切换至低倍率直连 Hysteria 2 往往性价比最高。',
          },
          {
            num: '03',
            title: '第三步：核对本地设备算力与客户端内核版本',
            detail: '使用多年前停更的 Clash for Windows（原版闭源内核）会完全无法解析 VLESS、REALITY、SS-2022 和 Hysteria 2，直接导致订阅导入报错或节点消失。务必统一升级至内置 Mihomo 内核的 Clash Verge Rev / Mihomo Party、sing-box 客户端，或 iOS 端最新版 Shadowrocket / Stash。',
          },
          {
            num: '04',
            title: '第四步：建立“双协议兜底”容灾习惯',
            detail: '不要把所有鸡蛋放在单一协议或单一传输层上。最稳健的个人配置结构是：主力日常走一条基于 TCP 的稳健节点（专线 SS/Trojan 或直连 VLESS-REALITY），同时在策略组里保留一条基于 QUIC/UDP 的 Hysteria 2 节点（应对 TCP 晚高峰抽风）以及一条标准 443 TLS 节点（应对严苛办公网）。',
          },
        ],
        codeBlock: {
          lang: 'text',
          title: '不同场景下的机场协议速查决策树',
          code: `你的当前网络与使用诉求是什么？
 ├─ 机场为 IEPL/IPLC 专线或国内 BGP 中转
 │    ├─ 追求极限响应、低 CPU 占用（含软路由） ──► Shadowsocks-2022 / SS AEAD
 │    └─ 公司内网仅放行 443 标准 HTTPS 端口     ──► Trojan (TCP 443)
 │
 └─ 机场为公网直连或个人海外 VPS
      ├─ 线路质量较好（CN2 GIA / 软银 / 低丢包） ──► VLESS + REALITY + Vision
      ├─ 晚高峰严重丢包、需要看 4K 与大带宽下载  ──► Hysteria 2 (开启端口跳跃)
      └─ 服务器 IP 已受限、必须经由 CDN 抢救中转 ──► VLESS / Trojan + WS/gRPC + TLS`,
        },
      },
      {
        id: 'protocol-myths-debunked',
        title: '避开四大常见选购陷阱：别被协议宣传术语牵着鼻子走',
        body: [
          '在机场测评与社群讨论中，围绕协议名称流传着不少半真半假的营销话术。认清以下四个常见误区，能帮你省下大量试错成本：',
          '误区一：“机场支持 Hysteria2 就一定比 SS 机场快”。真相是 Hysteria2 只是把原本高丢包的劣质直连线路“抢救”到可用甚至高速，它在延迟抖动、运营商 UDP 限速风险以及连接稳定性上，依然无法与物理直达、几乎零丢包的 IEPL 专线 + Shadowsocks 抗衡。',
          '误区二：“加密位数越高（如 aes-256-gcm）越防封”。真相是现代审查系统几乎不会去暴力破解 128 位或 256 位 AES 密文，决定抗封锁能力的是外层伪装、元数据特征、TLS 指纹与 IP 信誉，而不是对称密钥长度。盲目追求 256 位加密在无硬件加速设备上只会拖慢速度。',
          '误区三：“看到旧版协议列表里有 VMess 就立刻拉黑”。真相是开启了 AEAD（AlterID=0）的 VMess 部署在国内中转入口上依然安全稳健，判断机场靠谱与否的核心指标永远是**线路真实质量、晚高峰吞吐、跨端客户端支持度与长期运维口碑**，而不是盲目追逐最新协议名词。',
          '误区四：“客户端测速延迟低就代表协议选对了”。真相是很多客户端的 URL-Test 延迟只反映单次小包握手响应，并不能暴露晚高峰丢包重传或 UDP QoS 限速。评估协议与线路的真实组合表现，一定要在晚上 20:30–23:00 之间实测单线程大文件下载、AI 对话流式响应以及连续 4K 视频起播速度，同时留意多终端并发时的稳定性与断流恢复速度，这样得出的结论才真正具备长期参考价值。',
        ],
      },
    ],
    comparisonTable: {
      caption: '机场主流协议与线路架构适配全景矩阵',
      headers: ['协议方案', '最佳搭配线路', '核心长板', '典型短板', '客户端内核要求'],
      rows: [
        ['Shadowsocks AEAD / 2022', 'IEPL / IPLC 专线、BGP 中转', '0-RTT 极速、CPU 占用极低', '公网直连裸奔易遭阻断', 'AEAD 全兼容；2022 需 Mihomo/sing-box'],
        ['Trojan', '专线、中转、优质直连', '全平台 100% 兼容、穿透 443 强', '直连需维护域名与伪装站', '几乎所有新老客户端全支持'],
        ['VLESS + REALITY', '公网直连、高防封节点', '无证书借壳伪装、抗主动探测最强', '不支持 CDN、高丢包受限 TCP', '需 Xray / Mihomo / sing-box'],
        ['Hysteria 2', '高丢包廉价直连、大带宽节点', '弱网丢包提速极其凶猛', '易受运营商 UDP QoS 或办公网拦截', '需 Mihomo / sing-box / 新版小火箭'],
        ['VMess AEAD', '存量中转、老旧设备兼容', '自带加密、老固件兼容性极佳', '依赖 ±90s 时钟同步、略显臃肿', '全平台历史与现代客户端均支持'],
      ],
    },
    prosCons: {
      pros: [
        '按“物理线路形态 → 协议适配 → 客户端匹配”三层逻辑选型，能一眼识破低价直连冒充高端专线的营销包装。',
        '针对专线与直连分别启用最契合的协议，既能压榨出专线毫秒级延迟，也能在弱网直连环境下保住晚高峰体验。',
        '通过 TCP 主力 + QUIC 弱网备用的双协议策略，可显著提升跨网络环境（家庭宽带、公司内网、5G 漫游）的整体连通率。',
      ],
      cons: [
        '现代多协议混合订阅（同时含 SS-2022、REALITY、Hy2）对老旧代理客户端不再友好，迫使所有终端同步升级至现代内核。',
        '部分用户在客户端里盲目开启全局自动测速，却未区分协议与倍率，容易把高倍率专线流量误消耗在普通大文件下载上。',
      ],
    },
    scenarios: [
      {
        title: '新手选购第一家主力机场前的技术核验',
        desc: '结合服务商宣传的线路类型（专线还是直连）与实际交付的协议列表进行交叉印证，快速判断其技术栈是否自洽靠谱。',
      },
      {
        title: '多协议混合订阅下的策略组精细分流',
        desc: '在 Clash Verge Rev 或 sing-box 中将专线 SS/Trojan 分配给办公与 AI 规则组，将直连 Hysteria2/REALITY 分配给流媒体与下载组。',
      },
      {
        title: '跨场景移动办公的无缝切换方案',
        desc: '出差遇到严格屏蔽 UDP 的酒店或公司内网时，一键从 Hysteria2 切回 443 端口的 Trojan 或 VLESS-REALITY 保持业务零中断。',
      },
    ],
    relatedFaqIds: ['faq-75', 'faq-71', 'faq-44'],
    relatedArticleUrls: [
      { label: '什么是 IEPL 专线？与普通公网直连的本质区别', href: '/knowledge/network/what-is-iepl-line/' },
      { label: '代理协议十年演进全景解析', href: '/articles/proxy-protocol-evolution/' },
      { label: 'Mihomo 内核与现代多协议支持基础', href: '/knowledge/clients/mihomo-core-basics/' },
      { label: 'VLESS + REALITY 与 Hysteria2 深度对比', href: '/knowledge/protocol/hysteria2-protocol-guide/' },
    ],
    sources: [
      'Mihomo（Clash.Meta）与 sing-box 多协议支持矩阵官方文档',
      'XTLS / Xray-core 与 Shadowsocks SIP022 工程最佳实践',
      '机场SSR 跨线路（IEPL / CN2 GIA / 普通直连）多协议实测归档',
    ],
  },
];
