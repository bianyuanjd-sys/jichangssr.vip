import type { FaqItem } from './types';

export const faqItemsPart2: FaqItem[] = [
  // =========================================================================
  // Category D: SSR 与订阅 (faq-38 to faq-49)
  // =========================================================================
  {
    id: 'faq-38',
    number: 38,
    categorySlug: 'ssr-subscription',
    categoryName: 'SSR 与订阅',
    question: 'SSR订阅如何导入？',
    shortAnswer:
      'SSR 订阅通常是一段返回 Base64 编码节点列表的 HTTPS 链接，复制到支持 SSR 协议的客户端订阅管理界面并触发更新即可批量拉取全部节点。',
    details: [
      '传统 SSR（ShadowsocksR）订阅接口在响应体中返回经过 Base64 编码的多行 ssr:// 链接，客户端解码后自动生成服务器分组。',
      '部分现代机场已停用纯 SSR 协议，即使后台仍保留「通用订阅」或「SSR 订阅」按钮，实际下发的也可能是 SS/VMess/Trojan 混合列表，因此建议优先使用兼容多协议的现代客户端导入。',
    ],
    steps: [
      '登录机场用户面板，找到「一键订阅」区域，点击复制通用订阅或 SSR 订阅链接（注意不要多复制空格或换行）。',
      '打开支持 SSR 的客户端（如 ShadowsocksR-Windows、v2rayN、Shadowrocket 或 Clash Verge Rev），进入「订阅设置」或「配置」页面。',
      '新建一条订阅记录，粘贴链接并填写自定义分组名称，保存后点击「更新订阅（不通过代理）」拉取节点列表。',
      '更新完成后查看节点数是否大于 0，选中延迟较低的节点并开启系统代理或规则模式进行连通性验证。',
    ],
    pitfall:
      '切勿直接在浏览器打开订阅链接并把网页上的乱码字符串当成单个节点导入；若浏览器能打开但客户端拉取失败，多为系统时间偏差或 TLS 版本过旧导致。',
    keywords: ['SSR订阅', '订阅导入', 'ShadowsocksR', 'Base64', '通用订阅', '节点导入', 'ssr链接'],
    popular: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/articles/ssr-subscription-guide/',
    relatedArticleTitle: 'SSR 订阅导入与客户端使用完整指南',
    secondaryArticleUrl: '/knowledge/clients/ssr-client-tutorial/',
    secondaryArticleTitle: 'SSR 客户端下载与基础配置教程',
  },
  {
    id: 'faq-39',
    number: 39,
    categorySlug: 'ssr-subscription',
    categoryName: 'SSR 与订阅',
    question: 'SSR客户端有哪些？',
    shortAnswer:
      '早期专用客户端包括 ShadowsocksR-Windows、ShadowsocksX-NG-R8 与 SSR Android，但均已停止维护；目前更推荐使用兼容 SSR 及现代协议的 Clash Verge Rev、v2rayN 或 Shadowrocket。',
    details: [
      '原生 SSR 客户端（如 C# 版 ShadowsocksR、macOS 版 ShadowsocksX-NG-R8）停更多年，缺乏对 VLESS、Hysteria2、Trojan 和现代 TLS 指纹伪装的支持，且在 Windows 11 与新版 macOS 上易出现兼容或安全告警。',
      '跨平台多协议客户端（Windows/macOS/Linux 用 Clash Verge Rev 或 v2rayN，iOS 用 Shadowrocket/Stash，Android 用 FlClash/v2rayNG）既可解析旧式 SSR 节点，也能无缝过渡到主流协议。',
    ],
    steps: [
      '先在机场面板确认套餐实际提供的协议类型（纯 SSR 还是 SS/Trojan/VMess/VLESS 混合）。',
      '桌面端优先安装 Clash Verge Rev（基于 Mihomo 内核）或 v2rayN，移动端 iOS 选择 Shadowrocket，Android 选择 FlClash 或 v2rayNG。',
      '仅在必须对接遗留 SSR 混淆参数（如 auth_aes128_md5、tls1.2_ticket_auth）且新客户端报错时，再考虑回退旧版客户端。',
    ],
    pitfall:
      '搜索引擎前排常出现冒充「SSR 官网」的打包下载站，可能夹带广告或木马；务必从 GitHub 官方 Release 仓库或 App Store 正版渠道获取客户端。',
    keywords: ['SSR客户端', 'ShadowsocksR', 'Clash Verge Rev', 'v2rayN', 'Shadowrocket', 'FlClash', '代理软件'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/clients/ssr-client-tutorial/',
    relatedArticleTitle: 'SSR 客户端选型与历史演进说明',
    secondaryArticleUrl: '/knowledge/clients/client-subscription-compatibility/',
    secondaryArticleTitle: '各平台代理客户端与订阅格式兼容对照表',
  },
  {
    id: 'faq-40',
    number: 40,
    categorySlug: 'ssr-subscription',
    categoryName: 'SSR 与订阅',
    question: 'Clash订阅如何获取？',
    shortAnswer:
      '登录机场后台仪表盘，在「一键订阅」或「快捷导入」栏复制专用的 Clash 订阅地址（返回 YAML 格式配置），或点击「一键导入 Clash」拉起本地客户端。',
    details: [
      'Clash 订阅与通用订阅的区别在于后端会根据请求头（User-Agent）或 URL 参数（如 ?flag=clash、?flag=meta）直接下发包含 proxies、proxy-groups 与 rules 的完整 YAML 文件。',
      '如果机场面板仅提供通用订阅或 V2Ray 订阅，未单独列出 Clash 链接，客户端（如 Clash Verge Rev）通常会在拉取时自动携带 clash.meta UA 触发后端适配，或需借助可信订阅转换服务转为 YAML。',
    ],
    steps: [
      '进入机场官网个人中心，找到「我的订阅」或「仪表盘」中的订阅操作区。',
      '优先点击「复制 Clash 订阅链接」；若页面提供「导入到 Clash Verge / Mihomo」按钮，也可直接点击触发协议唤起。',
      '粘贴链接到客户端的「订阅 / Profiles」输入框并下载，确认生成的配置文件中包含完整的节点组与分流规则。',
    ],
    pitfall:
      '不要将机场订阅链接泄露给他人或粘贴到来源不明的公共在线转换网站，链接中包含你的账号 Token，泄露后可能导致流量被盗刷或触发多设备风控封禁。',
    keywords: ['Clash订阅', '获取订阅', 'YAML', '一键导入', 'Clash Verge', '机场后台', 'Mihomo订阅'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/clients/clash-verge-rev-subscription/',
    relatedArticleTitle: 'Clash Verge Rev 获取与导入订阅教程',
    secondaryArticleUrl: '/knowledge/subscribe/subscription-vs-config-file/',
    secondaryArticleTitle: '订阅链接与本地 YAML 配置文件的区别',
  },
  {
    id: 'faq-41',
    number: 41,
    categorySlug: 'ssr-subscription',
    categoryName: 'SSR 与订阅',
    question: '订阅链接失效怎么办？',
    shortAnswer:
      '订阅链接失效通常由套餐过期、流量耗尽、后端重置 Token 或订阅域名被屏蔽引起，应先登录机场面板核对套餐状态并重新复制最新订阅地址。',
    details: [
      '当机场更换主域名、迁移面板程序（如从 SSPanel 迁移至 V2Board/Xboard）或遭遇域名污染时，旧的订阅 URL 会返回 404、403 或连接超时，此时面板内通常会提供新的备用订阅域名。',
      '若你在后台点击过「重置订阅信息」或账号因共享异常触发风控，旧 Token 会立即作废，所有已导入该链接的设备都必须替换为新链接。',
    ],
    steps: [
      '打开机场最新可用官网（可通过官方公告频道或邮箱通知获取防失联地址），检查套餐有效期与剩余流量。',
      '在面板中复制最新的订阅链接，或尝试切换「备用订阅域名」后重新粘贴到客户端。',
      '如确认链接本身已泄露或被异常刷新，先在后台执行「重置订阅链接」，再为各设备重新导入。',
      '若直连无法拉取新订阅，可先用手机热点或临时可用节点开启代理，再在客户端勾选「通过代理更新订阅」。',
    ],
    pitfall:
      '部分用户在重置订阅链接后忘了删除客户端里的旧配置条目，导致仍在使用已作废的缓存节点，建议删除旧 Profile 后重新导入。',
    keywords: ['订阅失效', '链接失效', '重置订阅', 'Token失效', '备用域名', '403错误', '404错误'],
    popular: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/troubleshooting/subscription-update-failed/',
    relatedArticleTitle: '机场订阅失效与无法更新排查指南',
  },
  {
    id: 'faq-42',
    number: 42,
    categorySlug: 'ssr-subscription',
    categoryName: 'SSR 与订阅',
    question: '订阅更新失败怎么办？',
    shortAnswer:
      '订阅更新失败多源于本地代理冲突、订阅域名被 DNS 污染、客户端 UA 不被识别或系统时间误差过大，可按「关代理直连 -> 走代理更新 -> 检查 UA 与日志」顺序排查。',
    details: [
      '当旧节点已全部失效而系统代理仍处于开启状态时，客户端尝试通过失效代理去请求订阅接口会形成死循环，直接报 timeout 或 connection refused。',
      '某些机场启用了 Cloudflare 防护或限制了 User-Agent，若客户端默认 UA 被拦截，或者返回的 YAML 存在缩进与字段语法错误（如旧版 Clash 不认识 reality-opts），更新过程也会失败。',
    ],
    steps: [
      '先关闭客户端的「系统代理」与「TUN 模式」，尝试直连重新拉取订阅；若直连超时，再临时切换一个可用节点并启用「使用代理更新」。',
      '复制订阅链接到浏览器无痕窗口访问，观察返回状态码：若能下载文件，说明网络通畅，问题多在客户端配置解析或 UA 设置。',
      '在 Clash Verge Rev 的订阅编辑页将 User-Agent 调整为 clash.meta 或 clash-verge，并核对系统时间是否与网络时间自动同步。',
      '打开客户端日志面板查看具体报错（如 TLS handshake timeout、yaml unmarshal error），针对性升级内核版本或联系机场工单。',
    ],
    pitfall:
      '使用已停更的旧版 Clash for Windows 导入包含 VLESS Reality 或 Hysteria2 节点的新订阅时，会直接触发 YAML 解析失败，必须升级至基于 Mihomo 内核的客户端。',
    keywords: ['订阅更新失败', '拉取失败', 'YAML报错', 'User-Agent', '超时', 'Clash更新失败', '订阅报错'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/troubleshooting/subscription-update-failed/',
    relatedArticleTitle: '订阅更新失败常见报错与修复步骤',
    secondaryArticleUrl: '/knowledge/subscribe/how-to-update-subscription/',
    secondaryArticleTitle: '手动与自动更新机场订阅的标准流程',
  },
  {
    id: 'faq-43',
    number: 43,
    categorySlug: 'ssr-subscription',
    categoryName: 'SSR 与订阅',
    question: '一个订阅能否在多个设备使用？',
    shortAnswer:
      '可以，但能否同时在线取决于机场套餐的「同时在线设备数（IP 限制）」规则；多数机场支持手机、电脑、平板导入同一条订阅，但通常禁止跨人共享。',
    details: [
      '机场对多设备的限制常见分为两种：一是「限制同时在线 IP 数」（如 2~5 个），同一 Wi-Fi 出口下多台设备通常计为 1 个 IP，切换蜂窝网络则增加 1 个 IP；二是「不限设备数」，但仍通过账号审计限制多人合租。',
      '各设备独立保存同一条订阅链接后，所有设备共享同一个月度总流量池，某台设备后台跑大流量下载或 BT 会直接消耗全部设备的可用额度。',
    ],
    steps: [
      '购买前在套餐详情页确认「在线设备限制」或「IP 数量限制」以及是否允许家庭内多终端使用。',
      '将同一条订阅链接分别导入手机、电脑、平板的对应客户端，无需为不同设备重复购买。',
      '若遇到多设备同时连接后频繁掉线，检查是否超出 IP 上限，并关闭闲置设备的后台常驻代理。',
    ],
    pitfall:
      '「不限设备数」并不等于允许公开分享或多人合租；机场后端会通过异常地理位置跳变、高频并发连接数与多 UA 订阅拉取日志识别共享行为并触发封号。',
    keywords: ['多设备', '同时在线', 'IP限制', '不限设备', '账号共享', '手机电脑共用', '订阅共享'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/airport/what-is-airport-subscription/',
    relatedArticleTitle: '机场订阅原理、设备限制与多端使用说明',
  },
  {
    id: 'faq-44',
    number: 44,
    categorySlug: 'ssr-subscription',
    categoryName: 'SSR 与订阅',
    question: '机场订阅支持哪些客户端？',
    shortAnswer:
      '主流机场面板普遍支持 Clash（Mihomo）、Shadowrocket、Sing-box、v2rayN/v2rayNG、Stash、Surge 与 Quantumult X 等客户端，具体取决于面板适配与内核协议支持度。',
    details: [
      '现代机场后端（如 V2Board、Xboard、SSPanel-UIM）会依据客户端请求订阅时携带的 User-Agent 自动下发对应格式：Mihomo/Clash 系返回 YAML，Sing-box 返回 JSON，Shadowrocket 与 v2rayN 返回 Base64 节点列表。',
      '如果机场节点采用了 Hysteria2、TUIC、VLESS Reality 或 AnyTLS 等较新协议，只有支持这些协议的现代内核（Mihomo、Sing-box、新版 Shadowrocket/Surge/Stash）才能正常识别并连接。',
    ],
    steps: [
      '按操作系统选择主流维护中客户端：Windows/macOS/Linux 优先 Clash Verge Rev、FlClash 或 v2rayN；iOS 优先 Shadowrocket、Stash 或 Surge；Android 优先 FlClash、Clash Meta for Android 或 v2rayNG。',
      '在机场后台核对「支持的客户端」列表，优先复制与客户端对应的专用订阅格式。',
      '若客户端较冷门且面板未原生适配，可使用通用订阅或自建 Sub-Store 进行格式转换。',
    ],
    pitfall:
      '客户端能否使用不仅看订阅格式能否导入，更取决于底层内核是否支持机场所使用的传输协议；例如旧版 Clash Premium 内核无法解析 VLESS 与 Hysteria2 节点。',
    keywords: ['支持客户端', '客户端兼容', 'Clash', 'Shadowrocket', 'Sing-box', 'v2rayN', 'Quantumult X'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/clients/client-subscription-compatibility/',
    relatedArticleTitle: '主流代理客户端与机场订阅格式兼容性总览',
  },
  {
    id: 'faq-45',
    number: 45,
    categorySlug: 'ssr-subscription',
    categoryName: 'SSR 与订阅',
    question: '订阅链接和配置文件有什么区别？',
    shortAnswer:
      '订阅链接是一个动态远程 URL，客户端定期向它拉取最新节点与规则；配置文件则是已下载到本地的静态文件（如 .yaml 或 .json），不会随机场节点变更而自动更新。',
    details: [
      '当你把订阅链接填入客户端时，客户端本质上是向该 URL 发起 HTTP GET 请求，把服务端实时生成的内容保存为一份本地配置文件，并记录来源 URL 以便后续定时同步。',
      '手动导入本地配置文件适合自定义复杂分流规则或离线环境，但一旦机场更换入口 IP、调整端口或增删节点，本地静态文件就会迅速失联，必须重新下载或改用订阅链接。',
    ],
    steps: [
      '日常使用一律优先导入「订阅链接」并开启自动更新间隔（如每 24 小时同步一次）。',
      '若需要自定义规则（如指定某域名直连或走特定地区节点），在 Clash Verge Rev 中应使用「覆写（Script / Merge）」功能叠加在订阅上，而不是直接修改缓存后的 YAML 文件。',
    ],
    pitfall:
      '直接手改客户端里由订阅生成的配置文件，在下一次点击更新订阅时会被服务端下发的新文件完全覆盖，导致自定义规则全部丢失。',
    keywords: ['订阅链接', '配置文件', 'YAML', '本地配置', '自动更新', '覆写规则', 'Profile'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/subscribe/subscription-vs-config-file/',
    relatedArticleTitle: '订阅链接与本地配置文件的核心区别与用法',
  },
  {
    id: 'faq-46',
    number: 46,
    categorySlug: 'ssr-subscription',
    categoryName: 'SSR 与订阅',
    question: '订阅转换是什么意思？',
    shortAnswer:
      '订阅转换是指通过转换后端（如 subconverter 或 Sub-Store）把一种格式的订阅（如通用 Base64）实时解析并重新组装为另一种客户端所需的配置格式（如 Clash YAML、Sing-box JSON 或 Surge 配置）。',
    details: [
      '除了格式转译，订阅转换还常用于套用第三方分流规则集（如 ACL4SSR）、按正则过滤无用节点、批量重命名节点，或将多个机场的订阅合并为一份统一配置。',
      '公共在线订阅转换站会经手你的完整订阅链接与节点凭据，如果站点由不可信第三方运营，存在记录 Token、窃取流量甚至下发恶意分流规则（劫持特定域名）的安全隐患。',
    ],
    steps: [
      '优先使用机场原生提供的目标客户端订阅链接，能原生导入就尽量不做第三方转换。',
      '确有合并订阅或自定义规则需求时，优先选择本地运行的 Sub-Store（Docker/桌面端）或自建 subconverter 实例。',
      '转换完成后抽查生成的 YAML/JSON 中的 rules 字段，确认没有夹带不明重定向或劫持规则。',
    ],
    pitfall:
      '部分老旧公共 subconverter 后端不支持 VLESS Reality、Hysteria2 等新协议，转换后会静默丢弃这些节点，造成「转换后节点数量大幅缩水或为空」。',
    keywords: ['订阅转换', 'subconverter', 'Sub-Store', 'ACL4SSR', '格式转换', '合并订阅', '订阅安全'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/subscribe/what-is-subscription-converter/',
    relatedArticleTitle: '订阅转换原理解析与安全避坑建议',
  },
  {
    id: 'faq-47',
    number: 47,
    categorySlug: 'ssr-subscription',
    categoryName: 'SSR 与订阅',
    question: '节点如何手动更新？',
    shortAnswer:
      '机场节点信息通过订阅托管，只需在客户端的「订阅 / 配置」列表中点击对应条目的刷新图标，即可手动重新拉取最新的节点列表、入口 IP 与端口参数。',
    details: [
      '机场在日常运维中会频繁更换中转入口 IP、调整落地端口或临时下线维护节点，自动更新周期（通常 12~24 小时）往往滞后于故障切换，此时手动刷新订阅是最快的恢复手段。',
      '不同客户端刷新入口略有差异：Clash Verge Rev 在「订阅」卡片右上角点击刷新；v2rayN 在顶部菜单选择「订阅分组 -> 更新当前订阅」；Shadowrocket 在订阅条目上左滑选择「更新」。',
    ],
    steps: [
      '确认当前设备能够正常联网，若机场订阅域名需要代理才能访问，先在客户端设置中勾选「通过代理更新」。',
      '定位到客户端的订阅管理界面，点击对应机场配置的「更新 / 刷新」按钮。',
      '观察更新时间与剩余流量提示是否刷新，更新完成后对节点组执行一次延迟测试以确认新节点可用。',
    ],
    pitfall:
      '不要在短时间内高频连续点击更新订阅，部分机场面板设有 API 速率限制（Rate Limit），高频请求会触发 429 限流导致暂时无法拉取。',
    keywords: ['手动更新', '更新节点', '刷新订阅', '同步节点', '节点维护', '429限流'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/subscribe/how-to-update-subscription/',
    relatedArticleTitle: '各主流客户端手动与自动更新节点步骤',
  },
  {
    id: 'faq-48',
    number: 48,
    categorySlug: 'ssr-subscription',
    categoryName: 'SSR 与订阅',
    question: '机场订阅为什么显示空节点？',
    shortAnswer:
      '订阅导入成功但节点列表为空，常见原因包括套餐到期或流量用尽、客户端内核不支持当前协议导致节点被过滤、订阅转换后端不兼容新协议，或机场后端节点全量维护中。',
    details: [
      '许多机场在套餐过期或流量归零后并不会让订阅链接直接 404，而是仍返回一份合法的配置框架，但里面仅保留 1~2 条写着「套餐已到期」的占位提示节点，或干脆返回空 proxies 数组。',
      '另一种高频场景是客户端版本过旧：例如机场已全面切换至 VLESS Reality 或 Hysteria2，而旧客户端在解析时自动跳过无法识别的协议字段，最终在界面上呈现为空列表。',
    ],
    steps: [
      '登录机场官网核对套餐状态、到期时间与剩余流量，确认账号未被限流或停用。',
      '在浏览器中打开订阅链接（或下载到本地用记事本查看），检查返回内容是否真的包含节点信息，还是仅返回了错误提示 HTML/JSON。',
      '核对客户端与内核版本，升级至最新版 Clash Verge Rev（Mihomo 内核）或最新版 Shadowrocket 后重新导入。',
      '如果使用了第三方订阅转换，暂时去掉转换直接导入原链，排查是否为转换后端丢弃了新协议节点。',
    ],
    pitfall:
      '若浏览器访问订阅链接返回的是 Cloudflare 五秒盾验证页或登录页 HTML，客户端会把它当成无效数据解析出 0 个节点，此时需切换机场提供的免验证订阅域名。',
    keywords: ['空节点', '节点为空', '0节点', '导入无节点', '协议不兼容', '套餐过期', '订阅异常'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/troubleshooting/subscription-update-failed/',
    relatedArticleTitle: '订阅显示空节点与解析异常排查手册',
  },
  {
    id: 'faq-49',
    number: 49,
    categorySlug: 'ssr-subscription',
    categoryName: 'SSR 与订阅',
    question: '机场订阅如何检查有效性？',
    shortAnswer:
      '判断一条机场订阅是否有效，可从「HTTP 响应状态与内容结构」「套餐流量 Header 信息」「节点真实连通性测试」三个层面逐项验证。',
    details: [
      '正常的订阅接口应返回 HTTP 200 状态码，并在响应头中附带 subscription-userinfo 字段（记录 upload、download、total、expire 时间戳），客户端据此展示剩余流量与到期日。',
      '仅能拉取到节点列表并不代表节点可用，仍需在客户端执行 URL Test（HTTP 真实请求测速，而非单纯 ICMP Ping），确认能正常完成 TLS 握手并返回 204 状态码。',
    ],
    steps: [
      '在客户端更新订阅，检查订阅卡片是否正常显示剩余流量、到期时间及合理的节点数量。',
      '在代理页面点击「延迟测试（URL Test）」，观察多数地区节点是否返回有效毫秒数而非全部 Timeout。',
      '选中一个低延迟节点，开启规则模式后访问目标站点（如 Google 或 IP 检测站），验证网页加载与出口 IP 归属地均正常。',
    ],
    pitfall:
      '不要把订阅链接粘贴到陌生在线「节点检测工具」去验活，这类工具会直接获取你的完整订阅凭证，极易导致账号被盗刷。',
    keywords: ['检查有效性', '订阅验活', 'subscription-userinfo', 'URL Test', '延迟测试', '订阅诊断'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/airport/what-is-airport-subscription/',
    relatedArticleTitle: '机场订阅结构解析与有效性验证方法',
  },

  // =========================================================================
  // Category E: Clash 与 Mihomo (faq-50 to faq-61)
  // =========================================================================
  {
    id: 'faq-50',
    number: 50,
    categorySlug: 'clash-mihomo',
    categoryName: 'Clash 与 Mihomo',
    question: 'Clash Verge Rev如何导入订阅？',
    shortAnswer:
      '打开 Clash Verge Rev，进入左侧「订阅（Profiles）」栏，将机场复制的 Clash 订阅链接粘贴到顶部输入框并点击「导入」，选中该配置后开启「系统代理」即可使用。',
    details: [
      'Clash Verge Rev 内置 Mihomo（原 Clash.Meta）内核，支持直接解析标准 Clash YAML、Base64 通用订阅及 VLESS/Hysteria2/TUIC 等现代协议，通常无需额外转换。',
      '导入成功后务必单击新生成的订阅卡片使其处于高亮激活状态，否则内核仍会运行默认的空配置，导致开启代理后无法上网。',
    ],
    steps: [
      '从机场后台复制 Clash 订阅链接（以 https:// 开头）。',
      '打开 Clash Verge Rev，点击左侧菜单的「订阅」，在顶部输入框粘贴链接并点击「导入」。',
      '等待提示导入成功后，单击该订阅卡片将其设为当前激活配置（卡片左侧会出现高亮标记）。',
      '切换到「设置」页面打开「系统代理」开关，再进入「代理」页面选择「规则」模式并测速挑选合适节点。',
    ],
    pitfall:
      '若导入时提示连接超时或证书错误，先检查电脑是否还开着其他代理软件（如旧版 Clash、v2rayN 或公司 VPN）造成端口冲突，关闭后再重试。',
    keywords: ['Clash Verge Rev', '导入订阅', 'Profiles', '系统代理', 'Mihomo', 'Clash教程', '激活配置'],
    popular: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/clients/clash-verge-rev-subscription/',
    relatedArticleTitle: 'Clash Verge Rev 订阅导入与首次配置图解',
  },
  {
    id: 'faq-51',
    number: 51,
    categorySlug: 'clash-mihomo',
    categoryName: 'Clash 与 Mihomo',
    question: 'Mihomo是什么？',
    shortAnswer:
      'Mihomo 是原 Clash.Meta 开源代理内核改名后的新名称，是目前 Clash 生态事实上的主流底层引擎，负责协议解析、规则分流、Fake-IP DNS 与 TUN 虚拟网卡转发。',
    details: [
      '在原版 Clash 与 Clash Premium 停止维护并删库后，社区基于 Clash.Meta 继续演进并更名为 Mihomo。它本身是一个命令行无界面内核，供 Clash Verge Rev、FlClash、Mihomo Party、Stash 等图形界面客户端调用。',
      '相比早期 Clash 内核，Mihomo 完整支持 VLESS（含 Reality）、Hysteria2、TUIC、WireGuard、Sniffer 域名嗅探、GeoSite/GeoIP 规则集（MRS 二进制格式）等现代特性，性能与协议兼容性显著提升。',
    ],
    steps: [
      '普通用户无需单独折腾 Mihomo 命令行程序，直接安装内置 Mihomo 内核的桌面或移动端 GUI 客户端即可。',
      '在 Clash Verge Rev 的「设置 -> 内核版本」中可随时查看当前运行的 Mihomo 版本，并支持一键切换稳定版或 Alpha 测试版。',
    ],
    pitfall:
      '不要混淆「内核」与「客户端」：Clash Verge Rev 是外壳界面，Mihomo 是干活的内核；遇到新协议连不上时，往往升级 Mihomo 内核即可解决。',
    keywords: ['Mihomo', 'Clash.Meta', '代理内核', 'Clash Verge Rev', 'VLESS Reality', 'Hysteria2', 'MRS规则'],
    isNew: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/clients/mihomo-core-basics/',
    relatedArticleTitle: 'Mihomo（Clash.Meta）内核特性与生态详解',
  },
  {
    id: 'faq-52',
    number: 52,
    categorySlug: 'clash-mihomo',
    categoryName: 'Clash 与 Mihomo',
    question: 'TUN模式有什么作用？',
    shortAnswer:
      'TUN 模式会在操作系统中创建一个虚拟网络接口（虚拟网卡），在网络层（L3）接管全系统的 TCP 与 UDP 流量，解决部分软件不遵循系统代理设置的问题。',
    details: [
      '命令行工具（Git、npm、curl、Python pip）、WSL2、Docker、部分桌面客户端及联机游戏往往无视 Windows/macOS 的 HTTP 系统代理配置；开启 TUN 后，这些应用的流量会被操作系统路由表直接送入 Mihomo 内核分流。',
      '此外，TUN 模式原生支持 UDP 流量转发（例如游戏加速、QUIC/HTTP3、语音通话与 DNS 查询），而传统系统代理主要只覆盖 HTTP/HTTPS 请求。',
    ],
    steps: [
      '在 Clash Verge Rev 中先进入「设置 -> 服务模式（Service Mode）」，点击安装并授权管理员权限。',
      '服务模式显示已启动后，打开「TUN 模式（虚拟网卡模式）」开关，此时系统网络适配器中会出现名为 Meta 或 Mihomo 的虚拟网卡。',
      '配合「规则模式」使用时，国内直连流量仍会走物理网卡直出，无需担心国内软件全部绕道代理。',
    ],
    pitfall:
      '同时开启 TUN 模式与其他 VPN 客户端（如企业 SSL VPN、游戏加速器）极易引发路由表冲突导致整机断网；使用企业 VPN 时请先关闭 TUN。',
    keywords: ['TUN模式', '虚拟网卡', 'Service Mode', 'UDP转发', '命令行代理', '游戏代理', '透明代理'],
    popular: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/subscribe/tun-mode-vs-system-proxy/',
    relatedArticleTitle: 'TUN 模式与系统代理（System Proxy）深度对比',
  },
  {
    id: 'faq-53',
    number: 53,
    categorySlug: 'clash-mihomo',
    categoryName: 'Clash 与 Mihomo',
    question: 'System Proxy是什么？',
    shortAnswer:
      'System Proxy（系统代理）是客户端自动修改操作系统 HTTP/SOCKS 代理地址（常见为 127.0.0.1:7897），让浏览器等遵循系统网络设置的应用通过本地端口转发流量。',
    details: [
      '系统代理工作在应用层，不需要管理员权限，也不改动系统底层路由表，对系统侵入性最小、资源占用更低，非常适合日常网页浏览与常规办公软件。',
      '它的局限在于「自愿遵守」：如果某个终端工具、UWP 应用或桌面软件没有读取系统的代理环境变量，其流量就会绕过 Clash 直接走本地宽带。',
    ],
    steps: [
      '导入并激活订阅后，在 Clash Verge Rev 首页或设置中打开「系统代理」开关。',
      '可在 Windows「设置 -> 网络和 Internet -> 代理」中确认手动代理服务器已自动指向 127.0.0.1 及对应混合端口。',
      '若发现命令行或特定软件未走代理，可为其单独配置 HTTP_PROXY 环境变量，或直接改用 TUN 模式。',
    ],
    pitfall:
      '如果异常强杀 Clash 进程（如直接任务管理器结束进程），系统代理开关可能残留未关闭，导致浏览器提示「代理服务器拒绝连接」；重新打开再正常退出客户端，或在系统设置中关闭手动代理即可恢复。',
    keywords: ['System Proxy', '系统代理', '127.0.0.1', '混合端口', '浏览器代理', '代理拒绝连接'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/subscribe/tun-mode-vs-system-proxy/',
    relatedArticleTitle: 'System Proxy 原理及与 TUN 模式的选择建议',
  },
  {
    id: 'faq-54',
    number: 54,
    categorySlug: 'clash-mihomo',
    categoryName: 'Clash 与 Mihomo',
    question: 'Clash规则模式是什么？',
    shortAnswer:
      '规则模式（Rule）是 Clash 最核心的分流工作方式：内核依据配置文件中的 rules 列表按顺序匹配目标域名、IP 或 GeoSite 规则集，决定每条连接走直连（DIRECT）、代理节点还是拦截（REJECT）。',
    details: [
      '与「全局模式（Global，所有流量统统走代理，导致国内网站变慢且浪费流量）」和「直连模式（Direct，完全不代理）」不同，规则模式能实现国内站点直连、海外与流媒体站点按地区精准分流。',
      '例如，你可以让日常浏览走自动测速节点、OpenAI/Claude 固定走美国或日本节点、国内网银与视频站走 DIRECT、已知广告域名走 REJECT，全部在同一套规则下自动完成。',
    ],
    steps: [
      '在 Clash Verge Rev 顶部或「代理」页面将运行模式切换为「规则（Rule）」。',
      '在代理分组中分别为「节点选择」「流媒体」「AI 服务」等策略组挑选合适的目标节点。',
      '在「连接（Connections）」面板中观察实时请求命中的规则名称，确认国内外分流符合预期。',
    ],
    pitfall:
      '规则是自上而下「首次命中即生效」的；如果在覆写中把自定义规则追加到了 MATCH（兜底规则）之后，该条规则将永远不会被触发，必须插入到规则列表顶部。',
    keywords: ['规则模式', 'Rule模式', '分流规则', '全局模式', 'DIRECT', 'MATCH', '策略组'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/subscribe/what-are-proxy-rules/',
    relatedArticleTitle: 'Clash 规则模式与分流策略入门教程',
  },
  {
    id: 'faq-55',
    number: 55,
    categorySlug: 'clash-mihomo',
    categoryName: 'Clash 与 Mihomo',
    question: 'Clash配置文件如何更新？',
    shortAnswer:
      '在 Clash 客户端的「订阅（Profiles）」界面点击目标配置右侧的刷新按钮即可手动更新，也可在配置编辑弹窗中设置定时自动更新间隔（如每 1440 分钟一次）。',
    details: [
      '更新配置文件时，客户端会重新向订阅 URL 请求最新 YAML 并校验语法；若校验通过则热重载 Mihomo 内核，整个过程通常在 1~2 秒内完成，无需重启软件。',
      '如果你通过「全局扩展覆写配置」或「全局扩展脚本」定制了个人规则，订阅更新后这些覆写会自动重新合并到新配置上，不会丢失自定义项。',
    ],
    steps: [
      '进入「订阅」页面，右键点击当前使用的配置卡片，选择「编辑信息」。',
      '在「更新间隔（分钟）」中填入 720 或 1440（即 12 或 24 小时），勾选自动更新并保存。',
      '平时遇到机场公告更换入口或新增节点时，直接点击卡片上的刷新图标立即触发一次热更新。',
    ],
    pitfall:
      '切勿把自动更新间隔设得过短（例如几分钟一次），否则不仅频繁触发内核重载导致长连接（SSH、视频会议）闪断，还可能被机场防火墙判定为异常爬虫请求。',
    keywords: ['更新配置', 'Clash配置', '自动更新', '热重载', 'YAML更新', '覆写脚本'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/subscribe/how-to-update-subscription/',
    relatedArticleTitle: 'Clash 配置文件手动刷新与自动更新设置指南',
  },
  {
    id: 'faq-56',
    number: 56,
    categorySlug: 'clash-mihomo',
    categoryName: 'Clash 与 Mihomo',
    question: 'Clash Verge Rev无法启动怎么办？',
    shortAnswer:
      'Clash Verge Rev 无法启动常见原因包括：杀毒软件误杀 mihomo 内核、7897/9097 端口被占用、Windows 缺少 WebView2 运行时，或损坏的配置文件导致内核启动即崩溃。',
    details: [
      'Clash Verge Rev 采用 Tauri 框架构建，Windows 端依赖 Microsoft Edge WebView2 渲染界面；如果系统精简版移除了 WebView2，双击图标后往往无窗口弹出或闪退。',
      '另一类常见故障是本地数据目录中的 config.yaml 或 verge.yaml 存在非法语法，或 Windows Defender 将核心可执行文件 mihomo.exe 隔离，导致主程序拉起内核失败。',
    ],
    steps: [
      '打开任务管理器检查是否已有残留的 clash-verge 或 mihomo 进程，全部结束后右键以管理员身份重新启动。',
      '检查 Windows 安全中心「保护历史记录」或第三方杀软隔离区，若发现 mihomo.exe 被拦截，将其恢复并把安装目录加入排除项。',
      '在 Windows 上确认已安装最新版 Microsoft Edge WebView2 Runtime（微软官网免费下载）。',
      '若仍闪退，备份并移走配置目录（Windows 位于 %APPDATA%\\io.github.clash-verge-rev.clash-verge-rev），让程序以干净状态重建配置。',
    ],
    pitfall:
      'macOS 用户若遇到「已损坏，无法打开」提示，多为未经过苹果公证触发 Gatekeeper 拦截，并非文件真的损坏，可在终端执行 xattr -cr 清除隔离属性后重新打开。',
    keywords: ['无法启动', 'Clash闪退', 'WebView2', '杀软误报', '端口占用', 'mihomo报错', '打不开'],
    isNew: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/troubleshooting/clash-verge-rev-wont-start/',
    relatedArticleTitle: 'Clash Verge Rev 闪退、白屏与无法启动修复清单',
  },
  {
    id: 'faq-57',
    number: 57,
    categorySlug: 'clash-mihomo',
    categoryName: 'Clash 与 Mihomo',
    question: 'Clash节点延迟测试是什么意思？',
    shortAnswer:
      'Clash 的节点延迟测试（URL Test）并非普通 ICMP Ping，而是让内核真实通过该代理节点向测试地址（如 cp.cloudflare.com/generate_204）发起一次 HTTP 请求并计算完整往返耗时。',
    details: [
      '一次 URL Test 包含了本地到中转入口、中转到落地服务器、再到目标测试站点的完整链路建立与响应时间，因此测出的毫秒数通常会高于单纯 Ping 节点 IP 的数值，但更能真实反映节点是否可用。',
      '延迟数值仅代表「响应快慢（RTT）」，并不等同于「下载带宽」：有的节点延迟 40ms 但晚高峰限速 5Mbps，而有的节点延迟 160ms 却能跑满 500Mbps 带宽。',
    ],
    steps: [
      '在「代理」页面点击策略组右上角的闪电图标，触发一次全组 URL Test。',
      '优先过滤掉显示 Timeout（超时）的节点，重点关注 30ms~250ms 区间且测试稳定的节点。',
      '若某个节点显示超时但切换后能打开网页，检查「设置 -> 测速链接」是否被目标节点屏蔽，可换用 http://www.gstatic.com/generate_204。',
    ],
    pitfall:
      '高延迟或 Timeout 并不总是节点挂了——部分机场落地机禁止访问特定测速域名，或者你的本地 DNS 解析测速域名超时，也会导致全组误报 Timeout。',
    keywords: ['延迟测试', 'URL Test', 'Ping', 'Timeout', 'generate_204', 'RTT', '节点测速'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/troubleshooting/node-timeout-troubleshooting/',
    relatedArticleTitle: '节点延迟测试原理与全绿/全超时误判排查',
    secondaryArticleUrl: '/knowledge/network/latency-vs-bandwidth/',
    secondaryArticleTitle: '节点延迟与实际下载带宽的关系解析',
  },
  {
    id: 'faq-58',
    number: 58,
    categorySlug: 'clash-mihomo',
    categoryName: 'Clash 与 Mihomo',
    question: '如何在Clash中切换节点？',
    shortAnswer:
      '进入客户端左侧「代理（Proxies）」页面，确认当前处于「规则」模式，展开「节点选择」或对应业务策略组（如流媒体、AI），直接单击目标地区节点即可即时生效。',
    details: [
      '许多机场配置中除了主策略组，还包含「自动选择（url-test）」和「故障转移（fallback）」分组：选中「自动选择」时内核会定期按延迟自动切节点；若需要固定 IP（如登录银行、PayPal 或使用 AI 服务防风控），应手动点选单个具体节点。',
      '切换节点时，新建的连接会立刻走新节点，但已建立的长连接（如正在播放的视频流、下载任务或 WebSocket）可能仍停留在旧节点，直到连接断开或手动关闭旧连接。',
    ],
    steps: [
      '点击左侧「代理」标签，展开你的主代理策略组（常见命名为 Proxy、节点选择或机场名称）。',
      '先点击右上角测速按钮筛出可用节点，再单击想要使用的地区节点（如香港、新加坡、日本或美国）。',
      '如果切换后网页仍显示旧地区 IP，前往「连接（Connections）」页面点击「关闭全部连接」，再刷新网页即可彻底切到新节点。',
    ],
    pitfall:
      '部分新手把「节点选择」改成了香港，却忘了「流媒体」或「AI 专用」子策略组里仍然锁死在另一个失效节点上，导致特定网站依然打不开。',
    keywords: ['切换节点', '策略组', '自动选择', '故障转移', '关闭连接', '固定IP', '选节点'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/subscribe/how-to-switch-nodes/',
    relatedArticleTitle: 'Clash 切换节点与策略组联动使用技巧',
  },
  {
    id: 'faq-59',
    number: 59,
    categorySlug: 'clash-mihomo',
    categoryName: 'Clash 与 Mihomo',
    question: 'Clash订阅和SSR订阅有什么区别？',
    shortAnswer:
      'SSR 订阅本质上只是纯节点清单（Base64 编码的 ssr:// 链接），不包含分流逻辑；Clash 订阅则是完整的 YAML 配置文件，同时打包了多协议节点、策略组、DNS 与精细分流规则。',
    details: [
      'SSR 订阅仅支持单一 ShadowsocksR 协议，客户端导入后通常只能依赖简单的 PAC 文件或绕过局域网/大陆 IP 做粗粒度分流，难以实现「不同网站自动走不同国家节点」。',
      'Clash（Mihomo）订阅天然支持 SS、VMess、VLESS、Trojan、Hysteria2 等多种协议混编，并自带规则引擎（域名/IP/进程/GeoSite）与测速容灾组，开箱即得完整分流体验。',
    ],
    steps: [
      '如果你的设备支持安装 Clash Verge Rev、FlClash 或 Stash，优先直接使用机场提供的 Clash 订阅。',
      '只有在使用仅支持节点列表的轻量工具时，才需要复制通用 Base64 订阅（或 SSR 订阅）。',
    ],
    pitfall:
      '不要把 Clash YAML 链接硬塞进只认 Base64 的旧版 SSR 客户端，也不要把 SSR 链接直接当成带规则的完整 Clash 配置——虽然 Mihomo 能解析通用订阅，但导入后往往缺少精细的流媒体与 AI 分流策略组。',
    keywords: ['Clash订阅', 'SSR订阅', 'YAML', 'Base64', '分流规则', '订阅区别', '多协议'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/clients/client-subscription-compatibility/',
    relatedArticleTitle: 'Clash YAML 订阅与传统 SSR/通用订阅全面对比',
  },
  {
    id: 'faq-60',
    number: 60,
    categorySlug: 'clash-mihomo',
    categoryName: 'Clash 与 Mihomo',
    question: 'Mihomo支持哪些配置格式？',
    shortAnswer:
      'Mihomo 原生以 YAML 作为标准主配置格式，同时在 proxy-providers 与 rule-providers 中兼容 Base64 节点列表、纯文本/YAML/MRS 二进制规则集，并支持 Clash 兼容字段与大量扩展协议参数。',
    details: [
      '一份完整的 Mihomo 配置通常包含端口与运行模式、dns（含 fake-ip 与 DoH/DoT）、sniffer 域名嗅探、proxies / proxy-providers、proxy-groups 以及 rules / rule-providers 六大区块。',
      '相较传统 text/yaml 规则文件，Mihomo 引入的 MRS（Mihomo Rule Set）二进制格式加载速度更快、内存占用大幅下降，特别适合路由器或低内存设备承载数万条域名规则。',
    ],
    steps: [
      '日常直接导入机场提供的标准 Clash/Mihomo YAML 订阅即可，内核会自动识别扩展字段。',
      '若机场仅提供通用 Base64 订阅，可通过 proxy-providers 的订阅拉取方式或 Clash Verge Rev 的自动转换能力接入 Mihomo。',
      '自定义大体积分流规则时，优先选用 .mrs 二进制规则集替代上万行明文 DOMAIN-SUFFIX 规则。',
    ],
    pitfall:
      'Mihomo 不能直接原生运行 Sing-box 的 JSON 配置文件或 Surge 的 .conf 文件，混用格式会直接报 YAML 语法解析错误，必须使用对应格式或先转换。',
    keywords: ['Mihomo配置', 'YAML格式', 'MRS规则集', 'proxy-providers', 'fake-ip', 'Sing-box区别'],
    isNew: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/clients/mihomo-config-explained/',
    relatedArticleTitle: 'Mihomo 配置文件结构与 MRS 规则集详解',
  },
  {
    id: 'faq-61',
    number: 61,
    categorySlug: 'clash-mihomo',
    categoryName: 'Clash 与 Mihomo',
    question: 'Clash Verge Rev如何排查连接问题？',
    shortAnswer:
      '排查 Clash Verge Rev 连接故障应遵循「看系统时间 -> 看激活配置与开关 -> 看延迟测试 -> 看连接与日志面板」四步法，精准定位是本地入口、DNS 还是远端节点异常。',
    details: [
      '很多「连不上网」并非节点故障，而是常见配置疏漏：例如忘了打开系统代理/TUN、激活了空白配置、本地端口被占用，或者电脑时间与标准时间相差超过 90 秒导致 VMess/TLS 握手直接被拒。',
      '客户端内置的「连接（Connections）」与「日志（Logs）」页面是最直接的诊断窗口：若请求根本没出现在连接列表里，说明流量没进内核；若出现了但频繁报错 EOF 或 timeout，则是节点线路或 DNS 问题。',
    ],
    steps: [
      '核对 Windows/macOS 系统时间是否已开启自动同步，确保误差在 30 秒以内。',
      '确认「订阅」页已高亮选中有效配置，且「设置」中至少开启了「系统代理」或「TUN 模式」之一。',
      '在「代理」页对所有节点执行延迟测试：若全部 Timeout，先关闭代理检查本地宽带是否正常，并尝试更新订阅。',
      '将「日志」等级调为 Info 或 Debug，访问目标网页，根据日志中的具体报错（如 dial tcp timeout、TLS error、DNS failed）定位根因。',
    ],
    pitfall:
      '开启浏览器自带的代理扩展（如 SwitchyOmega 指向旧端口 7890，而 Clash Verge Rev 默认混合端口为 7897）会导致所有请求被拒，排查时应先关闭浏览器代理插件。',
    keywords: ['连接排查', 'Clash Verge Rev', '日志排查', '端口7897', '系统时间', 'SwitchyOmega', '故障诊断'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/troubleshooting/node-connection-failed/',
    relatedArticleTitle: 'Clash Verge Rev 节点无法连接分步排查指南',
  },

  // =========================================================================
  // Category F: Shadowrocket 与 iOS (faq-62 to faq-67)
  // =========================================================================
  {
    id: 'faq-62',
    number: 62,
    categorySlug: 'shadowrocket-ios',
    categoryName: 'Shadowrocket 与 iOS',
    question: 'Shadowrocket如何添加订阅？',
    shortAnswer:
      '在 Shadowrocket（小火箭）首页点击右上角「+」号，将「类型」切换为「Subscribe」，在 URL 栏粘贴机场通用订阅链接并填写备注，点击「完成」即可自动拉取全部节点。',
    details: [
      '除了手动粘贴链接，许多机场后台还提供「一键导入 Shadowrocket」按钮或订阅二维码：用小火箭首页左上角的扫码图标直接扫机场网页二维码，也能自动完成订阅添加。',
      '导入后建议在顶部「全局路由」选择「配置（Config）」模式，这样即可按内置或远程规则实现国内直连、海外代理，避免全部流量走代理消耗额度。',
    ],
    steps: [
      '在 Safari 登录机场面板，复制「通用订阅」或「Shadowrocket 专用订阅」链接。',
      '打开 Shadowrocket，点击右上角「+」按钮，将第一项「类型」从节点协议改为「Subscribe」。',
      '在「URL」框粘贴订阅链接，在「备注」栏输入机场名称，点击右上角「完成」自动拉取节点。',
      '点击「连通性测试」挑选延迟较低的节点，打开顶部总开关并在系统弹窗中允许添加 VPN 配置即可。',
    ],
    pitfall:
      '首次开启连接时 iOS 会弹出「添加 VPN 配置」并要求验证 Face ID 或锁屏密码，必须点击「允许」；若不慎点了拒绝，之后点击开关会瞬间弹回关闭状态。',
    keywords: ['Shadowrocket', '小火箭', '添加订阅', 'iOS导入', 'Subscribe', '扫码导入', '全局路由'],
    popular: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/clients/shadowrocket-subscription-import/',
    relatedArticleTitle: 'Shadowrocket（小火箭）订阅添加与规则配置教程',
  },
  {
    id: 'faq-63',
    number: 63,
    categorySlug: 'shadowrocket-ios',
    categoryName: 'Shadowrocket 与 iOS',
    question: 'Shadowrocket支持哪些协议？',
    shortAnswer:
      '新版 Shadowrocket 协议覆盖非常全面，支持 Shadowsocks、SSR、VMess、VLESS（含 Reality 与 Vision）、Trojan、Hysteria2、TUIC、WireGuard、Socks5 及 HTTP/HTTPS 等主流代理协议。',
    details: [
      '作为 iOS 平台更新最活跃的代理客户端之一，Shadowrocket 紧跟现代抗封锁协议演进，同时支持 uTLS 指纹伪装、WebSocket/gRPC/HTTPUpgrade 传输层及链式代理（Relay）转发。',
      '如果导入某些机场订阅后发现部分节点无法连接或显示不支持，通常是因为设备上安装的小火箭版本过旧（未从 App Store 更新到最新版本），而非软件本身不支持该协议。',
    ],
    steps: [
      '打开 App Store（登录当初购买小火箭的外区 Apple ID），检查 Shadowrocket 是否有可用更新并升级到最新版本。',
      '在机场面板确认套餐节点协议，优先使用 VLESS Reality、Trojan、SS2022 或 Hysteria2 等现代高效协议节点。',
    ],
    pitfall:
      '通过第三方共享账号下载的旧版小火箭往往无法在 App Store 直接更新，遇到新协议节点（如 Hysteria2、VLESS Reality）时会出现报错或连不上网的情况。',
    keywords: ['Shadowrocket协议', '小火箭支持协议', 'VLESS Reality', 'Hysteria2', 'Trojan', 'VMess', 'TUIC'],
    isNew: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/clients/shadowrocket-basics/',
    relatedArticleTitle: 'Shadowrocket 基础功能与支持协议清单说明',
  },
  {
    id: 'faq-64',
    number: 64,
    categorySlug: 'shadowrocket-ios',
    categoryName: 'Shadowrocket 与 iOS',
    question: 'iPhone如何导入机场订阅？',
    shortAnswer:
      'iPhone 需先通过非中国大陆区 Apple ID 在 App Store 安装代理客户端（如 Shadowrocket、Stash、Quantumult X 或免费开源的 Sing-box/Karing），再通过「一键导入」或手动粘贴订阅链接完成配置。',
    details: [
      '由于中国大陆区 App Store 已下架全部代理类软件，iPhone 用户必须先在 App Store（注意：仅在 App Store 切换，不要在系统 iCloud 设置里退出主账号）登录美区或港区 Apple ID 完成下载。',
      '不同 iOS 客户端适配不同订阅格式：Shadowrocket 与 Karing 优先用通用订阅，Stash 直接兼容 Clash YAML 订阅，Quantumult X 则需选择对应的 QX 专用订阅格式。',
    ],
    steps: [
      '在 App Store 退出当前账号并登录外区 Apple ID，下载正版 Shadowrocket（付费）或 Stash/Karing 等客户端。',
      '下载完成后切回自己的国区 Apple ID，不影响已安装代理软件的正常使用。',
      '用 iPhone Safari 打开机场官网，点击「一键导入」或复制订阅链接粘贴进客户端的订阅栏并拉取节点。',
      '选择「配置/规则」分流模式，挑选可用节点并开启顶部 VPN 开关。',
    ],
    pitfall:
      '切勿在 iPhone「设置 -> 顶部 Apple ID（iCloud）」中登录陌生共享账号，否则存在被远程开启「查找我的 iPhone」锁机的严重风险；切账号只允许在 App Store 内部操作。',
    keywords: ['iPhone导入订阅', 'iOS机场', '外区Apple ID', 'Shadowrocket', 'Stash', 'Karing', 'iPad代理'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/clients/ios-proxy-client-guide/',
    relatedArticleTitle: 'iPhone 与 iPad 代理客户端选型与订阅导入指南',
  },
  {
    id: 'faq-65',
    number: 65,
    categorySlug: 'shadowrocket-ios',
    categoryName: 'Shadowrocket 与 iOS',
    question: 'Shadowrocket节点无法连接怎么办？',
    shortAnswer:
      '当 Shadowrocket 开关已亮但网页打不开或节点全部超时时，应依次排查：iOS VPN 权限是否冲突、订阅是否过期需更新、全局路由模式是否正确，以及蜂窝/Wi-Fi 网络是否存在 DNS 或端口限制。',
    details: [
      'iOS 系统同一时间只允许一个 Network Extension（VPN 通道）接管流量，如果同时安装了其他加速器、广告拦截 VPN 或开启了 iCloud 专用代理（Private Relay），会与小火箭产生底层冲突。',
      '此外，小火箭首页测速默认走 TCP Ping，即使显示有数字也不代表节点能正常传输 HTTP 流量；将测速方式改为「CONNECT」或「URL」能更准确筛出真正可用的节点。',
    ],
    steps: [
      '进入小火箭「设置 -> 延迟测试方法」，改为「CONNECT」，回首页重新点击「连通性测试」筛出有效节点。',
      '在订阅栏左滑更新订阅，确认节点 IP 与端口为机场最新下发，并核对套餐流量未耗尽。',
      '检查 iPhone「设置 -> 通用 -> VPN 与设备管理」，关闭其他冲突 VPN，并暂时关闭 iCloud 专用代理。',
      '将「全局路由」临时切换为「代理」测试：若代理模式能通而配置模式不通，说明本地分流配置文件损坏，重新恢复默认配置即可。',
    ],
    pitfall:
      '在公司或校园 Wi-Fi 下，防火墙可能阻断非常规 UDP 端口（导致 Hysteria2/TUIC 节点全部失联），此时切换到 TCP 类的 Trojan/VLESS 节点或切到 5G 流量验证即可确认。',
    keywords: ['Shadowrocket无法连接', '小火箭连不上', 'iOS断网', 'VPN冲突', '连通性测试', 'Private Relay'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/troubleshooting/node-connection-failed/',
    relatedArticleTitle: '节点连接失败与小火箭无网络排查指南',
  },
  {
    id: 'faq-66',
    number: 66,
    categorySlug: 'shadowrocket-ios',
    categoryName: 'Shadowrocket 与 iOS',
    question: 'iOS代理配置应该注意什么？',
    shortAnswer:
      'iOS 代理配置需重点关注四点：合理选择分流规则避免国内 App 绕路、控制规则集体积防止突破 iOS 50MB 内存上限导致闪退、关闭冲突的专用代理，以及仅在 App Store 切换外区账号。',
    details: [
      '苹果对 iOS 的 Network Extension 进程施加了严格的 50MB 内存硬上限；如果导入了过于臃肿的广告屏蔽规则或数万条未优化的分流规则，小火箭后台进程会频繁被系统强杀（OOM），表现为锁屏或切 App 后 VPN 图标突然消失。',
      '为了兼顾省电与稳定，建议关闭不必要的「按需连接」复杂脚本，开启 UDP 转发仅在有语音/游戏需求时使用，并保持系统时间自动同步。',
    ],
    steps: [
      '在 Shadowrocket 中使用精简版分流配置（如默认配置或轻量远程规则），避免叠加多个超大去广告列表。',
      '进入「设置 -> 订阅」，开启「打开时更新」并保持节点数量精简，减少内存占用。',
      '若需要长期后台稳定在线（如接收消息推送），在「设置 -> 按需连接」中按需配置自动重连策略。',
    ],
    pitfall:
      '使用「全局路由 -> 代理」模式长期挂机不仅会让国内微信、淘宝、高德地图速度变慢且定位异常，还会飞速耗尽机场套餐流量，日常务必保持在「配置」模式。',
    keywords: ['iOS配置注意', '50MB内存限制', 'VPN自动断开', '分流规则', '按需连接', '小火箭优化'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/clients/ios-proxy-client-guide/',
    relatedArticleTitle: 'iOS 代理客户端稳定性优化与防断连设置',
  },
  {
    id: 'faq-67',
    number: 67,
    categorySlug: 'shadowrocket-ios',
    categoryName: 'Shadowrocket 与 iOS',
    question: 'Shadowrocket订阅如何更新？',
    shortAnswer:
      '在 Shadowrocket 首页找到机场订阅分组，按住订阅条目向左滑动并点击「更新」，或点击条目右侧的「i」图标检查链接后点击「更新」；也可在设置中开启「打开时更新」实现自动同步。',
    details: [
      '当旧节点已失效但订阅域名被墙时，直接点击更新可能会转圈超时；此时可先切到一个还能连通的备用节点，再开启小火箭「设置 -> 订阅 -> 通过代理更新」即可顺利拉取最新列表。',
      '如果你在多个设备共用同一机场，机场重置过订阅链接后，小火箭无法通过旧链接自动更新，必须点开条目右侧「i」图标替换为新 URL 后再刷新。',
    ],
    steps: [
      '打开 Shadowrocket 首页，在需要刷新的订阅名称上向左滑动，点击弹出的「更新」按钮。',
      '如需自动同步，进入右下角「设置 -> 订阅」，打开「打开时更新」与「自动后台更新」开关。',
      '若直连更新报错，先切换至可用节点，再打开同一菜单下的「通过代理更新」开关后重试。',
    ],
    pitfall:
      '部分用户在首页只点了「连通性测试」以为那就是更新订阅，实际上连通性测试只测旧节点延迟，不会从机场服务器拉取新的节点地址。',
    keywords: ['Shadowrocket更新', '小火箭更新订阅', '通过代理更新', '自动更新', '刷新节点'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/clients/shadowrocket-subscription-import/',
    relatedArticleTitle: 'Shadowrocket 订阅更新与自动同步设置教程',
  },

  // =========================================================================
  // Category G: 线路与协议 (faq-68 to faq-75)
  // =========================================================================
  {
    id: 'faq-68',
    number: 68,
    categorySlug: 'lines-protocols',
    categoryName: '线路与协议',
    question: 'IEPL和IPLC有什么区别？',
    shortAnswer:
      'IPLC（国际专线）与 IEPL（国际以太网专线）都是不经过公网国际出口的内网点对点专线，核心区别在于 IPLC 多基于传统 SDH/TDM 架构、带宽固定且成本极高，而 IEPL 基于以太网与 MPLS 封装、弹性更强且性价比更高。',
    details: [
      '从用户实际体验看，真正的 IPLC 与 IEPL 都具备「过境不经公网防火墙、晚高峰几乎不丢包、延迟极低且稳定」的共性优势，例如深港或沪日专线延迟常可稳定在 20ms~45ms。',
      '因为 IEPL 在运营商侧支持按需灵活调整带宽（如 100Mbps/500Mbps/1Gbps 弹性计费）且接入成本显著低于传统纯独享 IPLC，目前市面上绝大多数中高端专线机场实际采购的都是深港、广港、沪日或京德方向的 IEPL 链路。',
    ],
    steps: [
      '选购时不要盲目迷信宣传文案中的「IPLC/IEPL」标签，重点观察晚高峰（20:00~23:00）的延迟抖动与丢包率。',
      '可通过对比国内入口到香港/日本节点的端到端延迟与稳定性，判断其是否确实走了高质量跨境内网专线。',
    ],
    pitfall:
      '部分低价机场会把普通公网中转（甚至直连 BGP）包装成「IEPL 专线」高价售卖；真正稳定的专线在晚高峰时段不应出现剧烈丢包或频繁断流。',
    keywords: ['IEPL', 'IPLC', '国际专线', '深港专线', '沪日专线', '跨境内网', '线路区别'],
    popular: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/articles/iepl-iplc-routing-analysis/',
    relatedArticleTitle: 'IEPL 与 IPLC 专线架构、路由差异及机场实测分析',
  },
  {
    id: 'faq-69',
    number: 69,
    categorySlug: 'lines-protocols',
    categoryName: '线路与协议',
    question: 'CN2 GIA是什么？',
    shortAnswer:
      'CN2 GIA（Global Internet Access，AS4809）是中国电信最高等级的精品国际公网线路，去程与回程均优先走高优先级 59.43 路由节点，晚高峰拥堵与丢包率远低于普通 163 骨干网。',
    details: [
      '中国电信国际出口主要分为普通 163（AS4134）、CN2 GT（半程 CN2，国际段仍易拥堵）与 CN2 GIA（全程双程 CN2）三档。CN2 GIA 的特点是负载控制严格、路由跳数少、美国西海岸直连延迟常稳定在 130ms~160ms。',
      '虽然 CN2 GIA 仍属于公网线路（需经公网出口，在特殊时期抗干扰能力不如内网专线 IEPL），但对于电信宽带用户而言，它是直连美西与亚太最优质、最均衡的公网方案之一。',
    ],
    steps: [
      '判断一条直连线路是否为真 CN2 GIA，可使用回程路由追踪工具（如 NextTrace）检查去程与回程是否均经过 59.43.x.x 节点。',
      '如果你本地是联通或移动宽带，直连 CN2 GIA 的优势会有所打折，此时选择三网优化（如联通 9929、移动 CMIN2）或国内 BGP 中转专线体验更好。',
    ],
    pitfall:
      '市面上常见「仅去程 CN2、回程走 163」的假 GIA 或 CN2 GT 线路，白天测速很快，但一到晚高峰就会严重丢包，辨别时必须看回程路由。',
    keywords: ['CN2 GIA', 'AS4809', '59.43', '中国电信', '163骨干网', 'CN2 GT', '精品线路'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/network/what-is-cn2-gia/',
    relatedArticleTitle: 'CN2 GIA、CN2 GT 与 163 线路区别详解',
  },
  {
    id: 'faq-70',
    number: 70,
    categorySlug: 'lines-protocols',
    categoryName: '线路与协议',
    question: 'BGP线路是什么意思？',
    shortAnswer:
      'BGP（边界网关协议）线路是指机房同时接入电信、联通、移动等多家运营商带宽，并通过 BGP 协议自动为不同运营商的访客选择最优路径，从而消除跨网访问的卡顿与高延迟。',
    details: [
      '在机场架构中，「BGP」通常出现在两个环节：一是国内中转入口机房采用三线/多线 BGP 接入，确保电信、联通、移动用户连到入口服务器都能就近低延迟；二是海外落地机房采用多线国际 BGP，确保访问全球站点路由均衡。',
      '需要明确的是，BGP 本身只解决「多运营商互联与路由自动切换」问题，并不等同于「跨境专线」——入口是否是 BGP 决定你到中转机快不快，中转到海外走公网还是 IEPL 才决定晚高峰稳不稳。',
    ],
    steps: [
      '查看机场线路标注时，注意区分「国内 BGP 中转 + IEPL 专线」与「普通海外 BGP 直连」，前者体验显著优于后者。',
      '如果你所在地区使用广电、长城宽带等小众运营商，多线 BGP 入口能有效降低跨网丢包。',
    ],
    pitfall:
      '看到「BGP 节点」不要误以为一定能跑满晚高峰，很多海外廉价机房虽然也叫国际 BGP，但回国走的是普通绕路公网，晚高峰照样卡顿。',
    keywords: ['BGP线路', '多线BGP', '三网优化', '跨网延迟', '中转入口', '边界网关协议'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/network/what-is-bgp-line/',
    relatedArticleTitle: 'BGP 线路原理及在机场中转中的实际作用',
  },
  {
    id: 'faq-71',
    number: 71,
    categorySlug: 'lines-protocols',
    categoryName: '线路与协议',
    question: '什么是专线机场？',
    shortAnswer:
      '专线机场是指在「国内入口服务器 -> 海外落地节点」的跨境段采用 IEPL/IPLC 等点对点内网专线传输的机场服务，核心卖点是低延迟、低丢包与晚高峰高稳定性。',
    details: [
      '普通直连机场由用户本地直接连向海外 VPS，容易受运营商国际出口拥堵和协议特征干扰；专线机场则先让用户连接国内多线 BGP 入口，再通过跨境专线隧道直达香港、新加坡、日本等落地机房，避开了公网国际出口瓶颈。',
      '由于跨境专线带宽按 Mbps 计费且单价高昂，真正的全专线机场通常定价偏高，或通过「高倍率节点」「按流量阶梯定价」来平衡带宽成本。',
    ],
    steps: [
      '如果你的使用场景包含远程办公、高频代码拉取、视频会议、4K 流媒体或晚高峰高频冲浪，优先选择专线机场。',
      '选购前建议先买月付套餐，在晚间 20:30~22:30 连续测试 3 天，观察延迟曲线、丢包率与 4K 起播速度。',
    ],
    pitfall:
      '警惕「9.9 元包年无限流量 IEPL 专线」类宣传——按照真实专线带宽采购成本，这类超低价套餐几乎必然是超售严重的公网中转或短期跑路盘。',
    keywords: ['专线机场', 'IEPL机场', 'IPLC机场', '中转机场', '直连机场', '晚高峰稳定'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/network/what-is-dedicated-line-airport/',
    relatedArticleTitle: '专线机场、中转机场与直连机场的核心差异',
  },
  {
    id: 'faq-72',
    number: 72,
    categorySlug: 'lines-protocols',
    categoryName: '线路与协议',
    question: '节点延迟多少算正常？',
    shortAnswer:
      '节点延迟受物理光速距离决定：中国大陆访问香港/台湾/日本/新加坡节点正常延迟约为 30ms~120ms，美国西海岸约 140ms~210ms，欧洲与美东约 200ms~320ms。',
    details: [
      '需要注意「ICMP Ping」与「Clash URL Test」的数值差异：客户端的 URL Test 包含 TCP 握手、TLS 协商和一次完整 HTTP 往返，因此香港专线节点 Ping 仅 35ms 时，URL Test 显示 120ms~180ms 属于完全正常现象。',
      '相比绝对延迟数值，「抖动（Jitter）」和「丢包率」对体感影响更大：稳定在 150ms、0 丢包的节点，浏览网页和看视频往往比在 50ms~400ms 间剧烈跳动的节点流畅得多。',
    ],
    steps: [
      '日常网页与开发首选物理距离近的亚太节点（香港、日本、新加坡、台湾），延迟最低。',
      '使用特定地区流媒体或 AI 服务必须切美欧节点时，只要 URL Test 在 250ms~450ms 内且无丢包即可流畅使用。',
    ],
    pitfall:
      '不要只按延迟从低到高盲选第一名——很多机场的「0.1 倍率下载节点」或负载过高的热门香港节点虽然距离近、空载延迟低，但实际带宽拥挤，反而不如冷门的新加坡或日本节点快。',
    keywords: ['节点延迟', '正常延迟', '毫秒ms', 'URL Test', '延迟抖动', '香港节点延迟', '美西延迟'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/network/latency-vs-bandwidth/',
    relatedArticleTitle: '不同地区节点正常延迟区间与带宽关系解读',
  },
  {
    id: 'faq-73',
    number: 73,
    categorySlug: 'lines-protocols',
    categoryName: '线路与协议',
    question: '机场丢包率是什么意思？',
    shortAnswer:
      '丢包率是指数据在传输过程中未能到达目的地而被丢弃的数据包占比；哪怕只有 3%~5% 的丢包，也会触发 TCP 频繁重传与拥塞降速，导致网页转圈、视频卡顿与 SSH 断连。',
    details: [
      '在跨国公网链路上，丢包主要发生在晚高峰运营商国际出口队列溢出、跨网互联带宽不足，或中转服务器网卡/CPU 过载时。',
      'TCP 拥塞控制算法（即使启用了 BBR）在面对高丢包时也会被迫反复重传分组，宏观上表现为「测延迟看起来只有 80ms，但打开图片和视频却慢如蜗牛」。',
    ],
    steps: [
      '遇到延迟不高但体感极卡时，优先切换不同入口或不同协议（如在丢包明显的公网环境下尝试基于 QUIC 的 Hysteria2 节点）。',
      '排查是否为本地 Wi-Fi 干扰：用网线直连或切到 5G 热点对比，若切换本地网络后恢复正常，说明丢包发生在家庭路由器端而非机场。',
    ],
    pitfall:
      '部分机房会对 ICMP（Ping）包限速或丢弃，导致单纯 Ping 看起来丢包率很高，但实际 TCP 业务流量正常，因此判断丢包需结合真实下载曲线与页面加载体验。',
    keywords: ['丢包率', 'Packet Loss', 'TCP重传', '网络卡顿', 'Hysteria2', 'BBR', '晚高峰丢包'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/network/what-is-packet-loss/',
    relatedArticleTitle: '机场线路丢包率原理、体感影响与应对策略',
  },
  {
    id: 'faq-74',
    number: 74,
    categorySlug: 'lines-protocols',
    categoryName: '线路与协议',
    question: '晚高峰速度下降是什么原因？',
    shortAnswer:
      '晚高峰（通常为 19:30~23:30）速度下降主要由两大因素叠加：一是国内宽带运营商国际出口公网带宽严重拥堵，二是机场自身用户并发激增导致中转或落地节点带宽超售打满。',
    details: [
      '对于直连公网机场，晚高峰期间电信 163、联通 4837 等普通国际出口负载接近 100%，丢包率飙升，单线程吞吐骤降；而对于中转或专线机场，如果商家超售比例过高、总专线带宽不足，晚间同样会出现「入口带宽被抢光」的降速现象。',
      '此外，部分地区宽带运营商会针对晚间大流量跨境长连接执行隐性 QoS 限速，同一节点在手机 5G 下很快，在家用宽带下却被压到几 Mbps。',
    ],
    steps: [
      '晚高峰卡顿时先在同机场内切换到较冷门地区节点（如新加坡、台湾、日本冷门组或负载均衡组），避开最拥挤的 1 号香港节点。',
      '对比「家庭 Wi-Fi」与「手机 5G 热点」使用同一节点的测速结果，区分是本地宽带 QoS 还是机场整体过载。',
      '如果全节点在晚高峰持续不可用，说明该机场线路质量或超售控制不达标，建议到期后更换更稳健的专线机场。',
    ],
    pitfall:
      '白天上午测速跑满 500Mbps 几乎没有参考价值——任何普通机场在凌晨和上午都能跑出漂亮数据，评测机场必须以晚间 21:00 左右的实测为准。',
    keywords: ['晚高峰降速', '晚上卡顿', '国际出口拥堵', '机场超售', 'QoS限速', '晚高峰测速'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/network/why-peak-hour-slows-down/',
    relatedArticleTitle: '晚高峰机场网速下降的五大根因与应对办法',
  },
  {
    id: 'faq-75',
    number: 75,
    categorySlug: 'lines-protocols',
    categoryName: '线路与协议',
    question: 'VLESS和Trojan有什么区别？',
    shortAnswer:
      'VLESS 与 Trojan 都是主流的高效加密代理协议：Trojan 将流量伪装成标准 HTTPS（强依赖 TLS 证书与回落站点），结构简洁稳定；VLESS 本身无冗余加密、拓展性更强，配合 Reality 无需域名证书即可实现更高等级的 TLS 指纹抗探测。',
    details: [
      'Trojan 诞生较早，生态成熟，几乎所有主流客户端（含老版本）都能无缝支持，且单层 TLS 加密开销低，在中转与专线机场中应用极其广泛。',
      'VLESS 是 Xray/Sing-box/Mihomo 生态的核心现代协议，支持 XTLS-Vision 流控消除「TLS 套 TLS」特征，搭配 Reality 技术可直接借用真实海外大站证书完成握手，大幅提升直连场景下的抗封锁能力。',
    ],
    steps: [
      '如果使用专线/中转机场，Trojan 与 VLESS 在实际速度与延迟上差异极小，按延迟和负载挑选即可。',
      '如果是公网直连环境，优先选择 VLESS + Reality（或 Vision）节点，抗干扰与抗主动探测能力明显强于传统协议。',
    ],
    pitfall:
      'VLESS Reality 对客户端内核版本有要求（需 Mihomo、Sing-box、Xray 或最新版 Shadowrocket），老旧客户端导入后会直接忽略或报错，无法像 Trojan 那样向下兼容旧软件。',
    keywords: ['VLESS', 'Trojan', 'Reality', 'XTLS-Vision', '代理协议对比', 'TLS伪装', '抗封锁'],
    popular: true,
    isNew: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/articles/proxy-protocol-evolution/',
    relatedArticleTitle: '从 SSR 到 Trojan、VLESS Reality 与 Hysteria2 协议演进解析',
  },

  // =========================================================================
  // Category H: 故障排查 (faq-76 to faq-80)
  // =========================================================================
  {
    id: 'faq-76',
    number: 76,
    categorySlug: 'troubleshooting',
    categoryName: '故障排查',
    question: '节点连接超时怎么办？',
    shortAnswer:
      '节点连接超时（Timeout）说明数据包未能完成握手，应先区分是「单个节点超时」还是「全部节点超时」：单节点超时直接切换其他地区；全节点超时则优先核对系统时间、更新订阅与检查本地网络防火墙。',
    details: [
      '全节点突然超时的高频原因有四类：机场更换了中转入口 IP（旧配置未更新）、套餐已到期或流量耗尽、设备系统时间与标准时间偏差超过 90 秒（导致 VMess/TLS 认证失败），以及本地网络切换（如连入限制端口的公司 Wi-Fi）。',
      '部分情况下，客户端开启了过时的代理配置或与系统中残留的 VPN/加速器产生冲突，也会让所有发往节点的握手包被拦截超时。',
    ],
    steps: [
      '关闭代理，确认手机或电脑直连国内网站（如百度）是否正常，排除本地断网。',
      '同步系统时间，登录机场面板确认套餐与流量正常，然后在客户端手动刷新一次订阅。',
      '在代理列表执行延迟测试，若仅某几个地区超时则切换至正常地区；若仍全超时，切换手机 5G 热点验证是否为当前 Wi-Fi 封锁端口。',
      '检查客户端日志中的具体报错信息，并确认已关闭其他同时运行的 VPN、加速器或杀软网络防护。',
    ],
    pitfall:
      '不要在全节点超时时反复开关系统代理却不更新订阅——机场入口 IP 被封后通常会在几十分钟内切换新入口，唯有刷新订阅才能拿到新地址。',
    keywords: ['连接超时', 'Timeout', '节点超时', '全节点超时', '系统时间同步', '入口切换', '故障排查'],
    popular: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/troubleshooting/node-timeout-troubleshooting/',
    relatedArticleTitle: '节点连接超时（Timeout）分场景排查与修复手册',
  },
  {
    id: 'faq-77',
    number: 77,
    categorySlug: 'troubleshooting',
    categoryName: '故障排查',
    question: '连接成功但无法访问网页怎么办？',
    shortAnswer:
      '客户端显示已连接且有延迟，但浏览器仍打不开网页，90% 源于系统代理端口错配、浏览器插件/安全 DNS（DoH）劫持、TUN 虚拟网卡路由冲突，或当前处于错误的分流模式。',
    details: [
      '当浏览器开启了「安全 DNS（DoH）」或启用了 SwitchyOmega 等代理插件指向了错误端口（如旧的 7890 而新客户端是 7897），浏览器请求就会绕过或无法送达内核，导致 ERR_PROXY_CONNECTION_FAILED 或 ERR_CONNECTION_RESET。',
      '另一种典型现象是「能上海外网页但国内打不开」或反之，这通常与规则模式异常、Fake-IP 缓存污染或开启了全局模式却选中了已失联的节点有关。',
    ],
    steps: [
      '打开浏览器无痕模式，暂时禁用所有代理类扩展程序，并在浏览器设置中关闭「使用安全 DNS（DoH）」后重试。',
      '检查客户端「连接（Connections）」面板：刷新网页时如果看不到任何新记录，说明流量未进入内核，需重新开关「系统代理」或核对系统代理端口。',
      '若连接面板有记录但状态为报错，尝试切换另一个地区的节点，并点击「关闭全部连接」清掉旧的 Fake-IP 缓存。',
      '如果开启了 TUN 模式，尝试暂时关闭 TUN 仅保留系统代理测试，以确认是否为虚拟网卡或双 VPN 路由冲突。',
    ],
    pitfall:
      '切勿同时运行两款代理客户端（例如同时开着 Clash Verge Rev 和 v2rayN），二者会互相抢占系统代理设置与本地端口，造成看似已连接实则全网不通。',
    keywords: ['连上打不开网页', '无法访问网页', 'ERR_PROXY_CONNECTION_FAILED', '浏览器DoH', '端口冲突', 'Fake-IP'],
    popular: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/troubleshooting/connected-but-no-internet/',
    relatedArticleTitle: '代理已连接但无法打开网页的系统排查流程',
  },
  {
    id: 'faq-78',
    number: 78,
    categorySlug: 'troubleshooting',
    categoryName: '故障排查',
    question: 'DNS异常如何排查？',
    shortAnswer:
      'DNS 异常常表现为「IP 可直连但域名打不开」「提示 DNS_PROBE_FINISHED_NXDOMAIN」或「部分海外站点被解析到错误 IP」，应按「清系统 DNS 缓存 -> 核对 Clash DNS/Fake-IP 配置 -> 排查浏览器 DoH」顺序定位。',
    details: [
      '在 Mihomo/Clash 架构中，DNS 模块默认使用 Fake-IP（分配 198.18.0.x 虚拟地址）来加速规则分流并避免本地 DNS 污染。如果异常关闭客户端、切换网络或与企业内网 DNS 冲突，系统可能残留失效的 Fake-IP 缓存导致域名解析失败。',
      '此外，部分地区宽带运营商会对 UDP 53 端口进行劫持或污染，若配置文件中的 nameserver 仅填写了明文海外 UDP DNS 且未走代理，就会造成域名解析长期卡死。',
    ],
    steps: [
      '清理操作系统 DNS 缓存：Windows 在终端执行 ipconfig /flushdns，macOS 执行 sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder。',
      '在 Clash Verge Rev 中点击「设置 -> DNS 覆写」检查默认 nameserver 是否为国内可靠加密 DNS（如阿里 223.5.5.5 或腾讯 119.29.29.29），海外解析交由节点或 DoH 处理。',
      '在浏览器中暂时关闭自带的「安全 DNS（DoH）」，避免浏览器绕过 Clash 内核的 Fake-IP 机制导致分流失效。',
      '若仅公司内网域名无法解析，将内网域名加入 fake-ip-filter 过滤列表，让其直接走公司局域网 DNS 解析。',
    ],
    pitfall:
      '在系统网卡里手动写死 8.8.8.8 或 1.1.1.1 并不能解决大陆直连环境下的 DNS 污染，反而可能导致国内网站解析绕远路变慢，建议网卡保持自动获取 DNS，把防污染交给代理内核处理。',
    keywords: ['DNS异常', 'DNS污染', 'Fake-IP', 'NXDOMAIN', 'flushdns', 'DoH', 'fake-ip-filter'],
    isNew: true,
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/troubleshooting/dns-error-troubleshooting/',
    relatedArticleTitle: '代理环境下 DNS 异常、污染与 Fake-IP 故障排查指南',
  },
  {
    id: 'faq-79',
    number: 79,
    categorySlug: 'troubleshooting',
    categoryName: '故障排查',
    question: '机场订阅突然无法更新怎么办？',
    shortAnswer:
      '原本正常的订阅突然无法更新，通常是机场订阅域名遭遇临时屏蔽、后端 API 维护或本地代理处于半失效状态所致，可通过「直连/代理切换拉取 -> 核对官网新域名 -> 查看客户端日志」快速恢复。',
    details: [
      '很多用户在旧节点失效时，客户端仍开着系统代理或「通过代理更新」，此时更新请求被送进失效节点导致必然超时；反过来，若机场订阅域名已被本地宽带阻断，直连更新也会超时，必须借道备用节点或手机热点拉取。',
      '机场在遭遇 DDoS 攻击或域名受限时，通常会通过 Telegram 公告频道或邮件发布新的备用订阅地址，旧域名可能长期无法响应。',
    ],
    steps: [
      '先关闭系统代理与 TUN 模式尝试直连更新一次；若失败，再切到一个尚可用的节点并勾选「通过代理更新」重试。',
      '将订阅链接复制到浏览器访问，若提示无法访问该网站，说明订阅域名本身不可达，需登录机场官网或公告渠道获取最新备用订阅链接。',
      '检查电脑系统时间与客户端版本，排查是否因证书校验失败或新协议字段不兼容导致拉取后解析中断。',
      '若更换手机 5G 热点仍无法访问且官网也打不开，先等待 15~30 分钟确认是否为机场临时维护，再决定是否提交工单或启用备用机场。',
    ],
    pitfall:
      '重要工作或学习场景切忌只依赖单一机场——一旦主力机场后端维护或域名失联，手里留一个按量计费的备用机场订阅，能让你随时借道拉取更新、无缝兜底。',
    keywords: ['突然无法更新', '订阅更新失败', '备用域名', '订阅域名被墙', '通过代理更新', '备用机场'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/troubleshooting/subscription-update-failed/',
    relatedArticleTitle: '机场订阅突发无法更新的应急恢复与排查步骤',
  },
  {
    id: 'faq-80',
    number: 80,
    categorySlug: 'troubleshooting',
    categoryName: '故障排查',
    question: '机场节点速度突然下降怎么办？',
    shortAnswer:
      '节点速度突然骤降时，不要急着判定机场跑路，应先排查四个常见变量：是否处于晚高峰或单节点过载、是否触发了套餐限速/倍率消耗、是否走错了全局模式或冷门中转，以及本地 Wi-Fi/宽带是否存在 QoS。',
    details: [
      '机场单个节点往往承载大量并发用户，当有大户在该节点跑满下载或机房临时路由绕道时，该节点速度会断崖式下跌，但同一机场的其他地区或同地区备用节点可能依然满速。',
      '此外，部分机场会在套餐剩余流量较低、超出当月高速配额或触发审计规则时自动降速（例如限速至 10Mbps）；本地路由器的 2.4GHz Wi-Fi 干扰或后台系统更新也会造成网速骤降的假象。',
    ],
    steps: [
      '在客户端内切换到其他地区或同地区不同编号的节点，对比单线程下载或 YouTube 4K 码率，判断是单节点问题还是全机场降速。',
      '确认客户端处于「规则模式」而非「全局模式」，并检查「连接」面板是否有后台程序（如云盘同步、Windows 更新、BT 客户端）正在占满代理带宽。',
      '登录机场面板查看剩余流量、节点倍率及公告，确认未触发限速策略且线路未处于维护降级状态。',
      '用手机 5G 热点或有线网口对比同一节点速度，排除家庭 Wi-Fi 干扰或宽带运营商针对性的晚间 QoS 限速。',
    ],
    pitfall:
      '用 Speedtest 多线程测速跑满 300Mbps 但看视频依然卡顿很常见——流媒体与网页加载更依赖「单线程吞吐」和低丢包，排查速度时应以单线程测速或实际 4K 起播码率为准。',
    keywords: ['速度突然下降', '节点变慢', '降速排查', '限速', '单线程测速', 'QoS', '晚高峰卡顿'],
    updatedAt: '2026-12-06',
    relatedArticleUrl: '/knowledge/troubleshooting/slow-node-speed-diagnosis/',
    relatedArticleTitle: '机场节点突发降速诊断清单与提速方法',
  },
];
