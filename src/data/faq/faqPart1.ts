import type { FaqItem } from './types';

export const faqItemsPart1: FaqItem[] = [
  // =========================================================================
  // Category A: airport-basics (机场基础知识) — 12 items (faq-01 to faq-12)
  // =========================================================================
  {
    id: 'faq-01',
    number: 1,
    categorySlug: 'airport-basics',
    categoryName: '机场基础知识',
    question: '机场是什么？',
    shortAnswer:
      '「机场」是中文网络圈对基于 Shadowsocks、V2Ray、Trojan、VLESS、Hysteria 2 等代理协议的付费节点订阅服务商的俗称，因早期 Shadowsocks 客户端图标酷似纸飞机而得名。',
    details: [
      '从技术分工来看，机场本身通常不开发封闭式客户端，而是负责采购海外服务器、部署国内中转或 IPLC/IEPL 专线，并将所有可用节点的配置信息打包成一条「订阅链接」。用户在本地安装通用代理软件（如 Clash Verge Rev、Shadowrocket、v2rayN）后导入订阅，即可按规则分流访问海外网络。',
      '与传统按月包干且客户端绑定的商业 VPN 不同，机场通常以「月流量配额 + 线路等级 + 节点倍率」组合计费，支持国内网站直连、海外服务走代理的精细化分流，因此在网页打开速度、AI 工具访问与多端自定义能力上更贴合日常高频使用场景。',
    ],
    pitfall:
      '不要把机场等同于“下载一个 App 就能一键联网”的传统软件；购买机场套餐前，需确认自己愿意在设备上安装第三方开源或通用代理客户端。',
    keywords: ['机场是什么', '机场含义', '科学上网机场', '代理订阅服务商', '纸飞机', '新手入门'],
    popular: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/airport/what-is-airport-service/',
    relatedArticleTitle: '机场服务是什么？工作原理与核心组成详解',
  },
  {
    id: 'faq-02',
    number: 2,
    categorySlug: 'airport-basics',
    categoryName: '机场基础知识',
    question: '机场和VPN有什么区别？',
    shortAnswer:
      '核心区别在于传输协议、分流机制与客户端形态：传统 VPN 多采用全局加密隧道和自家专属 App，而机场采用面向高干扰网络设计的轻量代理协议，并配合开源客户端实现国内外智能分流。',
    details: [
      '传统商业 VPN（如 OpenVPN、WireGuard、IPSec 架构）通常把整台设备的所有流量统一送往海外出口，优点是开箱即用、适合保护公共 Wi-Fi 隐私，但在跨境网络复杂环境下容易遭遇特征识别或晚高峰丢包，且访问国内 App 时往往变慢。',
      '机场服务采用 Shadowsocks、Trojan、VLESS、Hysteria 2 等协议，并常结合国内 BGP 中转或 IPLC/IEPL 专线缩短跨境链路。配合 Clash/Mihomo 等规则引擎后，国内流量直接走本地宽带，只有目标站点才走代理节点，延迟更低、流量更省。',
    ],
    pitfall:
      '机场的定位偏重跨境连通效率与分流灵活度，而非严格意义上的匿名隐私工具；若涉及敏感合规或企业内网接入，应使用合规企业专线或标准 VPN。',
    keywords: ['机场和VPN区别', '机场vsVPN', '分流机制', '协议差异', '代理与VPN对比', '晚高峰稳定性'],
    popular: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/airport/airport-vs-vpn/',
    relatedArticleTitle: '机场与传统 VPN 的本质区别：协议、分流与适用场景',
  },
  {
    id: 'faq-03',
    number: 3,
    categorySlug: 'airport-basics',
    categoryName: '机场基础知识',
    question: '机场节点是什么意思？',
    shortAnswer:
      '机场节点是指部署在特定国家或地区、负责接收并转发你代理流量的服务器入口与落地出口组合，常见命名如「香港 01」「日本 IEPL」「美国原生」。',
    details: [
      '一条完整的节点链路往往包含“入口”和“落地”两段：入口负责承接你本地宽带的连接（直连则是海外机房直连，中转/专线则先连到国内入口机房），落地机决定你在目标网站眼中显示的 IP 归属地与解锁能力。',
      '不同节点的用途差异明显：香港、台湾、新加坡、日本等亚太节点物理距离近、延迟低，适合日常办公、代码拉取与网页浏览；美国、欧洲或标明原生 IP 的节点更常用于 ChatGPT、Claude 或特定地区流媒体内容访问。',
    ],
    pitfall:
      '测速显示的毫秒延迟仅代表握手响应快慢，不代表一定能解锁 AI 或流媒体；例如不少 AI 服务对香港 IP 有限制，即便延迟最低也可能无法正常登录。',
    keywords: ['机场节点', '落地IP', '入口中转', '亚太节点', '原生IP', '节点选择'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/airport/what-is-airport-node/',
    relatedArticleTitle: '机场节点是什么意思？入口、落地与地区用途解析',
  },
  {
    id: 'faq-04',
    number: 4,
    categorySlug: 'airport-basics',
    categoryName: '机场基础知识',
    question: '机场订阅是什么？',
    shortAnswer:
      '机场订阅是一条包含你个人认证令牌的 HTTPS 链接，客户端拉取该链接后会自动解析出全部节点参数、分组与分流规则，无需逐条手动填写服务器地址和密码。',
    details: [
      '当服务商更换节点 IP、扩容线路或下线故障机房时，你只需在客户端点击「更新订阅」，本地节点列表就会同步刷新，大幅降低了维护成本。多数机场同时提供通用订阅和 Clash/Mihomo 专用配置格式。',
      '因为订阅链接直接绑定你的账号流量配额与认证密钥，任何人拿到这条链接都可以导入自己的客户端并消耗你的流量，本质上等同于“免密登录凭证”。',
    ],
    steps: [
      '登录机场官网用户中心，找到「一键订阅」或「复制订阅链接」按钮。',
      '打开本地代理客户端，在订阅/配置管理页粘贴该 URL 并点击下载更新。',
      '遇到节点大面积超时或套餐续费变更时，重新刷新一次订阅即可同步最新节点。',
    ],
    pitfall:
      '切勿将完整订阅链接发到公开群聊、论坛截图或不可信的在线订阅转换网站；一旦怀疑泄露，应立即到机场后台点击「重置订阅链接」。',
    keywords: ['机场订阅', '订阅链接', '一键导入', '订阅更新', '重置订阅', '节点配置'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/airport/what-is-airport-subscription/',
    relatedArticleTitle: '什么是机场订阅链接？原理、安全注意事项与更新方式',
  },
  {
    id: 'faq-05',
    number: 5,
    categorySlug: 'airport-basics',
    categoryName: '机场基础知识',
    question: '机场流量倍率是什么意思？',
    shortAnswer:
      '流量倍率是指使用某个节点时，实际消耗 1GB 网络数据会在套餐余额里扣除多少 GB；例如 1x 倍率按 1:1 扣除，2x 倍率用 1GB 会扣 2GB，0.5x 倍率则只扣 0.5GB。',
    details: [
      '服务商设置不同倍率，主要是为了平衡不同线路的采购成本：高成本的 IPLC/IEPL 专线、稀有冷门国家或特定流媒体解锁节点常标为 1.5x、2x 甚至更高；普通公网直连或大带宽低成本节点可能标为 0.5x 或 0.2x。',
      '如果你选购的套餐标称每月 200GB，但主力稳定节点全部是 2x 倍率，那么实际有效可用流量只有 100GB。因此判断套餐是否划算时，必须结合常用节点的真实倍率一起看。',
    ],
    pitfall:
      '部分客户端的自动测速分组可能会把高倍率（如 3x、5x）专线节点选为默认出口，在下载大文件或看 4K 视频时极易悄悄把月流量耗尽。',
    keywords: ['流量倍率', '1x倍率', '节点倍率', '扣费规则', '有效流量', '套餐核算'],
    popular: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/articles/airport-pricing-multiplier-guide/',
    relatedArticleTitle: '机场流量倍率与套餐真实单价核算指南',
  },
  {
    id: 'faq-06',
    number: 6,
    categorySlug: 'airport-basics',
    categoryName: '机场基础知识',
    question: '机场节点数量越多越好吗？',
    shortAnswer:
      '不是。节点数量多只能说明可选地区或入口条目多，真正决定使用体验的是晚高峰可用率、单节点带宽冗余、丢包率与目标服务解锁质量。',
    details: [
      '部分服务商会将同一台物理服务器拆分成多个端口或复用廉价机房，账面上凑出上百甚至数百个节点，但晚高峰 20:00–23:00 依然全线拥堵、频繁断流；相反，节点总数精简但维护规范的专线服务，日常体验反而更稳。',
      '对大多数用户来说，真正高频使用的往往集中在香港、台湾、日本、新加坡、美国这 5 个核心地区，只要每个常用地区有 2–3 条相互冗余、晚高峰不掉速的节点，就已经足够应对绝大多数工作与娱乐需求。',
    ],
    pitfall:
      '不要仅凭宣传页写的“300+ 全球节点”就盲目下单，更应关注常用地区节点的在线率、线路类型（直连/中转/专线）以及是否标明倍率。',
    keywords: ['节点数量', '节点越多越好吗', '节点质量', '晚高峰拥堵', '带宽冗余', '避坑指南'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/airport/airport-node-count-myth/',
    relatedArticleTitle: '机场节点数量越多越好吗？拆解数量与质量的真实关系',
  },
  {
    id: 'faq-07',
    number: 7,
    categorySlug: 'airport-basics',
    categoryName: '机场基础知识',
    question: '机场和代理客户端有什么区别？',
    shortAnswer:
      '机场提供的是云端服务器与流量订阅（相当于“运营商与 SIM 卡”），代理客户端则是装在你电脑或手机上的本地软件（相当于“手机终端”），二者必须配合使用。',
    details: [
      '市面上主流的代理客户端如 Clash Verge Rev、FlClash、v2rayN、Shadowrocket、sing-box 等，大多由独立开源社区或第三方开发者维护，软件本身不包含任何可用节点，直接打开是无法加速或访问海外网站的。',
      '机场服务商则负责运维境外服务器与专线带宽，并生成订阅链接供上述客户端导入。同一个客户端可以同时导入多家机场的订阅方便切换备份，同一家机场的订阅通常也能在多种客户端间通用。',
    ],
    pitfall:
      '不要在搜索引擎随意下载来源不明的“破解版客户端”或自带不明节点的打包软件；应通过 GitHub 官方仓库或 App Store 正规渠道获取客户端，再导入你信任的机场订阅。',
    keywords: ['机场和客户端区别', '代理客户端', 'Clash', 'Shadowrocket', 'v2rayN', '分工原理'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/airport/what-is-airport-service/',
    relatedArticleTitle: '机场服务是什么？工作原理与核心组成详解',
  },
  {
    id: 'faq-08',
    number: 8,
    categorySlug: 'airport-basics',
    categoryName: '机场基础知识',
    question: '什么是机场套餐？',
    shortAnswer:
      '机场套餐是服务商打包出售的流量与服务权限方案，主要分为「按周期重置型」（月付/季付/年付）和「不限时流量包」（一次性买断固定流量、用完为止）两大类。',
    details: [
      '周期重置型套餐每 30 天（或按自然月）刷新一次流量额度，当月未用完的流量通常不结转，适合每天稳定消耗流量的主力用户；不限时流量包没有到期倒计时，用多少扣多少，非常适合作为备用线路或极低频查阅用户。',
      '除了流量总量与有效期，不同套餐档位还可能在可选节点等级（如是否开放 IPLC 专线节点）、峰值速率上限、同时在线设备数及手动重置流量价格上有所区分。',
    ],
    pitfall:
      '购买“不限时流量包”前务必确认是否存在“超长期未使用失效”或“最低活跃限制”，并注意不限时包通常单价略高于周期主力套餐。',
    keywords: ['机场套餐', '周期套餐', '不限时流量包', '流量重置', '套餐类型', '按量计费'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/airport/airport-plan-types/',
    relatedArticleTitle: '机场套餐类型全解析：周期重置、不限时包与专线档位',
  },
  {
    id: 'faq-09',
    number: 9,
    categorySlug: 'airport-basics',
    categoryName: '机场基础知识',
    question: '机场线路是什么意思？',
    shortAnswer:
      '机场线路指的是你的数据包从本地宽带到海外落地服务器所经过的网络传输路径，主流分为「公网直连」「国内 BGP 中转」和「IPLC/IEPL 跨境专线」三个层级。',
    details: [
      '公网直连由本地宽带直接访问海外机房，成本最低，但跨境段经过国际公网出口，晚高峰容易拥堵丢包；国内中转则先由国内多线 BGP 入口接收流量，再通过优化路由转发至境外，显著改善跨运营商（如移动/联通/电信）连接质量。',
      'IPLC（国际以太网/私有专线）与 IEPL 属于物理层或二层跨境专线通道，不经过拥挤的公网国际出口，延迟抖动极小、晚高峰抗干扰能力强，但带宽采购成本高，因此对应套餐价格通常高于普通中转线路。',
    ],
    pitfall:
      '不少低价宣传会笼统写“全线高速专线”，实际仅少数节点是专线或采用高倍率计费；判断线路真实水准最靠谱的方式是先月付并在 20:00–23:00 晚高峰实测本地丢包与延迟。',
    keywords: ['机场线路', 'BGP中转', 'IPLC专线', 'IEPL专线', '公网直连', '网络架构'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/network/what-is-transit-line/',
    relatedArticleTitle: '什么是中转线路与专线？直连、BGP、IEPL/IPLC 架构对比',
  },
  {
    id: 'faq-10',
    number: 10,
    categorySlug: 'airport-basics',
    categoryName: '机场基础知识',
    question: '机场服务商应该如何选择？',
    shortAnswer:
      '选机场应遵循“先明确使用场景，再看线路与透明度，最后月付实测”的原则，优先考察协议兼容性、倍率透明度、晚高峰稳定性与售后渠道清晰度。',
    details: [
      '第一步先估算自己的月流量与核心用途：如果只是日常查阅文档和偶尔用 AI，50GB–100GB 的入门月付或轻量年付就足够；如果需要长期 4K 视频、远程开发或跨服联机，则应优先选择标注清晰的 IEPL/IPLC 专线架构。',
      '第二步重点核对关键条款：包括是否公开标明流量倍率、是否限制设备数或单 IP 并发、是否支持当前主流客户端（如 Mihomo/Shadowrocket）以及退款与重置政策。避免被夸大的“无限流量、永不跑路”宣传误导。',
    ],
    steps: [
      '明确自身宽带运营商（电信/联通/移动）与核心需求（AI、流媒体、开发或游戏）。',
      '筛选 2–3 家公开信息相对完整、支持月付的候选服务商。',
      '先买 1 个月最低档位，连续 3–5 天在晚高峰时段测试常用网站与工具表现，满意后再决定续费。',
    ],
    pitfall:
      '不要把所有工作和学习依赖压在单一机场上；重要高频场景建议“主力月付 + 一份不限时小流量包”双线路互为备份。',
    keywords: ['机场选择', '稳定机场挑选', '服务商对比', '月付实测', '双线路备份', '选购标准'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/articles/stable-airport-guide/',
    relatedArticleTitle: '稳定机场挑选指南：线路、协议与长期使用评估框架',
  },
  {
    id: 'faq-11',
    number: 11,
    categorySlug: 'airport-basics',
    categoryName: '机场基础知识',
    question: '机场是否需要单独安装客户端？',
    shortAnswer:
      '绝大多数正规机场都需要你在设备上单独安装代理客户端来导入订阅；只有极少数服务商提供基于开源内核二次封装的一键客户端。',
    details: [
      '不同操作系统的主流通用客户端已非常成熟：Windows 和 macOS 常用 Clash Verge Rev、FlClash 或 v2rayN；Android 常用 Clash Meta for Android (CMFA) 或 v2rayNG；iOS/iPadOS 则普遍使用非国区 App Store 的 Shadowrocket 或 Stash。',
      '使用通用开源客户端的好处是透明可控、规则分流灵活，而且当你更换机场服务商时，不需要卸载重装软件，只需在原客户端里替换一条新的订阅链接即可完成迁移。',
    ],
    pitfall:
      'iOS 端安装 Shadowrocket 等代理 App 需要准备非中国大陆地区的 Apple ID 并在 App Store 购买正版，切勿在系统「设置」的 iCloud 中登录他人共享账号以免锁机。',
    keywords: ['代理客户端安装', '是否需要客户端', 'Clash Verge Rev', 'Shadowrocket', '全平台客户端', '新手配置'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/clients/windows-proxy-client-guide/',
    relatedArticleTitle: 'Windows 与全平台代理客户端选型及安装入门指南',
  },
  {
    id: 'faq-12',
    number: 12,
    categorySlug: 'airport-basics',
    categoryName: '机场基础知识',
    question: '新手应该如何开始了解机场？',
    shortAnswer:
      '新手按“懂概念 → 选客户端 → 小额月付实测 → 学会分流与排错”四步推进最稳妥，整个入门过程通常 20 分钟内即可跑通。',
    details: [
      '刚开始不必纠结底层加密算法细节，只需先弄清三个高频词：订阅链接（导入节点的网址）、流量倍率（实际扣费比例）和规则模式（Rule 分流，避免国内流量绕路）。',
      '实操阶段建议先在常用设备上装好一款主流客户端（如 Windows 装 Clash Verge Rev，iPhone 准备 Shadowrocket），再挑选一家支持 ¥15–¥25 月付起步的机场做短期体验。跑通导入、切换节点、测延迟三个动作后，再结合自身月消耗决定后续档位。',
    ],
    steps: [
      '阅读基础术语：了解订阅链接、节点倍率与 Rule 规则分流。',
      '下载安装对应系统的主流客户端（优先从 GitHub Release 或官方应用商店获取）。',
      '购买一家支持月付的入门套餐，复制订阅链接导入客户端并开启系统代理。',
      '记录第一周的流量消耗与晚高峰表现，确认是否需要调整套餐或增加备用线路。',
    ],
    pitfall:
      '新手最常见的两个坑：一是还没测试本地网络兼容就直接买年付甚至多年付；二是全程开着“全局模式（Global）”刷国内视频导致流量瞬间见底。',
    keywords: ['机场新手入门', '新手教程', '怎么开始用机场', '入门步骤', '避坑清单', '首次购买'],
    isNew: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/articles/airport-buying-guide/',
    relatedArticleTitle: '新手机场购买与避坑全指南：从零上手清单',
  },

  // =========================================================================
  // Category B: plans-pricing (机场购买与套餐) — 15 items (faq-13 to faq-27)
  // =========================================================================
  {
    id: 'faq-13',
    number: 13,
    categorySlug: 'plans-pricing',
    categoryName: '机场购买与套餐',
    question: '机场月付和年付哪个好？',
    shortAnswer:
      '没有绝对答案，但通用原则是「首次购买一律选月付，验证稳定后再视折扣考虑轻量年付」；月付胜在风险极低，年付胜在折算月均成本更低。',
    details: [
      '月付套餐单次支出通常在 ¥15–¥35 左右，哪怕遇到本地宽带晚高峰拥堵、节点不适配你的常用服务，或者服务商调整线路，最坏情况也只损失一个月的试错成本，随时可以零负担切换。',
      '年付套餐（尤其是 ¥80–¥100 左右的轻量年付小包）折合每月往往不到 ¥10，对长期轻度用户很有吸引力。但机场行业普遍存在变动风险且多数不提供中途按比例退款，因此只建议在自己已经稳定使用 1–2 个月、且金额在可承受范围内时再选择年付。',
    ],
    pitfall:
      '切忌被“三年付 5 折”“终身无限流量”等超长周期促销冲昏头脑，周期越长，遭遇线路降级或停服的沉没成本越高。',
    keywords: ['月付和年付对比', '机场月付', '机场年付', '长周期风险', '续费策略', '试错成本'],
    popular: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/airport/monthly-vs-yearly-airport/',
    relatedArticleTitle: '机场月付 vs 年付深度权衡：成本、风险与适用人群',
  },
  {
    id: 'faq-14',
    number: 14,
    categorySlug: 'plans-pricing',
    categoryName: '机场购买与套餐',
    question: '机场套餐应该如何选择？',
    shortAnswer:
      '选套餐核心看四项指标：每月真实消耗流量、常用节点倍率、同时在线设备需求以及线路等级，按“轻度 / 日常 / 重度”三档对号入座即可避免多花冤枉钱。',
    details: [
      '仅查资料、收发邮件与使用文字类 AI 工具的轻度用户，每月实际消耗多在 30GB–60GB 以内，选入门小包或轻量年付即可；若每天看 1080P/4K YouTube、同步云盘或高频开发拉取镜像，建议直接看 150GB–300GB 月付档位。',
      '此外要结合自身网络环境与预算权衡：如果只在白天或低峰期使用，BGP 中转组合往往性价比更高；若高度依赖 20:00–23:00 晚高峰视频会议、跨服游戏或低抖动远程桌面，则应优先选择明确标注 IPLC/IEPL 专线且 1x 倍率的套餐。',
    ],
    pitfall:
      '很多用户高估了自己的月流量需求，买了 500GB 套餐却每月只用 80GB；建议首月先买中等偏小档位，对照客户端统计的真实月用量再精准升降级。',
    keywords: ['机场套餐选择', '流量档位', '轻度与重度用户', '专线套餐', '合理预算', '流量估算'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/articles/airport-pricing-multiplier-guide/',
    relatedArticleTitle: '机场流量倍率与套餐真实单价核算指南',
  },
  {
    id: 'faq-15',
    number: 15,
    categorySlug: 'plans-pricing',
    categoryName: '机场购买与套餐',
    question: '机场流量不够用怎么办？',
    shortAnswer:
      '先排查是否存在异常偷跑（如全局模式、BT 下载、系统自动更新或误选高倍率节点），排除异常后再决定是手动重置流量、升级档位还是叠加一份备用流量包。',
    details: [
      '实际案例中，超过一半的“流量莫名不够用”并非真的用量暴涨，而是客户端处于 Global 全局模式导致国内网盘、B 站、微信文件全部走了代理，或是自动测速切到了 2x–5x 的高倍率专线节点，抑或是后台 OneDrive、iCloud、Steam 更新走了代理通道。',
      '确认全部为正常海外消耗后，如果只是偶发某个月大文件下载超标，优先看后台是否支持低价“手动重置当月流量”；若是连续两三个月都在月中见底，直接升级到更高一档套餐通常比反复买重置包更划算。',
    ],
    steps: [
      '将客户端切换为「规则模式（Rule）」，并检查规则集是否为最新版本。',
      '打开客户端「连接/日志」面板，按流量排序找出消耗最大的进程或域名。',
      '检查当前选中的节点名称是否带有 2x/3x 等高倍率标识，切换回 1x 节点。',
      '在订阅后台确认剩余流量，按需选择手动重置或下月升级档位。',
    ],
    pitfall:
      '如果排查后发现自己并未上网但流量仍在持续暴跌，极可能是订阅链接已泄露，应立刻重置订阅链接并修改账号密码。',
    keywords: ['流量不够用', '流量偷跑排查', '异常消耗', '规则分流', '手动重置流量', '高倍率节点'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/troubleshooting/abnormal-traffic-usage/',
    relatedArticleTitle: '机场流量消耗异常排查指南：定位偷跑与高倍率扣费',
  },
  {
    id: 'faq-16',
    number: 16,
    categorySlug: 'plans-pricing',
    categoryName: '机场购买与套餐',
    question: '机场不限设备是什么意思？',
    shortAnswer:
      '「不限设备数」是指服务商不对你同一时间在线的客户端或 IP 数量设置硬性上限，你可以在自己的电脑、手机、平板、软路由上同时导入同一份订阅使用。',
    details: [
      '部分机场会限制同时在线 IP 数为 2–5 个，一旦家里手机、笔记本、iPad 和办公室电脑同时连着不同网络，就可能触发限速或断连；标注不限设备数的套餐对多终端个人用户与家庭共享场景友好得多。',
      '不过需要注意，“不限设备数”几乎都以「仅限本人或家庭正常合理使用」为前提。如果将订阅公开分享给陌生人、在社团群扩散或用于商业机房爬虫采集，依然会触发风控系统封禁账号。',
    ],
    pitfall:
      '即便是不限设备套餐，多台设备共用的是同一份总流量池；设备越多，后台自动更新和视频缓存叠加后流量消耗越快，仍需做好各端规则分流。',
    keywords: ['不限设备', '同时在线设备数', '多终端共用', 'IP限制', '公平使用政策', '家庭共享'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/airport/airport-plan-types/',
    relatedArticleTitle: '机场套餐类型全解析：周期重置、不限时包与专线档位',
  },
  {
    id: 'faq-17',
    number: 17,
    categorySlug: 'plans-pricing',
    categoryName: '机场购买与套餐',
    question: '机场购买前需要注意什么？',
    shortAnswer:
      '购买前重点核对五件事：是否支持月付试错、流量倍率与重置规则、客户端与协议兼容、退款与地区限制说明，以及入口域名是否正规防钓鱼。',
    details: [
      '首先坚持“先月付、后长期”原则，尤其是未亲自在本地宽带测试过的品牌，不要一次性充值大额余额或直接上多年付。其次仔细看结算页显示的实际价格、优惠码是否生效，以及到期是否自动续费（大多数机场需手动续费，但仍有例外）。',
      '安全习惯方面，注册机场账号时请使用独立密码，切勿复用邮箱、银行或常用社交账号密码；支付环节尽量选择常见第三方通道，并保留订单号与注册邮箱，以便万一遇到掉单或工单核对时有据可查。',
    ],
    pitfall:
      '警惕搜索引擎广告位中的高仿钓鱼域名，以及要求预存高额“保证金”或诱导下载来源不明专属 .exe/.apk 的异常站点。',
    keywords: ['机场购买注意事项', '首购避坑', '月付试错', '优惠码核验', '账号安全', '防钓鱼'],
    popular: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/articles/airport-buying-guide/',
    relatedArticleTitle: '新手机场购买与避坑全指南：从零上手清单',
  },
  {
    id: 'faq-18',
    number: 18,
    categorySlug: 'plans-pricing',
    categoryName: '机场购买与套餐',
    question: '低价机场一定不好吗？',
    shortAnswer:
      '不一定，但极低价必然对应着明确的成本妥协；理性看待低价机场的关键在于区分“合理小包入门价”与“违背带宽成本常识的超低价噱头”。',
    details: [
      '如果是 ¥15/月左右、给 50GB–60GB 流量的小包套餐，或是通过 BGP 中转控制成本的入门档，本质上是服务商降低试错门槛的正常定价，拿来做轻度查阅或备用线路完全合理。',
      '真正需要警惕的是“几块钱买 1TB 甚至不限流量”且宣称“全线顶级专线”的极端低价：跨国带宽与专线租赁都是硬性月度成本，这类服务往往只能靠严重超售、晚高峰剧烈限速、频繁换 IP 导致流媒体/AI 全挂，甚至短期卷款跑路来维持账面。',
    ],
    pitfall:
      '把低价机场当“备用节点”可以接受，但不要把重要远程工作、账号登录或大额年付资金压在明显违背成本规律的超低价机场上。',
    keywords: ['低价机场', '便宜机场靠谱吗', '带宽成本', '超售风险', '入门小包', '专线成本'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/network/what-is-dedicated-line-airport/',
    relatedArticleTitle: '专线机场为什么更贵？拆解直连、中转与专线真实成本',
  },
  {
    id: 'faq-19',
    number: 19,
    categorySlug: 'plans-pricing',
    categoryName: '机场购买与套餐',
    question: '机场年付套餐有哪些风险？',
    shortAnswer:
      '年付套餐的主要风险集中在四点：服务商中途停运或跑路、线路从专线悄悄降级为普通中转、本地运营商路由变动导致延迟恶化，以及绝大多数服务商不支持中途按比例退款。',
    details: [
      '跨境代理服务受上游机房政策、专线波动和运营商 QoS 影响较大，即便当下晚高峰跑满带宽，也不能保证未来 12 个月始终维持同等水准。一旦半年后体验下滑，年付用户往往只能默默承受剩余周期的损失。',
      '此外，部分品牌的“限时特惠年付”虽然总价不高（如 ¥89–¥98/年），但往往明确标注无退款且每月流量额度偏小（45GB–60GB），若你中途用量增长，升级或补流量的灵活性不如月付。',
    ],
    pitfall:
      '衡量年付能否入手的实用标准：把整笔年付金额当成“哪怕只用满 4 个月也不心疼”的预算，超出这个心理承受线的金额一律改选月付或季付。',
    keywords: ['年付风险', '跑路风险', '线路降级', '无退款条款', '沉没成本', '理性消费'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/airport/monthly-vs-yearly-airport/',
    relatedArticleTitle: '机场月付 vs 年付深度权衡：成本、风险与适用人群',
  },
  {
    id: 'faq-20',
    number: 20,
    categorySlug: 'plans-pricing',
    categoryName: '机场购买与套餐',
    question: '机场倍率如何计算？',
    shortAnswer:
      '计算公式非常简单：实际扣除流量 = 上传下载原始总流量 × 节点倍率；对应的套餐有效可用流量 = 套餐标称流量 ÷ 常用节点平均倍率。',
    details: [
      '举例来说，你在 2x 倍率的香港专线节点上观看了一部消耗 3GB（含上传与下载）的 4K 视频，后台就会从你的套餐余额里扣除 3 × 2 = 6GB；如果切换到一个 0.5x 的低倍率下载节点下载 10GB 文件，后台则只扣除 5GB。',
      '需要注意两处细节：第一，代理流量同时统计上行（上传）与下行（下载），只是日常网页和视频以下行为主，而网盘同步、视频会议则上行占比很高；第二，若节点名称未标注倍率，务必在官网套餐说明或节点详情页确认，不要默认所有节点都是 1x。',
    ],
    pitfall:
      '别只看“上传+下载”里的下载量；使用云盘备份、远程桌面推流或 Git 推送大仓库时，上行数据同样会按节点倍率计入扣除额度。',
    keywords: ['倍率计算', '流量扣费公式', '上下行流量', '有效可用流量', '1x节点', '高倍率'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/articles/airport-pricing-multiplier-guide/',
    relatedArticleTitle: '机场流量倍率与套餐真实单价核算指南',
  },
  {
    id: 'faq-21',
    number: 21,
    categorySlug: 'plans-pricing',
    categoryName: '机场购买与套餐',
    question: '机场套餐如何比较性价比？',
    shortAnswer:
      '比较性价比不能只看月费绝对值，而应在同一线路等级下，综合对比「折后有效每 GB 单价」「晚高峰可用率」「设备限制」与「AI/流媒体实际解锁能力」。',
    details: [
      '例如套餐 A 售价 ¥18/月、100GB、全节点 1x 倍率，有效单价为 ¥0.18/GB；套餐 B 售价 ¥15/月、150GB，但晚高峰唯一能用的专线节点是 2x 倍率，折算有效流量仅 75GB，实际单价反而高达 ¥0.20/GB。把倍率还原后再比单价，才不会被账面数字误导。',
      '其次要匹配你的真实使用率：如果你每月最多用 40GB，买一个 ¥98/年（月均 ¥8.17、45GB/月）的 1x 专线小包，其综合体验与钱包友好度远高于买一个 ¥50/月却浪费 80% 流量的 300GB 大包。',
    ],
    pitfall:
      '性价比不等于“每 GB 最便宜”；如果晚高峰频繁卡顿断流，每 GB 哪怕只要 5 分钱，浪费的时间成本也远高于差价。',
    keywords: ['套餐性价比', '横向对比', '有效单价', '倍率还原', '预算匹配', '选购对比'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/articles/airport-pricing-multiplier-guide/',
    relatedArticleTitle: '机场流量倍率与套餐真实单价核算指南',
  },
  {
    id: 'faq-22',
    number: 22,
    categorySlug: 'plans-pricing',
    categoryName: '机场购买与套餐',
    question: '机场流量用完怎么办？',
    shortAnswer:
      '套餐流量耗尽后节点会立即断开或限速，通常有四种应对方式：在后台购买「重置当月流量包」、等待下一个计费周期自动刷新、升级/提前续费套餐，或临时切换到备用不限时机场。',
    details: [
      '如果你距离下次流量自动重置还有一两周，优先登录用户中心查看是否提供“重置当前流量”（常见按固定金额如 ¥10 或原套餐比例收费）。这种方式无需改动到期时间，操作最快捷。',
      '如果距离重置日只剩 1–3 天，直接重置整月流量往往不划算，此时启用一份备用的不限时小流量包过渡最为经济；部分面板也支持提前购买新周期覆盖旧周期，但下单前务必看清是否会清空原有剩余天数。',
    ],
    pitfall:
      '部分机场面板“提前续费”或“变更套餐”会直接覆盖当前套餐且不折算剩余天数，操作前一定要仔细阅读弹窗提示。',
    keywords: ['流量用完怎么办', '重置流量', '流量重置包', '提前续费', '备用机场', '断网恢复'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/troubleshooting/abnormal-traffic-usage/',
    relatedArticleTitle: '机场流量消耗异常排查指南：定位偷跑与高倍率扣费',
  },
  {
    id: 'faq-23',
    number: 23,
    categorySlug: 'plans-pricing',
    categoryName: '机场购买与套餐',
    question: '机场退款政策应该怎么看？',
    shortAnswer:
      '行业内多数机场采取「虚拟商品售出不退」或「极严格有限退款（如 24 小时内且用量极少）」政策，查看时要重点核对退款时限、已用流量门槛与手续费扣减规则。',
    details: [
      '在下单前，应先翻阅服务商的服务条款（ToS）或工单公告：像部分品牌会明确写明“不提供任何退款服务”，也有些品牌未公开退款细则（即默认难以退回）。即便标称支持退款，也常常要求注册后 24–72 小时内且消耗流量不超过 1GB–5GB，并可能扣除支付通道手续费。',
      '另外，部分服务商的“退款”仅指退回站内余额而非原路退回支付宝/微信/银行卡，这一点在提交工单前也必须看清楚。',
    ],
    pitfall:
      '不要想当然以为虚拟代理订阅适用电商“七天无理由退货”；防范退款纠纷最有效的办法，永远是首次只买最低档月付。',
    keywords: ['机场退款政策', '不提供退款', '服务条款ToS', '站内余额', '虚拟商品', '消费避坑'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/airport/monthly-vs-yearly-airport/',
    relatedArticleTitle: '机场月付 vs 年付深度权衡：成本、风险与适用人群',
  },
  {
    id: 'faq-24',
    number: 24,
    categorySlug: 'plans-pricing',
    categoryName: '机场购买与套餐',
    question: '机场套餐是否支持多设备？',
    shortAnswer:
      '绝大多数机场套餐都支持在手机、电脑、平板等多台设备上使用，区别仅在于是「完全不限同时在线设备数」还是「限制同时在线 3–5 台/个 IP」。',
    details: [
      '判断一款套餐能否满足多设备需求，关键看「在线 IP 限制」而非“能安装几台设备”。例如某套餐限制同时在线 3 个 IP，那么在同一家庭 Wi-Fi 路由器下（共享一个公网出口 IP），手机、电脑、电视盒同时使用往往只算 1 个 IP；但出门切到 4G/5G 蜂窝网络时，每台设备会单独占一个 IP。',
      '如果你同时拥有 Windows 电脑、MacBook、iPhone、Android 备用机以及客厅电视/游戏主机，优先选择明确标注“不限设备数”的品牌会省心很多，无需频繁手动断开闲置设备。',
    ],
    pitfall:
      '超过并发设备/IP 限制时，轻则出现频繁断流、节点报错，重则触发风控暂时封禁订阅；若发现异常断连，可先检查旧手机或家里电脑是否仍在后台挂着代理。',
    keywords: ['多设备支持', '在线IP限制', '全平台使用', '不限设备数', '多端并发', '路由器共享'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/airport/airport-plan-types/',
    relatedArticleTitle: '机场套餐类型全解析：周期重置、不限时包与专线档位',
  },
  {
    id: 'faq-25',
    number: 25,
    categorySlug: 'plans-pricing',
    categoryName: '机场购买与套餐',
    question: '机场套餐价格多久核验一次？',
    shortAnswer:
      '本站收录的品牌套餐、参考优惠码与价格表会定期复核并标注最近核验日期（当前统一品牌库最近核验日期为 2026-12-05），但因服务商可能随时调价或下线活动，下单前仍需以官网实时结算页为准。',
    details: [
      '机场行业的促销档位（如限时年付、7 折/8 折优惠码）具有明显时效性，部分节点倍率、月流量额度与不限时包上架状态也会随上游线路成本动态调整。',
      '为此，本站所有品牌档案与套餐汇总页均明确区分“第三方公开资料（待官方核验）”与“未公开/以官网为准”字段，不做盲目补齐或虚构报价；你在本站对比筛选后，点击对应入口进入官网结算页看到的最终金额才是真实成交价。',
    ],
    pitfall:
      '看到优惠码折扣时，务必在官网结算页点击“验证优惠码”并确认实付金额已扣减后再支付，不要直接按旧评测文章里的折后价盲付。',
    keywords: ['价格核验周期', '最新价格', '优惠码时效', '数据核验', '第三方公开资料', '实时结算价'],
    isNew: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/plans/',
    relatedArticleTitle: '机场套餐与价格汇总对比表（附核验日期与优惠码说明）',
  },
  {
    id: 'faq-26',
    number: 26,
    categorySlug: 'plans-pricing',
    categoryName: '机场购买与套餐',
    question: '如何计算机场每GB成本？',
    shortAnswer:
      '标准公式为：真实每 GB 成本 = 折后实付金额 ÷（套餐标称流量 ÷ 常用节点倍率）；如果是年付套餐，则先用实付年费除以 12 个月总有效流量。',
    details: [
      '拿具体数字举例：某月付套餐原价 ¥22、8 折后实付 ¥17.6，含 120GB 月流量且全节点 1x 倍率，那么真实每 GB 成本约为 17.6 ÷ 120 ≈ ¥0.147/GB；若另一款年付套餐实付 ¥98、每月给 45GB（1x 倍率），全年总流量 540GB，满额使用下的理论每 GB 成本约为 ¥0.181/GB。',
      '更贴近现实的算法是「按你的实际月消耗」来算：如果你每月只用 50GB，即便买了一款 300GB、售价 ¥50 的套餐，名义单价是 ¥0.167/GB，但你实际花出去的单位成本高达 50 ÷ 50 = ¥1.00/GB。',
    ],
    pitfall:
      '计算每 GB 成本时一定要把“未用完作废的浪费流量”和“高倍率扣费”一起算进去，否则很容易为了追求低纸面单价而买贵。',
    keywords: ['每GB成本', '流量单价计算', '真实单价', '有效流量公式', '年付单价', '省钱核算'],
    popular: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/articles/airport-pricing-multiplier-guide/',
    relatedArticleTitle: '机场流量倍率与套餐真实单价核算指南',
  },
  {
    id: 'faq-27',
    number: 27,
    categorySlug: 'plans-pricing',
    categoryName: '机场购买与套餐',
    question: '购买机场前需要检查哪些信息？',
    shortAnswer:
      '下单前建议逐项核对一份 6 项清单：线路类型、协议与客户端支持、流量配额与倍率、设备数限制、退款/重置规则以及当前优惠码是否有效。',
    details: [
      '把这 6 项在付款前花 2 分钟过一遍，可以避开 90% 的售后摩擦。比如 iOS 用户要先确认自己是否已安装 Shadowrocket/Stash 且支持对应协议（如 VLESS/Hysteria 2）；多端用户要核对是否限制在线 IP 数；打算用 ChatGPT 或 Claude 的用户则要看清是否标注支持美/日/新等非港节点。',
      '如果官网页面对其中某项（如退款政策或具体倍率）写得含糊不清，最稳妥的处理方式就是默认按“不支持退款”来评估风险，仅从最低档月付入手实测。',
    ],
    steps: [
      '核对线路与节点：确认是直连、BGP 中转还是 IPLC/IEPL 专线，以及常用地区覆盖。',
      '核对协议与客户端：确认本地客户端支持该机场的协议（SS/Trojan/VLESS/Hysteria 2）。',
      '核对流量与倍率：确认标称流量、重置周期与主力节点是否为 1x 倍率。',
      '核对设备与退款：确认在线设备限制、无退款声明及优惠码实时折扣。',
    ],
    pitfall:
      '不要跳过结算页的小字说明，尤其是“不可退款”“特殊地区网络谨慎购买”或“优惠码仅限首月生效”等关键提示。',
    keywords: ['购买前检查清单', '下单核对项', '协议兼容', '退款条款', '优惠码核实', '新手清单'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/articles/airport-buying-guide/',
    relatedArticleTitle: '新手机场购买与避坑全指南：从零上手清单',
  },

  // =========================================================================
  // Category C: brands-reviews (机场品牌与评测) — 10 items (faq-28 to faq-37)
  // =========================================================================
  {
    id: 'faq-28',
    number: 28,
    categorySlug: 'brands-reviews',
    categoryName: '机场品牌与评测',
    question: '边缘节点怎么样？',
    shortAnswer:
      '根据第三方公开资料（待官方核验），边缘节点（EdgeNova）定位高端全线 IPLC 专线架构，核心卖点为 200+ 节点、全节点 1x 倍率与不限设备数，同时提供月付、限时年付与 100G 永久不限时三种形态。',
    details: [
      '公开资料显示的参考档位包括：极界·标准月付 ¥22/月（120GB/月，参考 8 折优惠码 xk808 折后约 ¥17.6/月）、限时年付 ¥98/年（45GB/月，支持 ¥10 手动重置流量）以及永久不限时 100G 一次性 ¥100（不自动重置，支持按原价 90% 即 ¥90 手动重置）。支持 V2Ray、Trojan、Shadowsocks 协议与 Clash Verge Rev、Mihomo、Shadowrocket 等主流客户端。',
      '适用与待核实点：公开资料标注其支持 ChatGPT（提示避开香港节点）及 Netflix/Disney+ 等 4K 流媒体，但完整节点国家列表、Claude/Gemini 实测表现及退款政策目前均暂无公开细则，下单前建议以官网实时页面为准并优先月付验证本地晚高峰体验。',
    ],
    pitfall:
      '参考优惠码 xk808 存在时效性，结算时务必核实实时折扣；同时需留意其退款细则未公开，首次体验建议先选月付。',
    keywords: ['边缘节点', 'EdgeNova', 'IPLC专线', '1x倍率', '不限设备', 'xk808', '边缘机场'],
    popular: true,
    isNew: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/articles/edgenova-deep-review/',
    relatedArticleTitle: '边缘节点（EdgeNova）深度档案与套餐解析',
    secondaryArticleUrl: '/airports/bianyuan-jiedian/',
    secondaryArticleTitle: '边缘节点统一品牌档案页',
    relatedBrandSlug: 'bianyuan-jiedian',
    relatedBrandName: '边缘节点',
  },
  {
    id: 'faq-29',
    number: 29,
    categorySlug: 'brands-reviews',
    categoryName: '机场品牌与评测',
    question: '速界怎么样？',
    shortAnswer:
      '根据第三方公开资料（待官方核验），速界（SpeedWorld）采用 IEPL 企业级专线架构，侧重跨服游戏低丢包与大流量多档覆盖，支持 Win/Mac/PS/Xbox 多端且不限设备数。',
    details: [
      '公开资料显示其套餐梯度十分清晰，共设四档（150GB 至 1200GB/月）：极速版 ¥25/月（150GB，活动期参考起步 ¥15/月起，年付 ¥255）、超速版 ¥50/月（300GB）、光速版 ¥100/月（600GB）与跃迁版 ¥200/月（1200GB），均提供月/季/年付选项；协议支持 V2Ray 与 Trojan，参考优惠码为 sujie888。',
      '需要注意的待核实项：目前第三方资料中尚未公开速界各节点的具体流量倍率与退款政策（均标注以官网为准或暂无公开资料），且常规起步价 ¥25/月高于纯小包入门机场。建议先用极速版月付实测本地宽带延迟，再决定是否升级大流量或长周期。',
    ],
    pitfall:
      '具体流量倍率与优惠码 sujie888 的实时折扣比例未在公开资料中固定写明，下单前请务必在官网结算页与节点说明中核对。',
    keywords: ['速界', 'SpeedWorld', 'IEPL专线', '跨服游戏', '大流量套餐', 'sujie888', '不限设备'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/airports/sujie/',
    relatedArticleTitle: '速界（SpeedWorld）品牌档案、套餐与参数一览',
    relatedBrandSlug: 'sujie',
    relatedBrandName: '速界',
  },
  {
    id: 'faq-30',
    number: 30,
    categorySlug: 'brands-reviews',
    categoryName: '机场品牌与评测',
    question: '快狸怎么样？',
    shortAnswer:
      '根据第三方公开资料（待官方核验），快狸（KuaiLi）主打新手友好、低门槛月付与不限设备数，采用 BGP 三网优化中转搭配专线备份架构，标注 140+ 节点。',
    details: [
      '公开资料显示其提供从 50GB 到 500GB 的四档月付选择：月猩小包 ¥15/月（50GB）、小狸基础版 ¥22/月（100GB）、灵狸标准版 ¥35/月（250GB）与夜狸强化版 ¥95/月（500GB），协议支持 V2Ray 与 Shadowsocks，适配主流一键订阅客户端，参考优惠码为 kl888。',
      '定位边界与待核实项：快狸并非全线路纯物理专线，因此重度晚高峰办公用户建议搭配专线备用；此外，其具体节点流量倍率、不限时流量包实时上架状态与退款政策均未公开，首次体验建议从 ¥15 月猩小包入手测试本地宽带兼容性。',
    ],
    pitfall:
      'BGP 中转加专线备份架构更偏向性价比与新手入门，若你对晚高峰纯物理专线有硬性要求，下单前请先用最低档月付验证。',
    keywords: ['快狸', 'KuaiLi', '新手机场', 'BGP中转', '低门槛月付', 'kl888', '不限设备'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/airports/kuaili/',
    relatedArticleTitle: '快狸（KuaiLi）品牌档案、套餐与新手适配说明',
    relatedBrandSlug: 'kuaili',
    relatedBrandName: '快狸',
  },
  {
    id: 'faq-31',
    number: 31,
    categorySlug: 'brands-reviews',
    categoryName: '机场品牌与评测',
    question: '可信云怎么样？',
    shortAnswer:
      '根据第三方公开资料（待官方核验），可信云（Kosing）主打隐私加密与现代协议，采用 IEPL 专线架构并支持 VLESS 与 Trojan 协议，标注 110+ 节点，起步门槛为 ¥15/月或 ¥96/年。',
    details: [
      '公开资料显示的档位包括：月付小流量包 ¥15/月（60GB/月，亦提供 ¥96/年付）、基础版 ¥25/月（150GB）、标准版 ¥50/月（300GB）与专业版 ¥100/月（600GB）。资料强调其无日志与匿名支付策略，并列出参考 8 折优惠码 kxy80。',
      '待核实信息：目前具体流量倍率、同时在线设备并发上限、完整节点清单及退款政策均无公开细则（标注以官网为准或暂无公开资料）。由于支持 VLESS 协议，推荐使用 Clash Verge Rev（Mihomo）、sing-box 或新版 Shadowrocket 导入。',
    ],
    pitfall:
      '下单前请确认本地客户端版本支持 VLESS 协议，并在官网核对优惠码 kxy80 是否适用于全部套餐档位。',
    keywords: ['可信云', 'Kosing', 'VLESS协议', 'Trojan', 'IEPL专线', 'kxy80', '隐私加密'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/airports/kexinyun/',
    relatedArticleTitle: '可信云（Kosing）品牌档案、协议支持与套餐明细',
    relatedBrandSlug: 'kexinyun',
    relatedBrandName: '可信云',
  },
  {
    id: 'faq-32',
    number: 32,
    categorySlug: 'brands-reviews',
    categoryName: '机场品牌与评测',
    question: '大佬云（及瞬云等未收录品牌查询）怎么样？',
    shortAnswer:
      '本站 12 家统一核验品牌库中第 8 家为「大佬云（Dalaoyun）」，而「瞬云」目前尚未进入本站收录品牌库、暂无已核实公开档案，本站不予虚构评价；以下仅客观列出大佬云的第三方公开资料。',
    details: [
      '关于大佬云（Dalaoyun）：第三方公开资料（待官方核验）显示其采用多线 IEPL 专线结合多地 BGP 节点架构，标注 180+ 节点，支持 Shadowsocks 与 Trojan 协议及家庭多终端同时在线使用，适合 AI 工具与 4K 流媒体场景。起步档原价 ¥23/月，使用参考 7 折优惠码 dly88 后约 ¥16.1/月起。',
      '待核实字段与未收录说明：大佬云目前具体各档位月流量配额、流量倍率及退款政策均未公开（以官网结算页为准），且公开提示需谨防高仿钓鱼域名。至于用户常顺带查询的「瞬云」等未收录名称，因缺乏可溯源的公开核验档案，本站不做猜测性打分，建议查询者自行核实官方条款并严守小额月付试错原则。',
    ],
    pitfall:
      '访问大佬云请务必核对官方渠道入口谨防钓鱼站点；面对任何未在公开档案中核验的品牌（如瞬云），切勿轻信无依据的网传“极速测评”或直接购买年付。',
    keywords: ['大佬云', 'Dalaoyun', '瞬云', '未收录品牌', 'dly88', '多线IEPL', '品牌核验'],
    popular: true,
    isNew: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/airports/dalaoyun/',
    relatedArticleTitle: '大佬云（Dalaoyun）品牌档案与第三方公开资料汇总',
    relatedBrandSlug: 'dalaoyun',
    relatedBrandName: '大佬云',
  },
  {
    id: 'faq-33',
    number: 33,
    categorySlug: 'brands-reviews',
    categoryName: '机场品牌与评测',
    question: '光年梯怎么样？',
    shortAnswer:
      '根据第三方公开资料（待官方核验），光年梯（Lightyear）采用全程 IPLC 物理专线（最高 2.5Gbps），支持 VLESS、Trojan 与 Hysteria 2 协议，全节点 1x 倍率且不限设备数，但明确标注不提供退款服务。',
    details: [
      '公开资料显示其价格梯度覆盖较广：入门版 ¥18/月（110GB）、晋级版 ¥34/月（220GB）、专业版 ¥68/月（450GB）、至尊版 ¥130/月（900GB），另设年付限时套餐 ¥89/年（50GB/月，每 30 天重置）以及 ¥680/月（500GB）独享私人专线选项。参考优惠码 GNT80（8 折，资料标注可叠加长周期折扣）。',
      '适配与风险提示：因同时支持 Hysteria 2 与 VLESS 协议，非常适合熟悉 Mihomo（Clash Verge Rev/FlClash）、sing-box、Hiddify 或 Shadowrocket 的进阶用户。但由于其明确无退款政策，切忌未经本地月付实测就直接购买年付或多年付。',
    ],
    pitfall:
      '公开资料已明确标注光年梯不提供退款服务，强烈建议先买 ¥18 入门月付验证晚高峰与协议兼容性，确认无误后再考虑年付折扣。',
    keywords: ['光年梯', 'Lightyear', 'Hysteria 2', 'VLESS', 'IPLC专线', 'GNT80', '无退款提示'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/airports/guangnianti/',
    relatedArticleTitle: '光年梯（Lightyear）品牌档案、协议支持与套餐明细',
    relatedBrandSlug: 'guangnianti',
    relatedBrandName: '光年梯',
  },
  {
    id: 'faq-34',
    number: 34,
    categorySlug: 'brands-reviews',
    categoryName: '机场品牌与评测',
    question: '极连云怎么样？',
    shortAnswer:
      '根据第三方公开资料（待官方核验），极连云（JilianCloud）采用多站 BGP 中转结合全 IPLC 专线（最高 2.5Gbps），标注 150+ 节点、全节点 1x 倍率与不限设备数，同时覆盖月付、体验年付与 600GB 不限时大包。',
    details: [
      '公开资料显示其套餐形态非常齐全：月付档从基础套餐 ¥18/月（100GB）、进阶 ¥32/月（200GB）、旗舰 ¥61/月（500GB）到尊享 ¥122/月（1.0TB）；另有 ¥96/年体验年付（60GB/月）与 ¥399 一次性 600GB 不限时套餐（无限时长、不自动重置）。支持 V2Ray、Trojan、Shadowsocks，参考优惠码 JLY888。',
      '重点风险与限制：第三方公开资料明确标注极连云不接受退款服务，且特别提示福建、新疆等特殊网络区域用户在下单前需谨慎评估。建议所有新用户先用 ¥18 基础月付测试本地宽带连通性。',
    ],
    pitfall:
      '明确无退款政策，且存在特殊地区网络适配提醒；福建、新疆等地区用户以及所有首次购买者切勿直接购入 ¥399 不限时包或多年付。',
    keywords: ['极连云', 'JilianCloud', 'IPLC专线', '不限时600GB', '1x倍率', 'JLY888', '无退款'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/airports/jilianyun/',
    relatedArticleTitle: '极连云（JilianCloud）品牌档案、套餐与地区注意事项',
    relatedBrandSlug: 'jilianyun',
    relatedBrandName: '极连云',
  },
  {
    id: 'faq-35',
    number: 35,
    categorySlug: 'brands-reviews',
    categoryName: '机场品牌与评测',
    question: '云界线怎么样？',
    shortAnswer:
      '根据第三方公开资料（待官方核验），云界线（Yunjiexian）主打 IEPL 基础专线方案，标注 120+ 节点，原价 ¥22/月，使用参考 7 折优惠码 yjx888 后约 ¥15.4/月起，定位偏向轻量日常访问与低成本备用专线。',
    details: [
      '公开资料显示其支持 Shadowsocks 与 Trojan 协议，兼容 Clash Verge Rev、Mihomo、FlClash、Shadowrocket、v2rayN 等全平台通用客户端，包含美/日/新等主流地区节点，适合用于日常浏览、AI 工具接入及双机场容灾备份。',
      '待核实字段较多需留意：目前第三方资料中尚未公开云界线的具体月流量配额、节点倍率、同时在线设备数上限以及退款政策（均标注以官网为准或暂无公开资料）。因此下单前务必先在官网核对具体流量与折扣实时状态。',
    ],
    pitfall:
      '具体月流量、倍率与设备限制需注册登录后在官网实时档位中核验，新购建议坚持月付测试原则。',
    keywords: ['云界线', 'Yunjiexian', 'IEPL基础专线', '备用机场', 'yjx888', '7折优惠'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/airports/yunjiexian/',
    relatedArticleTitle: '云界线（Yunjiexian）品牌档案与公开信息汇总',
    relatedBrandSlug: 'yunjiexian',
    relatedBrandName: '云界线',
  },
  {
    id: 'faq-36',
    number: 36,
    categorySlug: 'brands-reviews',
    categoryName: '机场品牌与评测',
    question: '环球梯怎么样？',
    shortAnswer:
      '根据第三方公开资料（待官方核验），环球梯（Huanqiuti）采用 BGP 中转搭配 IEPL 专线混合架构，标注 100+ 节点，原价 ¥22/月（参考 7 折优惠码 HQ66 折后约 ¥15.4/月起），定位轻办公与新手入门。',
    details: [
      '公开资料显示其支持 Shadowsocks 与 Trojan 协议，全平台主流客户端均可直接导入订阅，主要覆盖常见热门地区节点，适合日常网页浏览、轻办公、AI 查询与常规高清视频播放。',
      '局限与待核实点：100+ 节点规模属于中等，冷门小众国家覆盖较少；同时其具体月流量配额、流量倍率、完整节点清单及退款政策目前均未公开（以官网实时档位为准）。首次尝试建议选择月付实测常用站点兼容性。',
    ],
    pitfall:
      '参考优惠码 HQ66（部分活动页标注小写 hq66）需在结算页确认是否生效；若有冷门国家原生 IP 需求，下单前请先确认官网节点列表。',
    keywords: ['环球梯', 'Huanqiuti', 'BGP中转', 'IEPL混合', '轻办公入门', 'HQ66'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/airports/huanqiuti/',
    relatedArticleTitle: '环球梯（Huanqiuti）品牌档案与公开参数一览',
    relatedBrandSlug: 'huanqiuti',
    relatedBrandName: '环球梯',
  },
  {
    id: 'faq-37',
    number: 37,
    categorySlug: 'brands-reviews',
    categoryName: '机场品牌与评测',
    question: '闪电鼠、榴莲云和神行加速有哪些需要了解的资料？',
    shortAnswer:
      '三家均已收录于本站统一品牌库，目前资料来源均为第三方公开信息（待官方核验），均支持 Shadowsocks/Trojan 协议与 7 折参考优惠码，差异主要在架构侧重：闪电鼠主打 IEPL 双入口冗余、榴莲云主打 IPLC/IEPL 地区均衡、神行加速侧重移动端 IEPL 智能选路。',
    details: [
      '1）闪电鼠（档案 /airports/shandianshu/）：采用 IEPL 双入口专线冗余架构降低单点故障风险，标注 110+ 节点，原价 ¥22/月、参考优惠码 sd88（7 折约 ¥15.4/月起），定位日常办公与 4K 流媒体主线。2）榴莲云（档案 /airports/liulianyun/）：采用 IPLC/IEPL 组合专线，标注 120+ 节点且地区分布均衡，原价 ¥24/月、参考优惠码 ll88（7 折约 ¥16.8/月起）；需特别留意其公开注册入口为 HTTP 链接，注册时切勿复用其他重要网站密码。',
      '3）神行加速（档案 /airports/shenxing-jiasu/）：采用 IEPL 智能选路优化，针对手机/平板蜂窝网络与 Wi-Fi 频繁切换做了衔接优化，标注 100+ 节点（冷门地区覆盖有限），原价 ¥23/月、参考优惠码 sx0077（7 折约 ¥16.1/月起）。共同待核实字段：三家目前的具体月流量档位、节点倍率与退款政策均暂无公开细则（以官网实时结算页为准），建议均先月付实测。',
    ],
    pitfall:
      '三家品牌的具体流量配额、倍率与退款条款均需在官网实时核验；其中访问榴莲云 HTTP 注册入口时务必使用独立密码并核对浏览器地址栏。',
    keywords: ['闪电鼠', '榴莲云', '神行加速', 'IEPL双入口', '移动端优化', '品牌汇总', '待核验字段'],
    isNew: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/airports/',
    relatedArticleTitle: '本站收录 12 家机场品牌统一档案库与对比总览',
    secondaryArticleUrl: '/airports/shandianshu/',
    secondaryArticleTitle: '查看闪电鼠独立品牌档案',
    relatedBrandSlug: 'shandianshu',
    relatedBrandName: '闪电鼠 / 榴莲云 / 神行加速',
  },
];
