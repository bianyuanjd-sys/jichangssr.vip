import type { KnowledgeArticle } from './types';

export const catSubscribeArticles: KnowledgeArticle[] = [
  // =========================================================================
  // 1. KB-S02: subscription-vs-config-file
  // =========================================================================
  {
    slug: 'subscription-vs-config-file',
    categorySlug: 'subscribe',
    url: '/knowledge/subscribe/subscription-vs-config-file/',
    code: 'KB-S02',
    categoryName: '订阅与配置知识',
    title: '订阅链接和配置文件有什么区别？动态拉取与本地静态配置对比',
    seoTitle: '订阅链接和配置文件有什么区别？动态拉取与本地静态配置深度对比 | 机场SSR',
    metaDescription:
      '系统解析机场订阅链接与本地静态配置文件的底层差异：从HTTP动态下发、Header流量元数据、节点运维同步，到覆写脚本与混合管理方案的工程实践。',
    subtitle: '从 HTTP 动态下发机制到本地静态 YAML/JSON 文件，厘清两者在节点热更新、规则定制与容灾备份中的边界与配合方式。',
    primaryKeyword: '订阅链接和配置文件区别',
    secondaryKeywords: ['机场订阅链接原理', '静态配置文件', 'Clash配置文件', 'Mihomo覆写', '订阅URL'],
    searchIntent: '信息型 / 对比型：用户刚接触代理客户端，分不清面板里的“复制订阅”和“下载配置文件”该用哪一个，以及修改本地文件后为什么更新会丢失。',
    updatedAt: '2026-12-06',
    readTime: '9 分钟',
    author: '机场SSR技术编辑部',
    layoutKind: 'subscribe',
    entities: [
      { label: '核心对象', value: '远程订阅 URL vs 本地 YAML/JSON 配置文件' },
      { label: '同步方式', value: 'HTTP(S) 周期拉取 vs 手动导入/编辑' },
      { label: '代表格式', value: 'Base64 节点列表、Mihomo YAML、sing-box JSON' },
      { label: '典型风险', value: '订阅更新覆盖本地改动 / 静态文件节点失效失联' },
    ],
    sections: [
      {
        id: 'essence-difference',
        title: '一、本质差异：远程数据源与本地快照的分水岭',
        body: [
          '初次打开机场用户面板时，绝大多数人都会看到两个并列的按钮：一个是“一键导入/复制订阅链接”，另一个则是“下载配置文件”。表面上看，无论点击哪一个，最终都能让客户端出现一排可用节点，但在代理客户端的运行时架构里，这两者代表了截然不同的配置生命周期。',
          '订阅链接（Subscription URL）本质上是一条指向机场后端面板（如 V2Board、Xboard、SSPanel 等）的 HTTPS 接口地址，通常携带有用户专属的身份令牌（token）。当你把这条链接粘贴进 Clash Verge Rev、Shadowrocket 或 sing-box 客户端时，客户端并不会直接把 URL 当作代理规则执行，而是主动向该地址发起一次带有特定 User-Agent 请求头的 HTTP GET 请求。服务端识别到客户端类型与账号状态后，实时在内存中拼装出当前有效的节点列表、策略组和分流规则，并以文本流的形式下发给客户端，客户端再把这份下发结果缓存到本地目录中。',
          '与之相对，本地静态配置文件（Static Config File）是一份已经落地在硬盘上的完整文本快照，常见扩展名为 `.yaml`、`.yml`、`.json` 或 `.conf`。它与机场后端没有任何网络绑定关系：文件里写着什么服务器域名、端口号、加密密码和分流规则，代理内核启动时就一字不差地加载什么。即使机场面板正在维护、订阅域名遭到解析污染，或者你处于完全断网的局域网环境，只要本地静态文件还在，客户端依然能正常读取结构并启动内核。',
        ],
        subsections: [
          {
            id: 'http-header-metadata',
            title: '订阅响应头里藏着静态文件没有的“实时元数据”',
            body: [
              '订阅链接之所以在现代客户端中成为绝对主流，除了能自动同步节点变更外，还因为它在 HTTP 响应头（Response Headers）中携带了丰富的账号状态信息。最典型的字段是 `subscription-userinfo`，里面用分号隔开了 `upload`（已用上行字节）、`download`（已用下行字节）、`total`（套餐总流量字节）以及 `expire`（到期 Unix 时间戳）。',
              '客户端解析这个响应头后，就能直接在侧边栏渲染出流量进度条和到期倒计时；同时，`profile-update-interval` 响应头还能告诉客户端建议的自动刷新小时数，`content-disposition` 则负责提供默认的配置显示名称。如果你只是把机场生成的 YAML 文件单独下载到本地再拖进客户端，这些动态元数据就会彻底缺失，软件界面上既看不到剩余流量，也无法在套餐临期时发出提醒。',
            ],
          },
          {
            id: 'format-adaptation',
            title: '同一条订阅链接为何能适配不同客户端？',
            body: [
              '现代机场后端普遍实现了基于 User-Agent（UA）的内容协商机制。当你使用 Clash Verge Rev 拉取订阅时，请求头中会包含 `clash-verge` 或 `mihomo` 标识，服务端随即返回包含 `proxies`、`proxy-groups` 和 `rules` 的完整 Mihomo YAML 配置；当 iOS 端的 Shadowrocket 使用同一条链接发起请求时，服务端识别到 `Shadowrocket` 标识，就会自动切换输出 Base64 编码的标准 URI 节点列表；若是 sing-box 类客户端请求，则可能下发结构化的 JSON 出站数组。而静态配置文件一旦导出，其语法结构就被锁定在某一种内核规范里，跨客户端迁移时几乎无法直接复用。',
            ],
          },
        ],
        callout: {
          type: 'note',
          title: '技术实质提醒',
          text: '严格来说，代理内核（如 Mihomo、Xray、sing-box）永远只读取本地配置文件。订阅链接并不是替代配置文件，而是“自动生产并定时覆写本地配置文件的上游管道”。',
        },
      },
      {
        id: 'lifecycle-and-maintenance',
        title: '二、节点变动与运维同步：为什么静态配置容易“一夜全红”',
        body: [
          '理解了底层机制后，就能明白为什么机场运营方几乎都会强烈建议用户使用订阅链接。跨境代理线路并非一成不变的静态设施：入口中转机可能遭遇运营商路由波动或 DDoS 攻击，落地 IP 可能因流媒体风控而被更换，端口与传输层参数也可能在敏感时期紧急调整。',
          '在使用订阅链接的模式下，机场运维人员只需要在后台修改节点解析域名、更换中转端口或下线故障节点，用户端在下一次自动刷新或手动点击更新按钮后，几秒钟内就能获取全新拓扑，全程不需要重新核对任何参数。相反，如果你依赖的是一个月前下载的静态 YAML 文件，一旦机场更换了中转入口 IP、重置了节点 UUID 或淘汰了旧加密协议，本地文件里的所有对应条目就会瞬间失效，表现为测速全部超时（Timeout）或握手被重置（EOF）。',
          '不过，动态拉取并非全无代价。当机场后台的规则模板出现语法错误（例如缩进错位、引用了不存在的策略组名），或者运维人员误操作清空了某个分组时，订阅自动更新会把这份有缺陷的配置直接同步到你的设备，导致原本正常的网络突然中断。而静态配置文件因为不会擅自改动，反而具备极高的确定性——只要节点本身没变，昨天能跑通的配置，今天依然百分之百能跑通。',
        ],
        codeBlock: {
          lang: 'http',
          title: '典型订阅接口响应头与动态下发结构示例',
          code: `HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8
Content-Disposition: attachment; filename*=UTF-8''MainAirport-2026
Profile-Update-Interval: 24
Subscription-Userinfo: upload=12884901888; download=94489280512; total=322122547200; expire=1798761599

# 下方为服务端实时渲染的 Mihomo 配置片段
mixed-port: 7897
mode: rule
proxies:
  - name: "香港 IEPL-01"
    type: vless
    server: hk-entry-01.example-edge.net
    port: 443
    uuid: "a1b2c3d4-xxxx-xxxx-xxxx-1234567890ab"
    network: tcp
    tls: true
    flow: xtls-rprx-vision`,
        },
      },
      {
        id: 'override-trap-and-hybrid',
        title: '三、本地修改被冲掉怎么办？覆写机制与混合管理方案',
        body: [
          '许多进阶用户在使用订阅链接时会踩到一个经典坑：明明自己在客户端里点开“编辑文件”，辛辛苦苦加了十几条公司内网直连规则，或者把默认 DNS 改成了自定义的 DoH 服务器，结果第二天早上客户端自动更新了一次订阅，所有手动修改瞬间人间蒸发。',
          '这并非软件 Bug，而是订阅更新的默认行为逻辑——每次拉取成功后，客户端都会用服务端返回的完整文本直接覆盖本地缓存文件。如果为了保留自定义规则而彻底放弃订阅链接、改用纯静态配置文件，又会重新陷入“节点一换就得手动重填”的运维泥潭。',
          '现代主流客户端（如 Clash Verge Rev、Mihomo Party、FlClash）给出的标准工程解法是“订阅拉取 + 覆写（Merge / Script）”分离架构，或者在静态主配置中引入 `proxy-providers`（外部节点集）。在这两种模式下，节点清单依然由机场订阅动态维护，而你的自定义分流规则、DNS 防泄漏参数、TUN 网卡配置和个人策略组则存放在独立的覆写文件或主配置骨架中。每次订阅刷新时，客户端先拉取最新节点，再自动把你的覆写补丁叠加上去，真正做到“节点随机场自动变，规则永远按我的来”。',
        ],
        steps: [
          {
            num: '01',
            title: '评估你的核心诉求',
            detail: '若仅需日常稳定联网、不打算手写复杂规则，直接导入机场原生订阅链接即可，省心且能自动跟踪线路维护。',
          },
          {
            num: '02',
            title: '需要自定义规则时启用全局/局部覆写',
            detail: '在 Clash Verge Rev 中右键已导入的订阅，选择“编辑扩展覆写配置（Merge）”或“扩展脚本（Script）”，将自定义 `rules` 或 `dns` 写入独立补丁文件，而非直接修改主 YAML。',
          },
          {
            num: '03',
            title: '多机场聚合场景改用静态骨架 + Proxy-Providers',
            detail: '新建一份本地静态配置文件，仅编写自己的策略组、规则集与 DNS 设置，然后通过 `proxy-providers` 字段分别引用多家机场的订阅链接，实现多源节点热更新与统一规则调度。',
          },
          {
            num: '04',
            title: '建立离线静态备份以应对极端失联',
            detail: '每当主力订阅更新正常时，顺手导出一份完整的静态 YAML 保存在加密网盘或本地安全目录；遇到机场面板维护或订阅域名暂时失效时，可直接导入该静态快照应急，同时避免在网络波动期反复覆盖坏配置。',
          },
        ],
        subsections: [
          {
            id: 'proxy-provider-architecture',
            title: '进阶实践：用静态配置文件挂载动态节点源',
            body: [
              '在 Mihomo 内核中，`proxy-providers` 是一种极其优雅的折中设计。你可以把本地静态文件当作“总控室”，里面定义好完整的 `rule-providers`、分流策略组、Fake-IP 过滤清单和自定义 DNS 策略，却不硬编码任何一条具体节点的 IP 或端口。相反，你只在 `proxy-providers` 区块里填入机场订阅 URL 和刷新间隔（如 `interval: 86400`），内核就会在后台独立更新节点缓存文件，而不会触碰你的主配置哪怕一个字符。这种做法既消除了订阅覆盖本地修改的隐患，又完美支持将两家甚至三家不同机场的节点融合进同一个自动测速组里。',
            ],
          },
        ],
      },
      {
        id: 'security-and-offline',
        title: '四、隐私安全与离线容灾：两种模式的风险边界',
        body: [
          '从安全视角审视，订阅链接与静态配置文件的风险点也完全不同。订阅链接之所以敏感，是因为它把账号鉴权凭证直接编码在了 URL 查询参数中。任何人只要拿到你的订阅地址，不仅能实时拉取你当前的所有节点，还能在你续费、换套餐后持续白嫖你的流量，甚至通过高频刷取接口触发机场风控封号。因此，订阅链接严禁直接发在公开群聊、截图时务必打码，且一旦怀疑泄露应第一时间在机场面板点击“重置订阅地址”。',
          '本地静态配置文件虽然不会自动向外界发起订阅请求，但文件内部同样以明文形式保存着所有节点的服务器地址、端口、UUID 或 Shadowsocks 密码。如果你把静态配置文件直接同步到未加密的公共 GitHub 仓库、或者误传给陌生人排错，后果同样是节点凭证全盘暴露。区别在于，静态文件泄露的是“某一时刻的节点快照”，如果机场后续更换了密码或端口，旧静态文件会自然失效；而订阅链接泄露则相当于把家门钥匙的自动复刻机交给了别人。',
          '在离线容灾方面，静态配置文件具有不可替代的战略价值。在跨国出差、校园网受限或机场主域名遭遇临时屏蔽的场景下，客户端如果刚好触发了自动更新并拉取到一份被劫持的错误页面（如运营商拦截 HTML），部分老旧客户端可能会清空原有缓存导致彻底断网。此时，手头保留一份验证可用的本地静态配置文件，就能在几秒内恢复基础代理连通性，再借助恢复后的代理通道去拉取新的订阅域名。',
        ],
        callout: {
          type: 'warning',
          title: '排错与分享时的脱敏底线',
          text: '向他人求助排查配置问题时，切勿直接发送完整订阅链接或未经脱敏的静态 YAML 文件。请仅截取 `rules`、`dns` 或 `proxy-groups` 片段，并抹除 `server`、`uuid`、`password` 及订阅 `token` 字段。',
        },
      },
    ],
    comparisonTable: {
      caption: '订阅链接（动态拉取）与本地静态配置文件核心维度对比',
      headers: ['对比维度', '订阅链接（Subscription URL）', '本地静态配置文件（YAML / JSON）', '静态骨架 + Proxy-Providers'],
      rows: [
        ['节点同步能力', '自动或一键拉取最新节点，紧跟机场运维变更', '完全静止，节点换 IP 或改端口后立即失效', '节点动态刷新，主结构保持静止'],
        ['账号元数据展示', '支持通过响应头显示已用流量与到期时间', '不支持，客户端无法感知套餐余量', '支持部分内核解析 provider 流量信息'],
        ['本地定制保留', '直接改主文件会在下次更新时被覆盖，需配合覆写', '永久保留所有手工修改，绝对可控', '规则与 DNS 永久保留，节点独立更新'],
        ['多客户端适配', '服务端按 User-Agent 自动输出对应格式', '强绑定单一内核语法，跨软件需手动转换', '绑定特定内核（如 Mihomo/sing-box）'],
        ['面板故障容灾', '面板宕机或域名受阻时无法更新（保留旧缓存）', '零外部依赖，随时可离线导入恢复', '主配置离线可用，节点沿用本地缓存'],
        ['典型适用人群', '绝大多数日常用户与新手', '自建单节点用户、离线备份、企业内网分发', '多机场聚合与深度规则定制玩家'],
      ],
    },
    prosCons: {
      pros: [
        '订阅链接能无缝同步机场的节点扩容、中转切换与协议升级，大幅降低日常维护成本',
        '支持 HTTP 响应头透传套餐流量与有效期，免去频繁登录网页后台核查的麻烦',
        '本地静态配置文件拥有 100% 的结构确定性，不受远端模板改动或网络更新失败影响',
        '结合覆写脚本或 proxy-providers 后，可同时兼顾动态节点更新与个人规则沉淀',
      ],
      cons: [
        '纯订阅模式下直接修改本地配置容易在自动刷新后丢失，新手常误以为软件故障',
        '纯静态配置文件在面对机场线路调整时极易大面积超时，长期维护效率低下',
        '订阅 URL 一旦泄露等同于长期暴露账号权限，必须及时在后台重置令牌',
      ],
    },
    scenarios: [
      {
        title: '日常通勤与多设备办公',
        desc: '优先直接使用机场原生订阅链接，并将自动更新周期设为 24 小时，确保手机与电脑始终同步最新低延迟中转入口。',
      },
      {
        title: '开发者需要叠加内网直连与自定义 DNS',
        desc: '采用“订阅链接 + 扩展覆写（Merge/Script）”模式，既享受机场节点自动维护，又能永久锁定公司内网域名直连规则与开发工具分流。',
      },
      {
        title: '自建 VPS 或高敏离线备份场景',
        desc: '自建单节点服务器地址长期不变，直接使用本地静态配置文件更简洁可靠；主力机场用户也应定期导出一份静态文件作应急冷备。',
      },
    ],
    relatedFaqIds: ['faq-45', 'faq-40', 'faq-55'],
    relatedArticleUrls: [
      { label: 'SSR/机场订阅完全使用指南', href: '/articles/ssr-subscription-guide/' },
      { label: '机场订阅如何更新？周期与备用域名策略', href: '/knowledge/subscribe/how-to-update-subscription/' },
      { label: 'Clash Verge Rev 订阅导入与覆写教程', href: '/knowledge/clients/clash-verge-rev-subscription/' },
      { label: 'Mihomo 配置文件结构深度解析', href: '/knowledge/clients/mihomo-config-explained/' },
    ],
    sources: [
      'Mihomo (Clash.Meta) 官方文档：Proxy Providers 与配置合并规范',
      'sing-box 官方文档：Outbound 与 Configuration Structure 说明',
      'HTTP Content Negotiation (RFC 9110) 与常见代理订阅响应头约定',
    ],
  },

  // =========================================================================
  // 2. KB-S03: how-to-update-subscription
  // =========================================================================
  {
    slug: 'how-to-update-subscription',
    categorySlug: 'subscribe',
    url: '/knowledge/subscribe/how-to-update-subscription/',
    code: 'KB-S03',
    categoryName: '订阅与配置知识',
    title: '机场订阅如何更新？自动刷新周期、通过代理更新与备用域名策略',
    seoTitle: '机场订阅如何更新？自动刷新周期、通过代理更新与备用域名策略 | 机场SSR',
    metaDescription:
      '全面讲解机场订阅更新的正确姿势：合理设置自动刷新周期、开启通过代理更新解决直连超时、识别缓存未生效问题，以及备用域名与防失联应急策略。',
    subtitle: '掌握手动刷新、定时轮询、代理通道更新与多域名容灾，避免因节点过期或订阅域名受阻导致突然断网。',
    primaryKeyword: '机场订阅如何更新',
    secondaryKeywords: ['订阅自动更新周期', '通过代理更新订阅', '机场备用域名', '订阅更新失败', 'Clash更新订阅'],
    searchIntent: '操作型 / 排错型：用户发现节点变慢或大面积超时，想知道怎么正确更新订阅、多久更新一次合适，以及为什么直连更新总是报错。',
    updatedAt: '2026-12-06',
    readTime: '9 分钟',
    author: '机场SSR技术编辑部',
    popular: true,
    layoutKind: 'subscribe',
    entities: [
      { label: '核心动作', value: '手动即时拉取 / 后台定时轮询' },
      { label: '推荐周期', value: '12 ~ 24 小时（避免过频触发风控）' },
      { label: '关键选项', value: '通过当前代理更新（Use Proxy for Update）' },
      { label: '容灾机制', value: '备用订阅域名、防失联发布页、静态快照' },
    ],
    sections: [
      {
        id: 'when-and-why-update',
        title: '一、什么时候必须更新订阅？识别节点过期的 4 个信号',
        body: [
          '不少用户在首次导入机场订阅并顺利连上网之后，就再也没有点过“更新”按钮，直到某天晚上突然发现所有香港、日本节点全部延迟变红，才怀疑是不是机场跑路了。实际上，在绝大多数情况下，机场线路依然正常运转，只是你本地缓存的旧配置已经跟不上服务端的最新调度。',
          '机场后台之所以需要频繁微调配置，通常出于四类运维原因：第一，上游中转机房更换入口 IP 或升级 BGP 线路；第二，部分落地节点的流媒体解锁失效，运维临时切换了新落地并更新了节点名称或端口；第三，你在套餐到期后刚刚完成续费、升级了更高等级的专线分组，或者购买了额外流量包，旧缓存里的节点权限尚未刷新；第四，遇到全网网络波动期，机场紧急切换了混淆参数、传输层协议或备用端口。',
          '当你观察到以下四个典型信号时，第一反应应当是执行订阅更新，而不是急着重装客户端：一是原本稳定的整组区域节点（例如全部新加坡节点）同时出现超时或 TCP 握手失败；二是机场公告频道发布了线路维护、新节点上线或入口迁移通知；三是你在面板重置了连接密码/UUID，导致现有客户端认证全部被拒；四是客户端显示的已用流量或到期日期明显停留在几天之前，与网页端面板数据不一致。',
        ],
        subsections: [
          {
            id: 'update-does-not-break-session',
            title: '更新订阅会立刻踢断正在进行的下载或会议吗？',
            body: [
              '这取决于客户端的内核重载机制。以 Mihomo（Clash.Meta）内核为例，执行订阅更新并重载配置（Reload Config）时，内核会重建出站代理池与规则树，大多数客户端默认会关闭旧的代理连接以应用新路由，因此正在进行的视频会议、SSH 终端或大文件断点续传可能会出现 1 至 3 秒的瞬断重连。为了避免干扰关键工作，建议避开线上会议、远程桌面或实时游戏对局期间手动刷新订阅，并将后台自动更新设置在日常空闲时段触发。',
            ],
          },
        ],
      },
      {
        id: 'auto-refresh-interval',
        title: '二、自动刷新周期怎么定？别把间隔设得太短',
        body: [
          '现代代理客户端几乎都内置了“定时自动更新订阅”功能，允许用户按分钟或小时设定轮询周期。很多强迫症用户喜欢把更新间隔改成 1 小时甚至 15 分钟，认为这样就能时刻保持节点处于最新状态。然而从工程实践来看，过短的刷新周期不仅毫无必要，反而会引发一系列隐性麻烦。',
          '首先，机场的订阅下发接口普遍部署在 Cloudflare CDN 或带有频率限制（Rate Limit）的反代网关之后。如果你在电脑、手机、平板、软路由等四五台设备上同时把刷新间隔设成 30 分钟，再叠加客户端唤醒时的补拉请求，极易触发服务端的防 CC 攻击策略，返回 `HTTP 429 Too Many Requests` 或 `403 Forbidden`，轻则单次更新失败，重则导致你的本地出口 IP 被防火墙临时封禁数小时。',
          '其次，频繁重载内核会导致正在使用的 TCP 长连接周期性闪断，并反复重置 `url-test` 测速缓存，让代理策略组每隔一小段时间就重新测速切线，反而破坏了网络稳定性。综合机场线路的实际变更频率与客户端资源开销，最合理的自动更新策略是分级设定：桌面端主力设备设置为 `12` 至 `24` 小时（即 720 至 1440 分钟）；移动端（Shadowrocket、Stash 等）建议设置为 `24` 小时或开启“打开应用时按需更新”，以减少后台唤醒耗电；如果机场本身运维极为稳定、数月不变动节点，设为 `48` 至 `72` 小时也完全够用。',
        ],
        callout: {
          type: 'tip',
          title: '尊重服务端的 Profile-Update-Interval 建议值',
          text: '如果客户端支持自动读取响应头中的 `profile-update-interval`（通常为 24 小时），直接保留默认同步策略往往是最稳妥的选择，既能及时获取维护通知，又不会触碰服务端的接口限流红线。',
        },
      },
      {
        id: 'update-via-proxy',
        title: '三、“通过代理更新”与“直连更新”的博弈策略',
        body: [
          '订阅更新失败的最常见根因，并不是订阅链接本身失效，而是客户端发起请求时走错了网络通道。许多机场的主订阅域名在部分地区运营商网络下会遭遇 DNS 污染、SNI 阻断或国际出口高丢包，表现为直接点击更新时一直转圈，最终弹出 `EOF`、`TLS handshake timeout` 或 `connection reset by peer`。',
          '针对这一痛点，Clash Verge Rev、v2rayN、Shadowrocket 等客户端都提供了“通过代理更新（Use Proxy / 通过当前代理拉取）”开关。开启后，客户端会先借用本地已经在运行的代理端口（如 `127.0.0.1:7897`）把订阅更新请求发往海外节点，再由海外节点去访问机场的订阅服务器。因为海外节点访问 Cloudflare 或境外源站几乎没有阻断且链路极短，原本直连必败的更新请求往往能在 1 秒内毫秒级完成。',
          '但这里存在一个经典的“鸡生蛋、蛋生鸡”死锁陷阱：假如你的现有节点已经全部失效，此时又强制开启了“仅通过代理更新”，客户端把更新请求塞进已经不通的代理隧道里，结果必然是 100% 报错超时。正确的操作逻辑应当是分层回退：日常节点可用时，优先勾选“通过代理更新”以绕过国内运营商干扰；一旦遇到全部节点瘫痪，则必须先临时关闭系统代理与“通过代理更新”选项，切换回直连模式并配合机场提供的国内优化备用订阅域名，或者借用手机 5G 流量/备用机场通道完成拉取。',
        ],
        steps: [
          {
            num: '01',
            title: '核查当前代理通道是否仍能连通',
            detail: '先对任意主力节点执行一次延迟测试或打开一个常规海外网页。只要还有哪怕 1 个可用节点，就说明可以走代理通道安全更新。',
          },
          {
            num: '02',
            title: '在订阅设置中开启“通过代理更新”',
            detail: '以 Clash Verge Rev 为例，进入“订阅”页面，右键目标配置选择“编辑信息”，勾选“使用代理更新（Use Proxy）”并保存。',
          },
          {
            num: '03',
            title: '执行刷新并验证节点与时间戳变化',
            detail: '点击刷新图标，确认右上角提示“更新成功”，同时观察节点列表底部的“更新时间”是否变为当前分钟，防止界面仍停留在旧缓存。',
          },
          {
            num: '04',
            title: '全节点失联时切换直连 + 备用域名',
            detail: '若所有节点均已超时，先取消勾选“使用代理更新”并关闭系统代理，替换为机场公告提供的国内直连优化订阅域名后再次拉取；拉取成功后立即恢复代理更新模式。',
          },
        ],
        codeBlock: {
          lang: 'yaml',
          title: '在 Mihomo proxy-providers 中显式指定订阅拉取策略',
          code: `proxy-providers:
  main-airport:
    type: http
    # 建议优先填写机场提供的国内可达备用订阅域名，或结合 proxy 字段走备用节点拉取
    url: "https://sub-mirror.example-panel.com/api/v1/client/subscribe?token=YOUR_TOKEN"
    path: ./providers/main-airport.yaml
    interval: 86400
    # 当通过备用机场拉取主机场订阅时，可指定 proxy: "Backup-Node"
    # proxy: DIRECT
    header:
      User-Agent:
        - "clash-verge/v2.2.3"
    health-check:
      enable: true
      url: "https://www.gstatic.com/generate_204"
      interval: 600`,
        },
      },
      {
        id: 'backup-domain-strategy',
        title: '四、备用域名与防失联体系：成熟用户的四层保险',
        body: [
          '真正有经验的长期用户，从来不会把所有鸡蛋放在单一订阅域名里。机场域名本身属于高频变动资源，主站域名一旦遭遇 DNS 屏蔽或域名注册商暂停解析，即便底层几十条 IEPL 专线节点依然坚挺，你也会因为打不开面板、拉不到新订阅而陷入被动。',
          '构建防失联更新体系的第一层，是主动收藏机场官方的“永久发布页”与通知渠道（如 Telegram 公告频道、邮件通知或加密导航页）。大多数正规机场都会准备 2 至 3 个独立后缀的备用订阅域名，这些域名指向同一套后端数据库，你的 `token` 完全通用——很多时候根本不需要重新登录面板，只需把旧订阅链接里的主域名替换成公告里的新备用域名，刷新即可立刻恢复。',
          '第二层保险是配置“主力机场 + 低成本按量备用机场”的双订阅架构。备用机场不需要买高价月付，买一份永不过期的按量计费流量包（例如 10~20 元的几十 GB 不限时套餐）导入客户端作为二号配置即可。每当主力机场因为节点全换导致无法通过代理更新时，你只需花 5 秒钟切到备用机场，打开代理，再给主力机场点一下“通过代理更新”，就能瞬间打破死锁，彻底告别断网焦虑。',
          '第三层则是检查客户端的 User-Agent 伪装与系统时间。部分机场后端会拦截默认的空 UA 或老旧 Clash 内核标识，导致更新返回空白配置；另外，如果电脑主板电池耗尽导致系统时间偏差超过 5 分钟，HTTPS 证书校验和 TLS 握手都会直接失败，连带引发订阅更新报错。排查更新故障时，顺手校准系统时间往往能省下半小时弯路。',
        ],
        subsections: [
          {
            id: 'multi-device-sync-habit',
            title: '多设备用户如何避免“电脑能用、手机失联”？',
            body: [
              '很多人在电脑端更新了最新订阅后，忘了同步更新手机端或平板端的 Shadowrocket、Clash Meta for Android，结果出门在外切换 5G 网络时发现手机全部节点超时。建议在更换了备用订阅域名或重置过订阅链接后，利用跨端剪贴板或加密笔记同步最新 URL，第一时间完成手机与电脑的双端刷新，并在移动端开启“按需手动更新 + 24 小时后台静默刷新”，确保随时外出都处于可用状态。',
            ],
          },
        ],
        callout: {
          type: 'warning',
          title: '警惕非官方渠道搜索到的“最新域名”',
          text: '切勿通过搜索引擎随意点击来路不明的“某机场最新官网”钓鱼页面，也不要把自己的订阅 token 填入陌生网站测试。所有备用域名都必须以机场原有公告频道、注册邮箱推送或已知可信发布页为准。',
        },
      },
    ],
    comparisonTable: {
      caption: '不同订阅更新方式与刷新通道的适用场景对比',
      headers: ['更新策略', '网络路径', '优点', '潜在风险与局限', '推荐场景'],
      rows: [
        ['直连手动更新', '本地网络 → 订阅服务器', '不依赖现有节点，操作直观', '主域名受阻时极易超时或 TLS 报错', '首次导入或全节点失效时的应急排查'],
        ['通过代理更新', '本地 → 现有节点 → 订阅服务器', '绕过国内运营商干扰，成功率极高', '所有现有节点均失效时会陷入死锁', '日常主力维护的最优默认方式'],
        ['12~24 小时自动轮询', '客户端后台定时触发', '无感同步线路变更，省心省力', '若恰逢远端模板出错可能覆盖本地好配置', '桌面端长期挂机用户'],
        ['高频率轮询（< 1 小时）', '高频后台请求', '理论上最快感知节点变动', '易触发 429 限流、频繁重载导致长连接闪断', '不推荐任何日常用户使用'],
        ['双机场交叉更新', '备用机场节点 → 主力订阅源', '彻底破解“无网无法更新”死锁', '需额外维护一份低成本按量备用订阅', '对网络连续性要求高的工作/开发场景'],
      ],
    },
    prosCons: {
      pros: [
        '合理的 12~24 小时定时更新能自动消化机场日常维护，几乎无感应对入口迁移',
        '开启“通过代理更新”可显著消除国内弱网与 DNS 污染导致的拉取超时',
        '双订阅交叉容灾与备用域名收藏能在主域名失效时 1 分钟内恢复连通',
      ],
      cons: [
        '盲目缩短自动刷新间隔不仅无法提升网速，还会触发机场防火墙限流与断连',
        '在全节点已失效状态下未关闭“通过代理更新”，会造成持续报错的逻辑死锁',
        '更新触发内核重载时会短暂中断现有长连接，不适合在会议或对局中执行',
      ],
    },
    scenarios: [
      {
        title: '晚高峰发现大批节点突然变红',
        desc: '先保留尚可连通的 1 个节点，开启“通过代理更新”手动刷新订阅，通常 5 秒内即可同步到机场新切换的中转入口。',
      },
      {
        title: '套餐续费或升级专线等级后节点未变化',
        desc: '面板账单生效后本地客户端不会自动感知，必须手动点击一次订阅刷新，才能拉取到新权限对应的专线节点与最新到期时间。',
      },
      {
        title: '出差换网络后直连更新持续报 TLS 超时',
        desc: '先切至低成本按量备用机场建立海外通路，再通过代理更新主力订阅；若无备用机场，则查收官方公告替换为国内直连备用域名。',
      },
    ],
    relatedFaqIds: ['faq-42', 'faq-47', 'faq-55', 'faq-79'],
    relatedArticleUrls: [
      { label: '订阅更新失败怎么办？全链路排查手册', href: '/knowledge/troubleshooting/subscription-update-failed/' },
      { label: '订阅链接和配置文件有什么区别？', href: '/knowledge/subscribe/subscription-vs-config-file/' },
      { label: 'Clash Verge Rev 订阅导入与管理教程', href: '/knowledge/clients/clash-verge-rev-subscription/' },
      { label: 'SSR/机场订阅完全使用指南', href: '/articles/ssr-subscription-guide/' },
    ],
    sources: [
      'Clash Verge Rev 官方文档：Profile Update Settings 与 Use Proxy 机制',
      'Mihomo Proxy-Providers 健康检查与定时拉取参数规范',
      'Cloudflare Rate Limiting 与 HTTP 429/403 常见触发原因分析',
    ],
  },

  // =========================================================================
  // 3. KB-S04: what-is-subscription-converter
  // =========================================================================
  {
    slug: 'what-is-subscription-converter',
    categorySlug: 'subscribe',
    url: '/knowledge/subscribe/what-is-subscription-converter/',
    code: 'KB-S04',
    categoryName: '订阅与配置知识',
    title: '订阅转换是什么？原理、使用场景与第三方后端隐私风险防范',
    seoTitle: '订阅转换是什么？原理、使用场景与第三方后端隐私风险防范 | 机场SSR',
    metaDescription:
      '深度拆解代理订阅转换（Subconverter）的工作原理、跨客户端协议翻译、自定义分流规则套用方法，以及使用公共第三方转换后端的隐私泄露风险与自建防范方案。',
    subtitle: '揭开 Subconverter 中间件的黑盒：弄清什么时候真正需要转换、如何套用高阶规则模板，以及怎样避免订阅令牌在陌生服务器上裸奔。',
    primaryKeyword: '订阅转换是什么',
    secondaryKeywords: ['Subconverter原理', '订阅转换安全吗', '公共订阅转换风险', '自建订阅转换', 'Clash订阅转换'],
    searchIntent: '信息型 / 安全决策型：用户听说可以用在线工具把订阅转换成 Clash/sing-box 格式或套用 ACL4SSR 规则，但担心把自己的机场链接填进陌生网站会泄露隐私或被盗用流量。',
    updatedAt: '2026-12-06',
    readTime: '10 分钟',
    author: '机场SSR技术编辑部',
    layoutKind: 'subscribe',
    entities: [
      { label: '核心工具', value: 'Subconverter / Sub-Store / 客户端内置解析' },
      { label: '工作原理', value: '拉取源订阅 → 解析节点对象 → 注入规则模板 → 重新序列化输出' },
      { label: '核心风险', value: '第三方后端明文截留订阅 URL 与节点鉴权令牌' },
      { label: '安全替代', value: '优先原生订阅、本地覆写、自建 Docker 后端或本地 Sub-Store' },
    ],
    sections: [
      {
        id: 'what-is-subconverter',
        title: '一、订阅转换到底在“转”什么？拆解中间件的完整工作流',
        body: [
          '在代理工具生态里，不同客户端各自为政的现象持续了近十年：V2RayN 习惯读取 Base64 编码的 `vmess://` 或 `vless://` 链接串，Clash / Mihomo 要求结构严谨的 YAML 文档，Surge 和 Quantumult X 偏爱 INI 风格的分段配置，而新一代 sing-box 内核则严格采用 JSON 语法。如果你的机场后台只提供某一种老旧格式，或者你手里攒了三个不同来源的自建节点想塞进同一个客户端，直接复制粘贴往往会换来一句冷冰冰的“解析失败”。',
          '订阅转换（Subscription Converter，最具代表性的开源实现是 C++ 编写的 `subconverter` 以及现代 Node.js 生态的 `Sub-Store`）正是为解决这种“方言不通”而诞生的翻译中间件。它的工作流非常直观，分为四个串联步骤：第一步，你把原始订阅链接（或多个单节点 URI）作为查询参数，加上目标客户端类型（如 `target=clash`）和远程规则模板地址（如 `config=ACL4SSR_Online.ini`），拼接成一条全新的“转换后订阅链接”。',
          '第二步，当你的代理客户端去拉取这条新链接时，请求并不是直接发给机场，而是发给了运行转换服务的后端服务器。第三步，转换后端代替你向机场拉取原始节点数据，在内存中剥离旧外壳、提取出所有节点的协议、地址、端口、加密方式和传输层参数，再按照你指定的远程规则模板自动生成“按地区分组”“流媒体解锁”“AI 服务专用”等策略组，最后序列化为目标客户端能看懂的 YAML 或 JSON 文本。第四步，后端把这份成品下发给你的客户端，同时透传原有的流量统计响应头。',
        ],
        subsections: [
          {
            id: 'frontend-vs-backend',
            title: '分清“前端网页”与“转换后端”：真正触碰你链接的是后端',
            body: [
              '很多新手看到一些界面漂亮的在线订阅转换网页，以为只要网页打开速度快就安全。其实在线转换服务大多采用前后端分离架构：你在浏览器里看到的输入框只是纯静态网页前端（例如 `sub-web`），它的唯一作用是帮你把原始 URL 进行 `encodeURIComponent` 编码并拼成一条长链接，前端本身并不一定接触数据；而真正拿着你的明文订阅地址去访问机场、读取所有节点密码并生成最终配置表的，是参数里指定的那个“后端地址（Backend URL）”。因此，评估安全性时，盯紧的永远是最终生成的订阅链接开头指向哪个域名，而不是生成页面长得漂不漂亮。',
            ],
          },
        ],
        codeBlock: {
          lang: 'text',
          title: '一条标准 Subconverter 转换链接的拆解结构',
          code: `https://sub.your-own-server.com/sub?
  target=clash                                      # 目标格式：clash / singbox / surge / quanx
  &url=https%3A%2F%2Fairport.com%2Fsub%3Ftoken%3Dxxx # URL 编码后的原始订阅地址（支持用 | 拼接多个）
  &config=https%3A%2F%2Fraw.githubusercontent.com%2F...%2FACL4SSR_Online_Full.ini  # 远程规则模板
  &emoji=true                                       # 为节点名称自动补全国旗 Emoji
  &list=false                                       # false 输出完整配置；true 仅输出 proxy-provider 节点段
  &udp=true                                         # 强制为转换后的节点开启 UDP 转发支持
  &scv=false                                        # 是否跳过 TLS 证书校验（安全起见务必保持 false）`,
        },
      },
      {
        id: 'legitimate-use-cases',
        title: '二、哪些场景真的需要订阅转换？哪些时候纯属画蛇添足？',
        body: [
          '放在五年前，订阅转换几乎是 Clash 用户的必备动作，因为当时大量小机场只提供 SSR 或 V2RayN 的 Base64 节点列表，根本不输出 Clash YAML。但到了今天，主流机场面板（V2Board、Xboard、SSPanel-UIM 等）早已原生内置了按 User-Agent 自适应下发功能，甚至直接附带了维护良好的 Mihomo 与 sing-box 规则模板。',
          '如果你只是单机场日常上网，机场原生下发的配置已经包含清晰的国内外分流、自动测速和常用软件分组，再去多绕一道第三方订阅转换，不仅平白增加了一层网络故障点（一旦转换后端宕机，你的订阅就跟着更新失败），还会带来额外的隐私暴露风险，甚至因为老旧转换后端不认识 VLESS + REALITY、Hysteria2 或 AnyTLS 等新协议，导致转换后大量高速新节点凭空消失。',
          '真正值得动用订阅转换的典型场景主要有四类：第一，机场原生配置极其简陋（例如只有裸节点列表、缺少流媒体或 AI 分流组），你需要套用社区成熟的规则模板；第二，你同时购买了两家以上机场，或者混用了自建 VPS 节点，希望通过转换工具把多个异构源合并成一条统一订阅，并按正则自动过滤掉“剩余流量”“过期时间”等无效提示节点；第三，你使用的特定客户端（如 sing-box 早期配置、Surge、Stash）与机场默认下发语法不兼容，必须做字段映射；第四，你需要精细化重命名节点或批量开启 UDP、修改 `tfo`（TCP Fast Open）参数。',
        ],
        callout: {
          type: 'note',
          title: '新协议兼容性警示',
          text: '许多停止维护的公共 `subconverter` 实例仍停留在旧版本，无法解析 `VLESS + REALITY`、`Hysteria2`、`TUIC v5` 或 `Shadowsocks-2022` 节点，转换时会直接静默丢弃这些节点。如果你发现转换后节点数量缩水一半，大概率就是转换后端内核过旧。',
        },
      },
      {
        id: 'privacy-risks-deep-dive',
        title: '三、把订阅链接交给公共第三方后端，究竟有多危险？',
        body: [
          '从网络通信原理来看，使用任何非本人控制的公共在线订阅转换后端，在密码学意义上都等同于“向一个完全陌生的服务器主动交出你的完整账号钥匙”。因为转换后端必须能读懂你的订阅内容才能完成翻译，所以它必然能在请求日志或内存中以明文看到你的原始订阅 URL、用户 Token、所有节点的服务器 IP、端口、UUID、密码以及你的套餐流量余量。',
          '在现实灰产中，恶意或被入侵的公共转换后端存在三种已被反复证实的滥用模式。第一种是“静默偷跑流量（订阅收割）”：恶意后端脚本会自动记录每一个提交上来的有效机场订阅，将其归入共享节点池或转卖给低价黑产软件。用户往往过了一周才发现自己明明没看 4K 视频，300GB 套餐流量却在深夜凭空蒸发，或者触发了机场的“多 IP 并发审计”惨遭封号。',
          '第二种风险是“规则投毒与恶意节点劫持”：当你的客户端从第三方后端拉取生成的 YAML 配置文件时，后端完全有能力在成千上万行分流规则里悄悄塞入几条定向劫持规则，或者把某个关键银行、加密货币交易所、邮箱域名的流量导向攻击者控制的中间人代理节点，借机窃取 Cookie、明文凭证甚至实施钓鱼替换。由于普通用户极少逐行审计转换后的数千行 YAML，这种投毒具有极强的隐蔽性。',
          '第三种则是“被动连坐与可用性崩塌”：即便某位博主搭建的公益转换后端本身并无恶意，由于服务器面向全网开放且缺乏严格鉴权，极易成为黑客扫描渗透的高价值目标，或者因为被海量用户高频调用而突然关停，导致你的客户端连续几天无法刷新节点。',
        ],
        subsections: [
          {
            id: 'how-to-check-leak',
            title: '如果曾经用过陌生公共转换，现在该怎么止损？',
            body: [
              '如果你过去曾把主力机场订阅粘贴进搜索引擎随便找的公共转换网站，最稳妥的止损步骤只需两分钟：第一，立即登录机场用户面板，找到“重置订阅链接 / 重置连接凭证（Reset Subscription & UUID）”按钮并执行重置，让旧链接和旧密码彻底作废；第二，核对面板里的最近流量消耗曲线与在线设备 IP 记录，确认没有异常白嫖；第三，将重置后的全新原生订阅重新导入你的客户端，以后切勿再提交给任何不可信的公共后端。',
            ],
          },
        ],
      },
      {
        id: 'safe-alternatives',
        title: '四、零信任防范方案：不依赖公共后端的四条安全路径',
        body: [
          '既然现代代理工具已经高度进化，普通用户与进阶玩家完全有办法在不把订阅交出家门的前提下，实现同样甚至更强大的分流与聚合体验。以下四条方案按上手门槛从低到高排列，你可以直接对号入座。',
          '方案一是“原生订阅 + 客户端本地覆写（Merge / Script）”。如今 Clash Verge Rev、Mihomo Party、FlClash 等桌面端以及 Stash、Shadowrocket 等移动端均原生支持本地脚本覆写。你直接导入机场原生订阅，所有的规则增删、策略组重组、AI 分流与广告拦截都在你自己的电脑或手机内存中本地完成，订阅链接全程只与机场服务器通信，零第三方经手。',
          '方案二是“本地运行 Sub-Store”。Sub-Store 是一款专为现代多协议（全面支持 VLESS REALITY、Hysteria2、sing-box）设计的订阅管理工具，它既可以作为 Loon、Surge、Shadowrocket、Stash 的本地插件运行，也可以通过一行 Docker 或 Node.js 命令部署在你自己的电脑、NAS 或软路由上，所有节点筛选、正则重命名和跨平台导出都在内网闭环完成。',
          '方案三是“使用自有 VPS 或 Serverless 自建私有转换后端”。如果你手里有闲置的海外小鸡（VPS）或家庭软路由，利用 Docker 几分钟就能拉起一个支持新协议的 `metacubex/subconverter` 或 `Sub-Store` 私有实例，并加上访问密码（Token）或仅限局域网/Tailscale 访问，既享受全平台转换便利，又把隐私主权牢牢攥在自己手里。',
        ],
        steps: [
          {
            num: '01',
            title: '先验证机场原生订阅是否已满足需求',
            detail: '将机场原始订阅直接导入客户端，查看节点数量、新协议（REALITY/Hysteria2）识别情况及默认规则分组；只要可用，优先放弃一切外部转换。',
          },
          {
            num: '02',
            title: '单机场改规则优先走客户端本地覆写',
            detail: '若仅不满机场自带分流规则（如缺少 OpenAI/Claude 分组），在 Clash Verge Rev 中使用全局扩展脚本（JavaScript）或 Merge 文件本地重写 `rules` 与 `proxy-groups`，绝不上传订阅到第三方。',
          },
          {
            num: '03',
            title: '多机场聚合改用本地 proxy-providers 或 Sub-Store',
            detail: '在 Mihomo 本地静态配置里通过 `proxy-providers` 直接对接多家机场原生 URL；若需跨端同步到 iOS，则在自有 NAS/VPS 部署带密码保护的私有 Sub-Store。',
          },
          {
            num: '04',
            title: '严格核查转换参数中的安全开关',
            detail: '即便在自建后端中转换订阅，也务必保持 `scv=false`（禁止跳过 TLS 证书校验），防止中间人伪造证书劫持加密流量。',
          },
        ],
        callout: {
          type: 'warning',
          title: '切勿在转换参数中开启“跳过证书验证”',
          text: '部分教程为了让老旧节点“不报错”，会教用户勾选转换页面上的 `跳过证书验证 (scv=true)`。一旦开启，客户端将不再校验证书合法性，等于主动拆除了 TLS 加密防中间人攻击的核心护盾。',
        },
      },
    ],
    comparisonTable: {
      caption: '常见订阅处理方案的隐私安全、协议兼容性与维护成本对比',
      headers: ['方案类型', '订阅凭证经手方', '新协议支持（REALITY / Hy2）', '规则定制能力', '综合安全评级'],
      rows: [
        ['机场原生订阅直导', '仅用户设备与机场服务端', '最佳（由机场面板原生下发）', '依赖机场默认模板', '高（推荐首选）'],
        ['原生订阅 + 本地覆写脚本', '仅用户设备与机场服务端', '最佳（不改变底层节点解析）', '极强（本地 JS/YAML 任意编排）', '极高（进阶首选）'],
        ['本地/自建 Sub-Store', '完全私有（本地或自有主机）', '极佳（紧跟 Mihomo/sing-box 更新）', '极强（支持多源聚合与正则清洗）', '极高（多端玩家首选）'],
        ['自建 Docker Subconverter', '完全私有（自有 VPS/NAS）', '取决于所选镜像分支（推荐 Meta 分支）', '强（支持标准 INI 远程规则模板）', '高（需做好访问鉴权）'],
        ['公共在线转换后端', '陌生第三方服务器（完全透明）', '参差不齐，老后端常丢弃新协议', '中等（受限于后端预置模板）', '低（存在盗流与投毒风险）'],
      ],
    },
    prosCons: {
      pros: [
        '能够打破不同代理客户端之间的格式壁垒，实现一份节点源跨平台复用',
        '可将多家机场与自建 VPS 节点聚合到同一套规则体系下，并用正则过滤无效信息节点',
        '结合自建私有后端或本地 Sub-Store 后，可在零隐私泄露的前提下实现高度自动化编排',
      ],
      cons: [
        '使用公共第三方转换后端会直接暴露订阅 Token、明文节点信息与流量状态，存在盗流和规则投毒隐患',
        '维护滞后的转换后端不支持 VLESS REALITY、Hysteria2 等新一代协议，容易造成节点静默丢失',
        '在客户端与机场之间多了一跳外部依赖，一旦转换服务器宕机或被封，订阅更新即告中断',
      ],
    },
    scenarios: [
      {
        title: '新手只买了一家主流机场用于日常办公',
        desc: '完全不需要订阅转换。直接把机场提供的原生订阅导入 Clash Verge Rev 或 Shadowrocket，既安全又能完整保留所有新协议节点。',
      },
      {
        title: '拥有两家机场加一台自建 VPS 的多端重度用户',
        desc: '在家庭 NAS 或自有海外 VPS 上通过 Docker 部署带访问密钥的私有 Sub-Store，将三处节点统一清洗、去重并分别输出 Mihomo 与 Shadowrocket 订阅。',
      },
      {
        title: '仅需给机场原生配置补充 AI 工具与学术网站分流',
        desc: '无需转换后端，直接在桌面客户端开启局部覆写脚本，把自定义分流规则精准插入到原生规则顶部即可。',
      },
    ],
    relatedFaqIds: ['faq-46', 'faq-44', 'faq-49'],
    relatedArticleUrls: [
      { label: '订阅链接和配置文件有什么区别？', href: '/knowledge/subscribe/subscription-vs-config-file/' },
      { label: 'Mihomo 配置文件结构与覆写详解', href: '/knowledge/clients/mihomo-config-explained/' },
      { label: '代理规则是什么？分流策略组原理', href: '/knowledge/subscribe/what-are-proxy-rules/' },
      { label: 'SSR/机场订阅完全使用指南', href: '/articles/ssr-subscription-guide/' },
    ],
    sources: [
      'Subconverter (MetaCubeX 分支) 开源项目文档与参数规范',
      'Sub-Store 官方文档：本地部署与多内核转换架构说明',
      'TLS 证书校验机制与 skip-cert-verify 安全风险分析',
    ],
  },

  // =========================================================================
  // 4. KB-S05: how-to-import-nodes
  // =========================================================================
  {
    slug: 'how-to-import-nodes',
    categorySlug: 'subscribe',
    url: '/knowledge/subscribe/how-to-import-nodes/',
    code: 'KB-S05',
    categoryName: '订阅与配置知识',
    title: '节点如何导入客户端？订阅链接、二维码扫描与单节点 URI 导入方法',
    seoTitle: '节点如何导入客户端？订阅链接、二维码扫描与单节点 URI 导入全指南 | 机场SSR',
    metaDescription:
      '系统梳理代理节点导入客户端的四种核心方式：订阅链接批量拉取、手机端二维码扫描、单节点 URI 剪贴板粘贴与本地文件拖拽，并附编码纠错与协议兼容排查要点。',
    subtitle: '无论你拿到的是机场订阅 URL、分享二维码、单条 vless:// 链接还是离线 YAML 文件，一文掌握全平台准确导入与排错方法。',
    primaryKeyword: '节点如何导入客户端',
    secondaryKeywords: ['导入节点方法', '单节点URI导入', '二维码导入节点', 'Clash导入节点', 'Shadowrocket导入节点'],
    searchIntent: '操作指导型：用户手头有订阅链接、单条节点分享码或二维码，不知道怎么正确导入到 Windows/macOS/iOS/Android 客户端，或者导入后提示格式错误、节点为空。',
    updatedAt: '2026-12-06',
    readTime: '9 分钟',
    author: '机场SSR技术编辑部',
    layoutKind: 'subscribe',
    entities: [
      { label: '导入方式', value: '订阅 URL / 二维码 / 单节点 URI / 本地文件' },
      { label: '常见 URI 协议头', value: 'ss://、vmess://、vless://、trojan://、hysteria2://' },
      { label: '主流客户端', value: 'Clash Verge Rev、v2rayN、Shadowrocket、sing-box' },
      { label: '高频失败原因', value: '首尾多余空格、协议版本过旧、把单节点当订阅导入' },
    ],
    sections: [
      {
        id: 'four-import-channels',
        title: '一、四种节点导入方式全景：先看清你手里拿的是什么“料”',
        body: [
          '很多新手导入节点失败，第一步就卡在了“张冠李戴”：把一条单节点的 `vless://` 链接填进了“远程订阅地址”输入框，或者把一串以 `https://` 开头的订阅链接当成单个服务器手动填进代理表单，结果客户端要么报网络超时，要么弹出格式无法识别。在动手操作之前，花十秒钟看一眼你手里文本的开头前缀，就能立刻锁定正确的导入入口。',
          '第一种是“远程订阅链接（以 `http://` 或 `https://` 开头）”。这是机场服务商最标准的分发形式，一条链接背后打包了数十条节点与全套分流规则，导入后支持自动刷新与流量统计。第二种是“单节点分享 URI（以 `ss://`、`vmess://`、`vless://`、`trojan://`、`hy2://` 等协议名开头）”。这通常是自建 VPS 面板（如 3X-UI、X-UI）或朋友临时分享给你的单个服务器凭证，所有连接参数都压缩在这一行字符串里。',
          '第三种是“二维码（QR Code）”。它本质上并不是一种新格式，而是把上述订阅链接或单节点 URI 编码成了图形矩阵，专为手机端（iOS Shadowrocket、Android v2rayNG / Clash Meta）省去跨设备复制粘贴的麻烦。第四种则是“本地配置文件（`.yaml`、`.json`、`.conf`）”，适合离线备份恢复、企业内部统一下发或深度自定义玩家直接拖入客户端加载。',
        ],
        subsections: [
          {
            id: 'one-click-deeplink',
            title: '机场面板里的“一键导入”按钮背后是什么原理？',
            body: [
              '在浏览器访问机场面板时，点击“一键导入 Clash”或“一键导入小火箭”会自动弹出系统提示框询问是否打开本地客户端。这利用的是操作系统注册的自定义 URL Scheme 深度链接机制（例如 `clash://install-config?url=...` 或 `shadowrocket://add/sub://...`）。这种方式在桌面端和 iOS Safari 中非常便捷，但偶尔会因为系统里同时安装了多个 Clash 衍生软件导致协议抢占，或者浏览器拦截了弹窗。遇到点击无反应时，直接改用“复制订阅链接 → 手动粘贴到客户端”反而最稳妥，且能顺便检查链接本身是否完整。',
            ],
          },
        ],
      },
      {
        id: 'step-by-step-methods',
        title: '二、全平台实操：订阅、单节点 URI 与二维码的规范导入路径',
        body: [
          '针对不同客户端的架构差异，导入路径也各有侧重。以桌面端最常用的 Clash Verge Rev 为例，它原生围绕 Mihomo YAML 配置体系运转，因此导入 `https://` 订阅链接只需进入左侧“订阅（Profiles）”页签，把链接粘贴到顶部输入框后点击“导入”即可；如果是本地 `.yaml` 文件，则点击“新建”选择“Local（本地）”或直接将文件拖拽进窗口。',
          '需要特别注意的是，Clash / Mihomo 类客户端并不能直接在“订阅输入框”里解析单条 `vless://` 或 `trojan://` URI。如果你只有一条自建 VPS 的单节点 URI，又想在 Clash Verge Rev 里使用，有两种规范做法：一是先在 v2rayN、Shadowrocket 或 nekobox 这类原生支持单节点剪贴板导入的客户端中使用；二是将这条 URI 按照 Mihomo 语法写成标准 YAML 的 `proxies` 条目，或者借助本地离线转换工具生成标准本地配置后再导入。',
          '在移动端（以 iOS 的 Shadowrocket 和 Android 的 v2rayNG 为例），导入体验则对“剪贴板”和“二维码”极为友好。打开 Shadowrocket 点击右上角“+”号：若导入订阅，类型选“Subscribe”，将 `https://` 链接填入 URL 栏保存；若导入单节点，只要事先把 `vless://...` 复制到系统剪贴板，打开 App 往往会自动弹窗询问是否添加，或者点左上角扫一扫图标直接对准电脑屏幕上的节点二维码，一秒完成识别并自动归入节点列表。',
        ],
        steps: [
          {
            num: '01',
            title: '辨别链接前缀与目标客户端类型',
            detail: '确认内容是 `https://` 订阅链接、协议 URI（`vless://` 等）还是本地 YAML/JSON 文件，避免把单节点 URI 误填进订阅拉取框。',
          },
          {
            num: '02',
            title: '清理复制时夹带的不可见字符',
            detail: '从微信、网页或 PDF 复制长链接时，极易在首尾带入空格、换行符或中文标点。粘贴后务必核对开头是否为完整协议头、末尾有无截断。',
          },
          {
            num: '03',
            title: '选择对应入口执行导入并开启配置',
            detail: '订阅类走“订阅导入”并在列表中点击激活（选中高亮）；单节点 URI 在 v2rayN/Shadowrocket 中走“从剪贴板导入”或扫码导入；本地文件走“Local 导入”。',
          },
          {
            num: '04',
            title: '执行真连接测试（Delay Test）验证可用性',
            detail: '导入成功后不要直接开启全局流量，先对节点列表跑一次 HTTP 延迟测试（如 `gstatic.com/generate_204`），确认至少有节点返回有效毫秒数而非 Timeout。',
          },
        ],
        codeBlock: {
          lang: 'text',
          title: '常见单节点 URI 标准结构对比（导入前快速核验语法）',
          code: `# 1. VLESS + REALITY 单节点 URI（主流抗封锁自建格式）
vless://550e8400-e29b-41d4-a716-446655440000@203.0.113.10:443?encryption=none&flow=xtls-rprx-vision&security=reality&sni=www.microsoft.com&fp=chrome&pbk=YOUR_PUBLIC_KEY&sid=a1b2c3d4&type=tcp#Tokyo-REALITY

# 2. Trojan 单节点 URI（TLS 伪装经典格式）
trojan://YourStrongPassword@hk.example.com:443?security=tls&sni=hk.example.com&type=tcp#HK-Trojan

# 3. Hysteria2 单节点 URI（基于 QUIC 的弱网高速协议）
hysteria2://YourAuthPass@sg.example.com:8443/?sni=sg.example.com&alpn=h3#SG-Hy2

# 4. Shadowsocks (SIP002 规范) 单节点 URI
ss://YWVzLTI1Ni1nY206cGFzc3dvcmQ=@us.example.com:8388#US-SS`,
        },
      },
      {
        id: 'yaml-manual-import',
        title: '三、单节点如何手动写入 Mihomo / Clash 本地配置？',
        body: [
          '对于自建了 1 至 3 台海外 VPS 的开发者，或者只想临时测试朋友分享的一条高优先级落地节点，学会把单节点参数直接翻译成 Mihomo YAML 格式是一项极其受用的硬技能。相比依赖第三方转换网页，手动写入不仅零隐私风险，还能让你精准控制 `client-fingerprint`（TLS 指纹伪装）、`udp` 转发开关以及节点专属的规则分流。',
          '编写时最容易踩坑的是 YAML 的缩进与数据类型规则：YAML 严格依赖半角空格缩进（通常为 2 个空格），绝对禁止使用 Tab 制表符；节点名称如果包含特殊符号（如冒号、方括号或井号），必须用英文双引号包裹；端口 `port` 必须是纯数字，而 `uuid`、`password` 和 `short-id` 建议统一加上双引号，防止纯十六进制短 ID（例如 `123456` 或 `00e1`）被 YAML 解析器误判为科学计数法数字导致内核启动报错。',
        ],
        subsections: [
          {
            id: 'batch-uri-and-base64-decode',
            title: '一次拿到十几条单节点 URI，如何批量导入而不必逐条复制？',
            body: [
              '如果你手头有朋友或团队共享的十余条单节点分享链接（每行一条 `vless://` 或 `trojan://`），在 v2rayN、v2rayNG 或 Shadowrocket 中完全不需要一条一条反复操作。你只需把全部多行文本一次性全选复制到系统剪贴板，在 v2rayN 主界面直接按 `Ctrl + V`（或在 Shadowrocket 中选择“从剪贴板导入”），客户端就会自动按换行符切分并一次性批量入库。',
              '更进一步，如果你需要将多条单节点批量导入仅接受远程订阅的客户端，也可以把这几行纯文本做一次标准的 Base64 编码，保存为静态文本放置在私有内网或带鉴权的私有存储中作为轻量订阅源。需要注意的是，Base64 编码务必使用标准的 UTF-8 字符集，且单节点备注（`#` 号后的中文名称）建议提前进行百分比 URL 编码，避免不同操作系统在解码时出现中文乱码或截断。',
            ],
          },
          {
            id: 'singbox-json-import-tips',
            title: 'sing-box 客户端导入本地 JSON 配置时的结构校验要点',
            body: [
              '相较于 Mihomo 的 YAML 语法，新一代 sing-box 内核全面采用严格的 JSON 格式，既不允许注释行，也不允许数组或对象末尾多出哪怕一个多余的英文逗号（Trailing Comma）。在手动把单节点写入 sing-box 的 `outbounds` 数组后，强烈建议在导入客户端之前，先使用官方命令行工具执行 `sing-box check -c config.json` 做一次离线语法与字段合法性检查。这样能提前发现诸如版本升级后的废弃字段（例如新版移除的旧式 outbound 参数）或 TLS/REALITY 嵌套层级错误，远比直接塞进图形界面后对着一行模糊的报错日志盲猜高效得多。',
            ],
          },
        ],
        codeBlock: {
          lang: 'yaml',
          title: '将单条 VLESS + REALITY 节点写入 Mihomo 本地配置文件示例',
          code: `mixed-port: 7897
allow-lan: false
mode: rule
log-level: info

proxies:
  - name: "Tokyo-SelfHost-REALITY"
    type: vless
    server: 203.0.113.10
    port: 443
    uuid: "550e8400-e29b-41d4-a716-446655440000"
    network: tcp
    tls: true
    udp: true
    flow: xtls-rprx-vision
    servername: www.microsoft.com
    client-fingerprint: chrome
    reality-opts:
      public-key: "YOUR_PUBLIC_KEY"
      short-id: "a1b2c3d4"

proxy-groups:
  - name: "Proxy"
    type: select
    proxies:
      - "Tokyo-SelfHost-REALITY"
      - DIRECT

rules:
  - GEOIP,CN,DIRECT
  - MATCH,Proxy`,
        },
      },
      {
        id: 'import-troubleshooting',
        title: '四、导入报错、节点为空或乱码？五大高频排错清单',
        body: [
          '在实际操作中，即便步骤完全正确，也常会遇到客户端弹出红字警告或导入后节点列表一片空白。按照发生频率排序，以下五类原因覆盖了 90% 以上的导入故障。',
          '第一类是“内核版本与新协议不匹配”。例如你导入了一份包含 `Hysteria2` 或 `VLESS + REALITY` 节点的订阅，但电脑上装的还是早已停止维护的老版 Clash for Windows（原始 Clash 内核）或旧版 v2rayN，老内核根本不认识新字段，结果要么整体校验失败拒绝导入，要么把新节点全部跳过。解决办法是彻底升级到仍在活跃维护的 Clash Verge Rev（内置 Mihomo 内核）、最新 sing-box 或新版 Shadowrocket。',
          '第二类是“Base64 与 YAML 格式错位”。当你把一条只输出 Base64 节点列表的原始机场订阅直接丢给某些不支持自动解码的纯 Clash 客户端时，软件会因为读不到 `proxies:` 关键字而报错 `yaml: unmarshal errors`。此时应检查机场后台是否提供了专门的“Clash 订阅链接”按钮，或在链接末尾加上面板支持的参数（如 `&flag=clash`）。',
          '第三类是“本地网络或系统代理残留干扰导入”。如果你此前开启了系统代理却关闭了旧客户端，系统里残留的无效 `127.0.0.1:7890` 代理设置会拦截新客户端拉取订阅的请求，表现为瞬间报 `connection refused`。导入前先确认系统代理已关闭，必要时切手机热点测试。',
          '第四类是“单节点二维码扫描失败或参数丢失”。部分老旧扫码工具遇到超长 VLESS + REALITY 或带复杂中文备注的二维码时会出现字符截断，或者因为备注里的 Emoji 未做 URL 编码导致解析失败；改用纯文本复制 URI 并手动检查 `#` 号后的备注字符，通常能立刻定位问题。',
        ],
        callout: {
          type: 'tip',
          title: '导入后先别急着删旧配置',
          text: '切换新机场或导入新本地配置文件时，保留原有可用配置在列表中，待新配置测速与网页访问完全验证通过后再清理旧条目，可避免手误删光配置陷入无法联网的窘境。',
        },
      },
    ],
    comparisonTable: {
      caption: '四种主流节点导入方式的适用场景与客户端支持矩阵',
      headers: ['导入方式', '典型特征', 'Clash Verge Rev', 'v2rayN / v2rayNG', 'Shadowrocket', '最佳适用场景'],
      rows: [
        ['订阅链接 URL', '以 `https://` 开头', '原生极佳（自动拉取与更新）', '原生支持（Base64/通用）', '原生极佳（支持流量展示）', '所有商业机场日常主力使用'],
        ['单节点 URI', '`vless://`、`trojan://` 等', '需转为 YAML 写入配置', '原生极佳（剪贴板一键粘贴）', '原生极佳（剪贴板自动识别）', '自建 VPS 节点与临时测试分享'],
        ['二维码扫描', '编码 URL 或 URI 的图像', '桌面端较少使用', 'Android 端极佳', 'iOS 端极佳（扫一扫直达）', '电脑端向手机端快速跨屏传节点'],
        ['本地配置文件', '`.yaml` / `.json` 文件', '原生极佳（Local 导入/拖拽）', '支持导入自定义核心配置', '支持通过文件 App/AirDrop 导入', '离线容灾备份、深度定制规则骨架'],
      ],
    },
    prosCons: {
      pros: [
        '订阅 URL 一次导入即可管理数十条节点并自动携带规则与流量信息，维护效率最高',
        '单节点 URI 与二维码让自建服务器和跨设备临时分享变得极其轻量，无需搭建订阅后端',
        '本地文件导入完全摆脱外网依赖，是离线部署与高定制化用户的终极底牌',
      ],
      cons: [
        '单节点 URI 导入后不会自动更新，服务器一旦更换端口或密码就必须重新生成并导入',
        '不同客户端对 Base64 与 YAML 的兼容边界不一致，混用时容易触发语法报错',
        '一键深度链接导入在安装多款代理软件的电脑上容易出现系统协议抢占失效',
      ],
    },
    scenarios: [
      {
        title: '新手刚买完机场想在电脑和 iPhone 上同时配置',
        desc: '电脑端在机场面板直接“复制订阅链接”粘贴进 Clash Verge Rev；手机端点击面板上的订阅二维码，用 Shadowrocket 扫一扫即可双端同步到位。',
      },
      {
        title: '开发者刚用脚本在海外 VPS 搭好一条 REALITY 节点',
        desc: '从面板复制 `vless://` 单节点 URI，在 v2rayN 按 `Ctrl+V` 直接导入验证连通性；若主力使用 Clash Verge Rev，则将其规范写入本地 YAML 的 `proxies` 段。',
      },
      {
        title: '更换新电脑需要快速迁移几十条自定义分流规则',
        desc: '直接从旧电脑导出完整的本地配置文件与覆写脚本，通过加密 U 盘拷贝到新电脑并拖拽进客户端，一分钟复刻完全一致的网络环境。',
      },
    ],
    relatedFaqIds: ['faq-38', 'faq-50', 'faq-62', 'faq-64'],
    relatedArticleUrls: [
      { label: 'Clash Verge Rev 订阅导入详细图文教程', href: '/knowledge/clients/clash-verge-rev-subscription/' },
      { label: '订阅链接和配置文件有什么区别？', href: '/knowledge/subscribe/subscription-vs-config-file/' },
      { label: '订阅更新失败怎么办？常见报错排查', href: '/knowledge/troubleshooting/subscription-update-failed/' },
      { label: '节点如何切换？自动测速与故障转移策略', href: '/knowledge/subscribe/how-to-switch-nodes/' },
    ],
    sources: [
      'Project X (Xray-core) VLESS Share Link Standard 规范',
      'Shadowsocks SIP002 URI Scheme 规范说明',
      'Mihomo (Clash.Meta) Proxies YAML 字段参考手册',
    ],
  },

  // =========================================================================
  // 5. KB-S06: how-to-switch-nodes
  // =========================================================================
  {
    slug: 'how-to-switch-nodes',
    categorySlug: 'subscribe',
    url: '/knowledge/subscribe/how-to-switch-nodes/',
    code: 'KB-S06',
    categoryName: '订阅与配置知识',
    title: '节点如何切换？手动选线、url-test 自动测速与 fallback 故障转移',
    seoTitle: '节点如何切换？手动选线、url-test 自动测速与 fallback 故障转移全解析 | 机场SSR',
    metaDescription:
      '深度讲解代理客户端四种核心策略组（select、url-test、fallback、load-balance）的调度逻辑、测速容差参数与风控避坑指南，帮你选出最稳最快的节点切换方案。',
    subtitle: '告别盲目点测速与频繁切线掉登录：读懂 select、url-test、fallback 与负载均衡的底层调度差异，按业务场景精准编排节点切换策略。',
    primaryKeyword: '节点如何切换',
    secondaryKeywords: ['url-test自动测速', 'fallback故障转移', 'Clash策略组', '节点切换风控', 'load-balance负载均衡'],
    searchIntent: '操作与进阶优化型：用户面对几十个机场节点不知道该手动选还是用“自动选择”，或者开了自动测速后发现 ChatGPT、银行或游戏频繁掉线风控，想知道怎么科学配置。',
    updatedAt: '2026-12-06',
    readTime: '9 分钟',
    author: '机场SSR技术编辑部',
    layoutKind: 'subscribe',
    entities: [
      { label: '核心策略组', value: 'select（手动）/ url-test（测速）/ fallback（容灾）/ load-balance（均衡）' },
      { label: '关键参数', value: 'interval（测速间隔）、tolerance（容差阈值）、url（测速目标）' },
      { label: '常见误区', value: '把延迟最低等同于速度最快、在强风控业务上滥用自动切线' },
      { label: '最佳实践', value: '日常浏览用 url-test，AI/金融/游戏用固定地区 select 或 fallback' },
    ],
    sections: [
      {
        id: 'why-switching-matters',
        title: '一、节点列表里几十条线路，为什么“随便点一个”往往不好用？',
        body: [
          '打开导入好的机场配置，面对香港、台湾、日本、新加坡、美国等五六十条密密麻麻的节点，很多人的直觉是点击右上角的“一键测速”，然后挑一个毫秒数最小的绿色节点连上去。这个方法在最初十分钟或许很顺畅，但用不了几天你就会发现三个令人头疼的现象：要么白天 40ms 的香港节点到了晚上九点变成看图都卡顿；要么选了“自动选择”后，正在使用的 ChatGPT、Claude 或海外网银突然弹出安全验证甚至封号；要么某条节点悄悄宕机了，浏览器转圈半分钟才报错，还得切回客户端手动换线。',
          '造成这些困扰的根本原因在于：不同网络活动对代理线路的核心诉求截然不同。网页浏览与即时通讯最看重首包响应延迟（RTT）；4K 流媒体与大文件下载看重持续吞吐带宽和晚高峰抗拥塞能力；AI 助手、PayPal、海外电商和在线游戏则极度看重“出口 IP 的一致性与纯净度”——宁可延迟多 30 毫秒，也绝不能在会话中途把出口 IP 从日本突然跳到美国。',
          '现代代理内核（Mihomo、sing-box、Surge 等）正是通过“策略组（Proxy Groups）”机制，把单一的节点选择抽象成了四种各司其职的调度算法：`select`（手动选线）、`url-test`（自动测速优选）、`fallback`（顺序故障转移）以及 `load-balance`（并发负载均衡）。理解它们的触发条件和切换边界，是从“人工盯盘换节点”迈向“无感高可用”的关键一步。',
        ],
        subsections: [
          {
            id: 'latency-is-not-bandwidth',
            title: '测速显示的 50ms 到底测了什么？为什么低延迟不等于高网速？',
            body: [
              '客户端界面上显示的节点延迟，并非传统意义上的 ICMP Ping，而是内核通过该代理节点向预设测试地址（通常是 `https://www.gstatic.com/generate_204`）发起一次极小的 HTTP HEAD/GET 请求并收到 204 状态码所耗费的往返时间（URL Test Delay）。它衡量的是“握手与首包响应有多快”，却完全无法反映该节点当前的出口带宽余量或单线程限速策略。举例来说，一条带宽已经跑满 95% 的廉价香港中转机，测速可能依然只有 45ms，但实际看 YouTube 4K 时却只有 300KB/s；而一条负载轻松的日本 IEPL 专线，测速虽然是 75ms，拉满 500Mbps 宽带却轻而易举。',
            ],
          },
        ],
      },
      {
        id: 'four-group-modes',
        title: '二、四大策略组深度拆解：select、url-test、fallback 与 load-balance',
        body: [
          '第一种是 `select`（手动选择组）。它完全听命于用户的显式点击，只要你不手动去点别的节点，内核就会死死锁定当前选定的线路，哪怕这条线路延迟飙升到 800ms 甚至彻底超时，它也绝不会擅自替你切走。正因如此，`select` 是所有强风控业务（AI 对话、跨境电商后台、海外银行、GitHub/SSH 长连接）以及“顶层总开关”的最佳载体——你可以把下层的自动组和单地区节点都放进一个顶层 `select` 组里，平时指向自动组，需要绝对固定 IP 时随时手动切到某一条具体节点。',
          '第二种是 `url-test`（自动测速优选组）。它会每隔 `interval` 秒（例如 300 秒）对组内所有候选节点并发发起一次 HTTP 204 探测，并自动把流量切换到响应最快的节点。为了避免两条延迟相近的节点（比如 52ms 和 55ms）来回高频横跳，配置中必须引入一个极其关键的参数——`tolerance`（容差值，单位毫秒）。假设当前节点延迟是 60ms，`tolerance` 设为 `50`，那么只有当另一条节点比当前节点快出至少 50ms（即低于 10ms，或者当前节点劣化到 110ms 以上）时，内核才会执行切换。合理调大 `tolerance`（推荐 `50` 至 `100`），是驯服 `url-test` 不乱跳线的核心秘诀。',
          '第三种是 `fallback`（自动故障转移组）。它不追求“谁最快就切谁”，而是严格按照配置文件里节点的排列顺序来工作：只要排在第一顺位的首选节点能正常通过健康检查（无论它是 50ms 还是 180ms），流量就 100% 稳稳留在第一顺位；只有当第一顺位彻底超时、握手失败或返回异常状态码时，内核才会无缝顺延到第二顺位顶上；一旦第一顺位恢复健康，流量又会自动切回。这种机制完美结合了“IP 长期稳定”与“断线自动兜底”两大优点，尤其适合把你最信赖的两三条优质专线排在前面做主备容灾。',
          '第四种是 `load-balance`（负载均衡组）。它会将并发连接按策略分发到组内多条节点上同时传输，常见算法有 `consistent-hashing`（按目标域名或主机的哈希散列，保证同一网站尽量走同一出口）和 `round-robin`（纯轮询，每个请求换一条线）。需要严正提醒的是，普通日常上网强烈不建议对全局流量开启 `round-robin`，因为网页加载一张图片走香港、提交表单走新加坡，会在几秒钟内触发绝大多数现代网站的防异常登录与反爬拦截；负载均衡仅适合多线程 PT/BT 下载、分布式爬虫或已做好同一域名哈希粘性的特殊场景。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 生产级多策略组嵌套配置示例（兼顾自动测速、主备容灾与固定区域）',
          code: `proxy-groups:
  # 1. 顶层手动总控组：日常指向“自动优选”，特殊需要时手动切至故障转移或单区
  - name: "节点选择"
    type: select
    proxies:
      - "自动优选"
      - "故障转移"
      - "日本-固定AI"
      - "香港-低延迟"
      - DIRECT

  # 2. url-test 自动测速组：调大容差 tolerance=80 防止微小波动引发频繁切线
  - name: "自动优选"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 80
    lazy: true
    proxies:
      - "香港 IEPL-01"
      - "香港 IEPL-02"
      - "新加坡 IEPL-01"
      - "日本 IEPL-01"

  # 3. fallback 故障转移组：严格按顺序优先使用第 1 条，仅宕机时顺延，IP 极其稳定
  - name: "故障转移"
    type: fallback
    url: "https://www.gstatic.com/generate_204"
    interval: 180
    lazy: true
    proxies:
      - "日本 IEPL-01"
      - "日本 IEPL-02"
      - "新加坡 IEPL-01"

  # 4. AI 服务独立分组：屏蔽香港节点，仅允许日本/美国原生或干净落地手工锁定
  - name: "日本-固定AI"
    type: select
    proxies:
      - "日本 IEPL-01"
      - "美国 家宽-01"
      - "新加坡 IEPL-01"`,
        },
      },
      {
        id: 'switching-best-practices',
        title: '三、精细化切线实战：如何给不同业务匹配专属切换策略？',
        body: [
          '真正流畅的代理体验，绝对不是靠一个策略组走天下，而是结合规则分流把“总代理”拆分成几个职责清晰的子策略组。举个最直观的例子：如果你把所有海外流量都塞进同一个包含香港、台湾、日本、美国的 `url-test` 自动组里，那么你在使用 OpenAI、Claude 或 Gemini 时，因为香港节点物理距离最近、测速永远排第一，自动组就会把 AI 请求全发往香港——结果就是一打开页面就提示“所在地区不受支持（Access Denied）”。',
          '正确的做法是“策略组与分流规则联动”：为 AI 服务、Netflix/Disney+ 等流媒体、以及常规外网浏览分别设立独立策略组。常规外网浏览（Google 搜索、GitHub、维基百科、技术文档）直接挂在 `url-test` 自动优选组上，且只纳入香港、台湾、新加坡、日本等低延迟亚洲专线；AI 服务组则通过正则过滤掉所有香港、俄罗斯等受限地区，采用 `fallback` 故障转移或 `select` 手动锁定两条干净的日本或美国原生 IP 节点；而如果你平时有 SSH 远程运维服务器或玩海外联机游戏的需求，更应当将对应规则指向固定 `select` 节点，避免在打团或传输数据时遭遇后台切线导致 TCP 连接重置。',
        ],
        steps: [
          {
            num: '01',
            title: '先做一次全量真延迟测试剔除死节点',
            detail: '打开客户端“代理”面板点击测试延迟，观察哪些区域整体表现稳健，重点留意标注了 IEPL/IPLC 专线或低倍率的优质线路，避开显示 Timeout 或延迟剧烈跳动的节点。',
          },
          {
            num: '02',
            title: '按业务敏感度区分“自动组”与“锁定组”',
            detail: '日常查资料、看视频交给 `url-test` 自动选线；登录海外网银、PayPal、OpenAI/Claude 或 SSH 办公，务必在对应的独立策略组中手动固定单一纯净节点，或使用 `fallback`。',
          },
          {
            num: '03',
            title: '合理配置 lazy 与 interval 减少后台无效探针',
            detail: '在自定义配置中开启 `lazy: true`（仅当该策略组实际被流量命中时才触发定时测速），并将 `interval` 设为 `300` 秒以上，避免客户端在后台无休止地向几十个节点发探针消耗电量与流量。',
          },
          {
            num: '04',
            title: '手动切换节点后记得清理顽固旧连接',
            detail: '如果你正在看直播或开着网页长连接，手动切换了新节点却发现页面依然走旧线路，可前往客户端“连接（Connections）”面板点击“关闭所有连接（Close All）”强制新会话立即走新节点。',
          },
        ],
        callout: {
          type: 'warning',
          title: '为什么切了节点，网页显示的 IP 还是旧的？',
          text: '因为 HTTP/2、HTTP/3 (QUIC) 和 WebSocket 会长期复用已经建立好的底层连接。在客户端切换到新节点时，旧连接如果没有被客户端主动断开（部分客户端默认仅对新发起的连接生效），浏览器会继续沿用旧隧道。遇到切线不生效，点击“断开现有连接”并刷新浏览器即可立刻切换出口 IP。',
        },
      },
      {
        id: 'peak-hour-and-risk-avoidance',
        title: '四、晚高峰调优与防风控：避开自动切线的三大隐性陷阱',
        body: [
          '晚高峰（每晚 20:00 至 23:30）是检验节点切换策略是否科学的试金石。许多用户在晚高峰期间感觉“明明开了自动测速，怎么网页还是时快时慢”，这通常源于三个被忽视的工程细节。',
          '第一个陷阱是“测速地址被污染或本身高延迟”。如果配置里把 `url-test` 的测速目标写成了 `http://www.google.com/generate_204` 甚至完整的重型网页，部分对 Google 路由绕路或需要重连校验的落地节点测出来延迟会虚高，而改用轻量的 `https://www.gstatic.com/generate_204` 或 `http://cp.cloudflare.com/generate_204` 则更能客观反映节点的真实响应速度。',
          '第二个陷阱是“盲目追求最小容差导致雪崩式震荡”。把 `tolerance` 设为 `0` 或 `10` 时，晚高峰公网抖动动辄在 20ms~40ms 之间，内核每 5 分钟就会把你的全部流量从节点 A 甩到节点 B，再甩到节点 C。每一次无意义切线，不仅让浏览器重新经历 DNS 解析和 TLS 三次握手，还会把你在网站后台的会话 IP 变成“跨国瞬移”，极大增加被 Cloudflare 盾拦截或要求重新人机验证的概率。',
          '第三个陷阱是“混淆节点倍率与自动选线”。部分机场的节点列表里混杂了 `0.2x` 低倍率直连节点、`1x` 常规中转节点和 `3x` 甚至 `5x` 高倍率稀缺家宽专线。如果不加筛选地把所有节点都塞进 `url-test` 组，一旦 `3x` 专线测速比 `1x` 节点快了 15 毫秒，自动组就会把你的大流量下载和 4K 视频全切到 `3x` 高倍率节点上，一晚上烧掉平时三倍的套餐流量。因此，高倍率稀缺节点（如家宽 IP、原生解锁专线）最好单独留在手动 `select` 组中按需启用，切勿混入日常自动测速池。',
        ],
        subsections: [
          {
            id: 'filter-high-multiplier',
            title: '善用正则过滤，把高倍率与信息节点挡在自动组之外',
            body: [
              '在 Mihomo 配置中，你可以为 `url-test` 策略组添加 `exclude-filter: "(?i)剩余|到期|官网|3x|5x|家宽|IEPL高倍"` 字段，从源头上把机场的流量提示节点和高倍率昂贵节点排除在自动测速池之外。这样既保证了日常自动选线的经济性，又能把珍贵的家宽原生 IP 留给真正需要它的支付或 AI 业务。',
            ],
          },
        ],
      },
    ],
    comparisonTable: {
      caption: '代理客户端四大策略组（Proxy Groups）调度机制与适用场景对比',
      headers: ['策略组类型', '切换触发条件', '出口 IP 稳定性', '容灾自动恢复', '核心参数', '最佳适用业务'],
      rows: [
        ['select（手动选择）', '仅在用户手动点击时切换', '极高（永不擅自漂移）', '无（宕机需手动换线）', '无特殊调度参数', '顶层总控、海外网银、SSH、固定 AI 节点'],
        ['url-test（自动测速）', '新节点比当前快出 tolerance 以上', '中等（受容差与波动影响）', '极佳（超时自动切最快）', 'interval / tolerance / lazy', '常规网页浏览、搜索、技术文档、视频'],
        ['fallback（故障转移）', '仅当前首选节点彻底不可用时顺延', '很高（平时死守第一顺位）', '极佳（断线无缝兜底）', 'interval / url / lazy', '兼顾稳定 IP 与高可用的核心办公与 AI 组'],
        ['load-balance（负载均衡）', '按哈希或轮询将并发请求分散至多节点', '低~中（轮询模式极易跳 IP）', '良好（自动剔除死节点）', 'strategy (consistent-hashing)', '多线程下载、高并发采集（慎用于常规浏览）'],
      ],
    },
    prosCons: {
      pros: [
        '通过将 select、url-test 与 fallback 嵌套组合，可同时满足低延迟、高可用与防风控三大诉求',
        '合理设置 tolerance（50~100ms）与 lazy 模式，既能自动避开故障节点，又显著降低频繁切线抖动',
        '针对 AI 与流媒体设立独立策略组后，彻底解决香港低延迟节点误抢受限业务的痛点',
      ],
      cons: [
        '仅凭 URL-Test 延迟数值无法识别晚高峰满载限速节点，偶发“延迟很低但看视频卡顿”现象',
        '若未排除高倍率节点就全量加入 url-test，容易在不知情的情况下成倍消耗套餐流量',
        '滥用 round-robin 负载均衡或过小 tolerance 会导致出口 IP 频繁漂移，触发网站风控验证',
      ],
    },
    scenarios: [
      {
        title: '日常查资料、刷 YouTube 与 GitHub 同步',
        desc: '使用包含港/台/新/日 1x 常规节点的 `url-test` 自动优选组，将 `tolerance` 设为 `80`，兼顾极速响应与抗抖动。',
      },
      {
        title: '高频使用 ChatGPT、Claude 或跨境电商后台',
        desc: '单独建立 AI/办公策略组并屏蔽香港节点，采用 `fallback` 顺序故障转移（第 1 顺位放最稳日本/美国原生节点，第 2 顺位放备用节点），确保会话期间 IP 纹丝不动。',
      },
      {
        title: '晚高峰发现当前自动节点虽然 45ms 但视频缓冲慢',
        desc: '直接切到顶层 `select` 组，手动点选负载较低的日本或新加坡专线节点，并在“连接”页签关闭旧连接让视频流立刻重连新线路。',
      },
    ],
    relatedFaqIds: ['faq-57', 'faq-58', 'faq-72'],
    relatedArticleUrls: [
      { label: '代理规则是什么？DOMAIN、IP-CIDR 与分流策略组原理', href: '/knowledge/subscribe/what-are-proxy-rules/' },
      { label: 'Mihomo 配置文件结构与策略组详解', href: '/knowledge/clients/mihomo-config-explained/' },
      { label: '节点如何导入客户端？全平台导入指南', href: '/knowledge/subscribe/how-to-import-nodes/' },
      { label: '连上节点却打不开网页？系统排查手册', href: '/knowledge/troubleshooting/connected-but-no-internet/' },
    ],
    sources: [
      'Mihomo (Clash.Meta) 官方文档：Proxy Groups（select / url-test / fallback / load-balance）规范',
      'sing-box 官方文档：Selector 与 URLTest Outbound 配置说明',
      'HTTP/2 与 QUIC 长连接复用对代理切线行为的影响分析',
    ],
  },

  // =========================================================================
  // 6. KB-S07: what-are-proxy-rules
  // =========================================================================
  {
    slug: 'what-are-proxy-rules',
    categorySlug: 'subscribe',
    url: '/knowledge/subscribe/what-are-proxy-rules/',
    code: 'KB-S07',
    categoryName: '订阅与配置知识',
    title: '代理规则是什么？DOMAIN、IP-CIDR、GEOIP 与分流策略组原理',
    seoTitle: '代理规则是什么？DOMAIN、IP-CIDR、GEOIP 与分流策略组深度原理 | 机场SSR',
    metaDescription:
      '系统解析代理分流规则的底层工作机制：从自上而下顺序匹配、DOMAIN/DOMAIN-SUFFIX/IP-CIDR/GEOIP/PROCESS-NAME 语法差异、no-resolve 性能陷阱到 Rule-Providers 模块化管理。',
    subtitle: '揭秘客户端“规则模式（Rule）”的核心引擎：看懂每一条网络请求如何按域名、IP 段与进程名精准分流，既省机场流量又不拖慢国内应用。',
    primaryKeyword: '代理规则是什么',
    secondaryKeywords: ['分流规则原理', 'DOMAIN-SUFFIX', 'IP-CIDR与GEOIP', 'no-resolve作用', 'Clash规则模式'],
    searchIntent: '概念与配置实践型：用户知道要把客户端设为“规则模式”，但看不懂配置里密密麻麻的 DOMAIN-SUFFIX、IP-CIDR、GEOIP、MATCH 和 no-resolve 到底怎么生效，也不知道怎么自己加一条直连或代理规则。',
    updatedAt: '2026-12-06',
    readTime: '11 分钟',
    author: '机场SSR技术编辑部',
    featured: true,
    popular: true,
    layoutKind: 'subscribe',
    entities: [
      { label: '核心模式', value: 'Rule（规则分流）/ Global（全局代理）/ Direct（全局直连）' },
      { label: '匹配原则', value: '自上而下逐行匹配，命中即终止（First-Match Wins）' },
      { label: '高频规则类型', value: 'DOMAIN、DOMAIN-SUFFIX、DOMAIN-KEYWORD、IP-CIDR、GEOIP、PROCESS-NAME' },
      { label: '进阶体系', value: 'Rule-Providers / MRS 二进制规则集 / no-resolve 防额外 DNS 解析' },
    ],
    sections: [
      {
        id: 'what-are-rules-and-order',
        title: '一、代理规则的核心使命：给每一条网络请求发一张“通行路条”',
        body: [
          '如果你把代理客户端切换到“全局模式（Global）”，电脑上发出的所有网络数据包——不管是打开微信、看 B 站、刷淘宝，还是访问公司局域网打印机——都会被一股脑塞进海外代理隧道里绕地球转一圈再回到国内服务器。这不仅会让国内网站延迟暴增、视频画质降级、网银触发异地登录警报，更会在几天内把你花钱买的昂贵机场流量消耗殆尽。',
          '“代理规则（Proxy Rules）”正是为了彻底解决这一痛点而设计的本地路由决策引擎。当客户端处于最常用的“规则模式（Rule）”时，内核会像一位极速分拣员，截获操作系统发出的每一条连接请求，提取它的目标域名、目标 IP 地址、端口号甚至发起请求的本地进程名称，然后拿着这些特征去比对规则列表。最终，每条请求都会被精准打上三个基本动作之一：`DIRECT`（本地直连，不消耗任何机场流量）、`Proxy / 指定策略组`（走代理节点出去）或 `REJECT`（直接丢弃连接，常用于屏蔽广告追踪域名和恶意遥测）。',
          '理解代理规则体系，必须牢牢记住一条铁律：**自上而下顺序匹配，首次命中即终止（First-Match Wins）**。内核永远从第 1 行规则开始往下扫，只要某条规则匹配成功，就会立刻按照该行指定的策略组转发流量，后面即便还有一万行规则也不会再看一眼。因此，规则编写的黄金顺序永远是“精细规则放最前面，宽泛兜底放最下面”：私有局域网与个人自定义覆盖规则置顶 → 广告拦截与特定服务（AI、流媒体、GitHub）居中 → 国内域名与 `GEOIP,CN` 紧随其后 → 最末尾必须由一条 `MATCH` 兜底规则收尾，处理所有前面都没命中的漏网之鱼。',
        ],
        subsections: [
          {
            id: 'rule-vs-global-vs-direct',
            title: '白名单思路与黑名单思路：MATCH 到底该指向代理还是直连？',
            body: [
              '在分流配置领域存在两种截然相反的兜底哲学。第一种是“白名单模式（国内直连 + 其余全代理）”，即在前面放行所有已知中国大陆域名与 `GEOIP,CN,DIRECT`，最后一行写 `MATCH,Proxy`。它的优点是只要遇到新出现的海外小众网站或未被收录的海外工具，不需要手动加规则就能自动走代理直接打开，体验最省心；缺点是如果遇到冷门国内小网站没被收录进 CN 数据库，可能会误走代理。第二种是“黑名单模式（已知海外走代理 + 其余全直连）”，末尾写 `MATCH,DIRECT`。它极省流量且绝不误伤任何国内冷门站点，但遇到未收录的新海外站点时就会打不开，需要频繁手动补规则。目前 90% 以上的现代机场配置默认采用更省心的白名单模式。',
            ],
          },
        ],
      },
      {
        id: 'rule-types-breakdown',
        title: '二、读懂七大高频规则语法：域名、IP、地理位置与进程分流',
        body: [
          '打开任意一份 Mihomo 或 Clash 配置文件的 `rules:` 区块，你会看到由英文逗号分隔的三段式（或四段式）文本，格式为 `规则类型,匹配值,目标策略组[,附加参数]`。掌握以下七种核心规则类型，你就能看懂市面上 99% 的分流配置，并随时动手写出自己的定制规则。',
          '1. **`DOMAIN`（完整域名精确匹配）**：只匹配一字不差的完整主机名。例如 `DOMAIN,api.openai.com,AI-Group` 只会命中 `api.openai.com`，不会影响 `chat.openai.com` 或 `openai.com`。适合只针对单个子域名做精细控制的场景。',
          '2. **`DOMAIN-SUFFIX`（域名后缀匹配）**：使用频率最高的规则。例如 `DOMAIN-SUFFIX,github.com,Proxy` 会同时匹配 `github.com`、`gist.github.com` 和 `raw.github.com`，但不会误伤 `mygithub.com`。日常给某个网站加直连或代理规则，首选永远是 `DOMAIN-SUFFIX`。',
          '3. **`DOMAIN-KEYWORD`（域名关键词模糊匹配）**：只要域名字符串里包含指定子串就会命中，例如 `DOMAIN-KEYWORD,google,Proxy`。虽然写起来省事，但杀伤面极宽，极易产生误判（比如含 `ai` 的关键词会把无数带 `mail`、`baidu`、`taiwan` 的域名全拉进去），因此除非明确知道边界，否则应尽量克制使用。',
          '4. **`IP-CIDR` 与 `IP-CIDR6`（网段匹配）**：按照 CIDR 子网掩码匹配目标 IPv4 或 IPv6 地址，常用于强制直连局域网私有段（如 `192.168.0.0/16`、`10.0.0.0/8`）或精准分流纯 IP 直连服务（如 Telegram 服务器段 `91.108.56.0/22`）。',
          '5. **`GEOIP`（IP 地理归属匹配）**：查询本地内置的 MaxMind GeoLite2 或社区维护的 CN IP 数据库，判断目标 IP 是否属于某个国家/地区。最经典的用法是 `GEOIP,CN,DIRECT`（中国大陆 IP 直连）以及 `GEOIP,LAN,DIRECT`（私有内网直连）。',
          '6. **`PROCESS-NAME`（本地进程名匹配）**：不看网站域名，直接按电脑或安卓手机上发起请求的软件文件名分流。比如将 `PROCESS-NAME,qbittorrent.exe,DIRECT` 放在规则顶部，就能彻底防止 BT/PT 下载工具误走机场流量导致瞬间刷爆月度配额。',
          '7. **`MATCH`（最终兜底规则）**：不需要填匹配值，无条件接管所有穿透前面规则的流量，必须且只能放在整个 `rules:` 列表的最后一行。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '一份层次分明的 Mihomo 核心分流规则示例（含优先级注释）',
          code: `rules:
  # 【第 1 层】个人最高优先级：进程防偷跑与公司内网强制直连
  - PROCESS-NAME,qbittorrent.exe,DIRECT
  - PROCESS-NAME,Transmission,DIRECT
  - DOMAIN-SUFFIX,corp.mycompany.internal,DIRECT
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve

  # 【第 2 层】精确域名与服务专项分流（AI / 流媒体 / 开发）
  - DOMAIN,api.openai.com,AI-Group
  - DOMAIN-SUFFIX,claude.ai,AI-Group
  - DOMAIN-SUFFIX,anthropic.com,AI-Group
  - DOMAIN-SUFFIX,netflix.com,Streaming
  - DOMAIN-SUFFIX,github.com,Proxy
  - DOMAIN-SUFFIX,githubusercontent.com,Proxy

  # 【第 3 层】纯 IP 类海外通讯软件（加 no-resolve 防止触发多余本地 DNS 解析）
  - IP-CIDR,91.108.56.0/22,Proxy,no-resolve
  - IP-CIDR,149.154.160.0/20,Proxy,no-resolve

  # 【第 4 层】引入模块化远程规则集（替代手写几万行规则）
  - RULE-SET,cn-domain,DIRECT
  - RULE-SET,cn-ip,DIRECT

  # 【第 5 层】地理位置兜底与最终漏网之鱼处理
  - GEOIP,CN,DIRECT
  - MATCH,Proxy`,
        },
      },
      {
        id: 'no-resolve-and-dns-trap',
        title: '三、为什么 IP 规则后面总跟着 `,no-resolve`？揭秘 DNS 泄漏与延迟陷阱',
        body: [
          '阅读高质量代理配置时，你一定会发现一个反复出现的神秘后缀：很多 `IP-CIDR` 规则末尾都写着 `,no-resolve`，而最后几行的 `GEOIP,CN,DIRECT` 却通常不加 `no-resolve`。这绝不是可有可无的装饰，而是直接决定网页打开速度与 DNS 防污染成败的核心开关。',
          '试想这样一个场景：你在浏览器输入了 `www.youtube.com`，客户端截获的是一条“域名请求”。内核开始从第 1 行规则往下匹配。如果前面几条 `DOMAIN` 规则都没命中，内核紧接着撞上了一条**没有加 `no-resolve`** 的 `IP-CIDR` 规则（例如放在中段的 `IP-CIDR,91.108.56.0/22,Proxy`）。为了判断 `www.youtube.com` 到底落不落在这个 IP 段里，内核被迫暂停匹配，立刻向本地 DNS 发起一次解析请求去查它的 IP 地址。',
          '这一步“被迫本地解析”会同时酿成两个恶果：第一，平白多出几十到上百毫秒的阻塞等待时间，拖慢所有后续规则的匹配速度；第二，如果这个海外域名本身就在本地 DNS 污染名单里，本地解析回来一个虚假的污染 IP，不仅可能错误命中后面的 `GEOIP,CN,DIRECT` 导致网页彻底打不开，还会把你要访问的敏感域名暴露给本地运营商 DNS（即 DNS 泄漏）。',
          '给中间层的 `IP-CIDR` 规则加上 `no-resolve` 参数后，含义就变成了：“如果当前请求本来就是纯 IP 访问，就拿它来比对网段；如果当前请求是域名访问，请直接跳过本条规则，千万不要为了它去触发本地 DNS 解析！”至于位于规则表最末端的 `GEOIP,CN,DIRECT`，我们则故意**不加** `no-resolve`，因为所有已知海外域名在前面早已匹配完毕，能穿透到最底部的未知域名才真正需要做一次 DNS 解析来确认它究竟在国内还是国外。',
        ],
        callout: {
          type: 'tip',
          title: '何时加 no-resolve 的一句话口诀',
          text: '放在规则表前中段、用于拦截局域网或 Telegram 等特定网段的 `IP-CIDR` 规则，一律加上 `,no-resolve`；放在规则表最底部、用来给未知域名兜底判别国内外归属的 `GEOIP,CN,DIRECT`，则不要加 `no-resolve`。',
        },
      },
      {
        id: 'rule-providers-and-debugging',
        title: '四、从手写万行规则到 MRS 规则集：现代分流维护与排错方法',
        body: [
          '早期的 Clash 配置文件动辄四五万行，把全球几千个国内域名、广告域名和流媒体域名全都硬编码塞进同一个 YAML 文件里，不仅打开编辑器卡顿，每次想更新国内直连列表还得等机场重新生成整个大文件。现代 Mihomo 与 sing-box 已经全面演进到了“模块化规则集（`rule-providers` / `rule_set`）”时代。',
          '通过 `rule-providers`，主配置文件里的 `rules:` 区块往往精简到只剩二十几行，而庞大的域名库（如 `geosite:cn`、`geosite:openai`、`geoip:cn`）则以轻量高效的二进制格式（Mihomo 的 `.mrs` 或 sing-box 的 `.srs`）托管在独立源上，由内核按设定周期在后台自动增量更新。相比传统纯文本规则，二进制 MRS 规则集在内存占用和前缀树（Trie）查找速度上都有数量级的跃升，即便加载十几万条广告与分流规则，单次匹配耗时也能稳定控制在微秒级。',
          '当你发现某个网站分流不符合预期——比如国内某款网游误走了代理导致高延迟，或者某个海外工具被误判为直连打不开——千万不要靠猜。打开客户端的“连接（Connections）”或“日志（Logs）”面板，在搜索框里输入该网站的关键词，客户端会清清楚楚地展示出：**当前请求的完整域名、实际命中的是哪一条规则（Rule）、以及最终被送去了哪个出站节点（Chain）**。看清命中结果后，只需在覆写配置的顶部补充一条高优先级的 `DOMAIN-SUFFIX` 规则，就能药到病除。',
        ],
        steps: [
          {
            num: '01',
            title: '在“连接”面板捕获异常请求的真实域名',
            detail: '刷新打不开或变慢的目标页面，同时在 Clash Verge Rev 的“连接”或“日志”页按域名搜索，确认它实际请求的主机名以及当前命中的规则条目。',
          },
          {
            num: '02',
            title: '判断属于“误直连”还是“误代理”',
            detail: '若海外网站显示命中了 `GEOIP,CN` 或 `DIRECT`，说明属于误直连；若国内软件或内网系统显示命中了 `MATCH -> Proxy`，说明属于误代理。',
          },
          {
            num: '03',
            title: '在覆写文件顶部插入高优先级修正规则',
            detail: '切勿把新规则追加到 `MATCH` 之后（永远不会生效）。应使用 `prepend-rules` 或覆写脚本将 `DOMAIN-SUFFIX,target.com,DIRECT/Proxy` 插入规则表最顶部。',
          },
          {
            num: '04',
            title: '关闭旧连接并二次核验命中链路',
            detail: '保存并重载配置后，先清理浏览器缓存或断开该域名的旧连接，重新访问并回到“连接”面板确认新规则已准确生效。',
          },
        ],
      },
    ],
    comparisonTable: {
      caption: '代理分流核心规则类型语法、匹配精度与性能特征对比',
      headers: ['规则类型', '示例写法', '匹配依据', '是否触发 DNS 解析', '误判风险', '典型用途'],
      rows: [
        ['DOMAIN', 'DOMAIN,api.openai.com,AI', '完整域名精确一致', '否', '极低', '单个关键 API 或子域名的精准放行/代理'],
        ['DOMAIN-SUFFIX', 'DOMAIN-SUFFIX,github.com,Proxy', '主域名及全部子域名', '否', '低', '绝大多数网站分流的首选标准语法'],
        ['DOMAIN-KEYWORD', 'DOMAIN-KEYWORD,openai,AI', '域名包含任意子串', '否', '较高', '跨多后缀品牌域名批量匹配（需慎用）'],
        ['IP-CIDR (+no-resolve)', 'IP-CIDR,192.168.0.0/16,DIRECT,no-resolve', '纯 IP 目标网段', '否（加参数后）', '极低', '私有局域网直连、纯 IP 通讯软件分流'],
        ['GEOIP', 'GEOIP,CN,DIRECT', '目标 IP 国家/地区库', '是（域名请求时）', '低（依赖库更新）', '位于规则表末端的国内外归属兜底'],
        ['PROCESS-NAME', 'PROCESS-NAME,qbittorrent.exe,DIRECT', '本地发起进程文件名', '否', '极低', '防止下载软件、国产网游误走代理流量'],
        ['RULE-SET', 'RULE-SET,cn-domain,DIRECT', '外部 MRS/YAML 规则集', '取决于集内行为', '低', '大规模模块化规则管理与自动同步'],
      ],
    },
    prosCons: {
      pros: [
        '规则分流能在同一时间实现国内高速直连与海外无缝代理，兼顾网速、体验与流量节省',
        '配合策略组细分后，可让不同网站自动走最适合的区域与 IP（如 AI 走日本、流媒体走新加坡、下载走直连）',
        '现代二进制规则集（MRS/SRS）大幅降低内存占用，支持毫秒级匹配十万级规则库',
      ],
      cons: [
        '规则顺序写错（如把自定义规则放到 MATCH 后面）会导致规则完全失效且无语法报错',
        '中前段 IP 规则若遗漏 `no-resolve`，会引发额外本地 DNS 解析延迟甚至 DNS 泄漏',
        '过宽的 `DOMAIN-KEYWORD` 或长期不更新的 GeoIP 数据库容易引发国内新 CDN 误走代理',
      ],
    },
    scenarios: [
      {
        title: '防止 PT/BT 下载工具偷跑机场流量',
        desc: '在规则最顶部增加 `PROCESS-NAME,qbittorrent.exe,DIRECT` 与 `PROCESS-NAME,Aria2c.exe,DIRECT`，无论下载什么资源都强制走本地宽带直连。',
      },
      {
        title: '居家办公需要同时访问公司内网与海外开发文档',
        desc: '将公司内网后缀与 `10.0.0.0/8` 私有网段置顶设为 `DIRECT`，再将 GitHub、Docker、npm 等开发源指向稳定的海外策略组，彻底告别反复开关代理的麻烦。',
      },
      {
        title: '屏蔽顽固应用内广告与隐私遥测上报',
        desc: '通过 `rule-providers` 引入轻量级社区广告拦截规则集，并将目标策略设为 `REJECT`，在请求发出前直接在本地毫秒级拦截。',
      },
    ],
    relatedFaqIds: ['faq-54', 'faq-60', 'faq-77'],
    relatedArticleUrls: [
      { label: '节点如何切换？select、url-test 与 fallback 策略组详解', href: '/knowledge/subscribe/how-to-switch-nodes/' },
      { label: 'TUN模式和系统代理有什么区别？三层与七层接管对比', href: '/knowledge/subscribe/tun-mode-vs-system-proxy/' },
      { label: 'Mihomo 配置文件结构与 rule-providers 详解', href: '/knowledge/clients/mihomo-config-explained/' },
      { label: '连上节点却打不开网页？DNS 与规则排错指南', href: '/knowledge/troubleshooting/connected-but-no-internet/' },
    ],
    sources: [
      'Mihomo (Clash.Meta) 官方文档：Rules 与 Rule Providers (MRS) 规范',
      'sing-box 官方文档：Route Rules 与 Rule Set (SRS) 二进制格式说明',
      'MetaCubeX/meta-rules-dat 开源规则仓库结构文档',
    ],
  },

  // =========================================================================
  // 7. KB-S08: tun-mode-vs-system-proxy
  // =========================================================================
  {
    slug: 'tun-mode-vs-system-proxy',
    categorySlug: 'subscribe',
    url: '/knowledge/subscribe/tun-mode-vs-system-proxy/',
    code: 'KB-S08',
    categoryName: '订阅与配置知识',
    title: 'TUN模式和系统代理有什么区别？三层虚拟网卡与应用层代理深度对比',
    seoTitle: 'TUN模式和系统代理有什么区别？三层虚拟网卡与应用层代理深度对比 | 机场SSR',
    metaDescription:
      '从 OSI 网络分层彻底讲透 TUN 模式与系统代理的本质区别：为什么命令行、Docker、游戏和桌面 App 不走系统代理，TUN 虚拟网卡与 Fake-IP 工作原理、权限要求及避坑指南。',
    subtitle: '为什么浏览器能翻出去，终端里的 git、curl、Docker 和游戏却依然超时？从 OSI 三层虚拟网卡到七层应用代理，一次厘清该何时开启 TUN 模式。',
    primaryKeyword: 'TUN模式和系统代理区别',
    secondaryKeywords: ['TUN模式原理', '系统代理局限', '虚拟网卡代理', 'Fake-IP与TUN', 'Clash开启TUN模式'],
    searchIntent: '技术对比 / 实操选型型：用户在 Clash Verge Rev 或 Mihomo 界面看到“系统代理”和“虚拟网卡模式（TUN）”两个开关，不知道该开哪一个、能不能同时开，以及开了 TUN 为什么会影响内网或耗电。',
    updatedAt: '2026-12-06',
    readTime: '10 分钟',
    author: '机场SSR技术编辑部',
    featured: true,
    popular: true,
    layoutKind: 'subscribe',
    entities: [
      { label: '网络层级', value: '系统代理（OSI 七层/应用层）vs TUN 模式（OSI 三层/网络层）' },
      { label: '接管机制', value: '修改系统 HTTP/SOCKS 代理注册表 vs 创建虚拟网卡并接管路由表' },
      { label: '核心能力差异', value: '系统代理仅管“听话”的 TCP/HTTP 应用；TUN 强制接管全机 TCP/UDP/ICMP 流量' },
      { label: '权限与依赖', value: '系统代理无需管理员权限；TUN 需管理员/Service 模式权限与内核 DNS 支持' },
    ],
    sections: [
      {
        id: 'osi-layer-difference',
        title: '一、一个最常见的困惑：为什么浏览器通了，终端和游戏却纹丝不动？',
        body: [
          '几乎每一位开发者和游戏玩家都经历过这样的瞬间：桌面右下角的 Clash Verge Rev 已经亮起了绿灯，Chrome 和 Edge 打开 Google、YouTube 流畅无比；可一旦切回 PowerShell 执行 `git clone`、`curl`、`pip install`，或者打开 Steam 联机游戏、WSL2 子系统与部分 Electron 桌面软件，终端却依然报 `Connection timed out`，仿佛代理根本没有开一样。',
          '造成这种“冰火两重天”的根源，在于传统**系统代理（System Proxy）**与**TUN 虚拟网卡模式（TUN Mode）**工作在计算机网络完全不同的层级上。系统代理本质上只是一个“君子协定”式的应用层（OSI 第七层/第五层）配置开关：当你打开系统代理时，客户端只是往 Windows 注册表或 macOS 系统网络偏好设置里写了一行公告——“本机的 HTTP/SOCKS5 代理端口位于 `127.0.0.1:7897`，有需要的软件请自觉把流量发过来”。',
          'Chrome、Safari、Edge 等主流浏览器非常遵守这个协定，启动时会主动读取系统代理设置并乖乖把请求转发给 `7897` 端口。但操作系统里还有大量“不读系统代理”的程序：绝大多数命令行工具（`git`、`curl`、`ssh`、`docker`、`npm`）、使用 UDP 协议通信的在线游戏和语音软件、部分自研网络栈的桌面客户端，以及 Windows 的 UWP 应用与 WSL2 虚拟机。它们根本不理会注册表里的代理地址，直接把数据包扔给了物理网卡直连出去，结果自然撞墙超时。',
          '而 **TUN 模式**则彻底抛弃了“靠软件自觉”的温和路线，直接下沉到操作系统的**网络层（OSI 第三层）**。开启 TUN 后，代理内核会在操作系统里注册一张虚拟网卡（例如 `Meta` 或 `utun`），并自动向系统路由表写入高优先级默认路由。从此以后，电脑上**任何进程、任何协议（包括 TCP、UDP 甚至 ICMP Ping）**发出的所有 IP 数据包，在离开物理网卡之前都会被操作系统内核强制送进这张虚拟网卡，再由代理内核拆包还原、匹配分流规则并决定直连还是送入海外节点。',
        ],
        subsections: [
          {
            id: 'tun-protocol-stack',
            title: 'TUN 模式里的 `system`、`gvisor` 与 `mixed` 协议栈该怎么选？',
            body: [
              '在配置 Mihomo 或 sing-box 的 TUN 参数时，常会看到 `stack`（网络协议栈）选项，提供 `system`、`gvisor` 和 `mixed` 三种模式。简单来说，`system` 栈直接复用操作系统的原生 TCP/IP 协议栈，吞吐性能最高、CPU 占用最低，但在部分 Windows 防火墙或杀毒软件环境下偶发兼容性冲突；`gvisor` 是 Google 开源的用户态纯 Go 协议栈，跨平台兼容性极强且不挑防火墙，但在千兆高速下载时 CPU 与内存开销略高于 `system`；而 `mixed`（混合栈，使用 `system` 处理 TCP、使用 `gvisor` 处理 UDP）兼顾了高速吞吐与 UDP 稳定性，是目前绝大多数桌面端用户的默认推荐值。',
            ],
          },
        ],
      },
      {
        id: 'dns-and-fakeip-coupling',
        title: '二、为什么开 TUN 模式必须配好 DNS 与 Fake-IP？揭秘底层的域名还原机制',
        body: [
          '很多用户兴冲冲地打开了 TUN 模式，结果却发现原本能打开的网页反而全打不开了，或者所有国内网站都开始误走海外流量。这背后的关键技术细节，在于**三层虚拟网卡原本是“看不见域名”的**。',
          '当你在系统代理模式下访问 `www.google.com` 时，浏览器直接把带有明文域名 `www.google.com` 的 HTTP CONNECT 或 SOCKS5 请求交给了代理内核，内核拿到域名就能直接去比对 `DOMAIN-SUFFIX,google.com,Proxy`。但在 TUN 模式下，数据包到达虚拟网卡时已经被操作系统封装成了纯 IP 包，包头里只剩下冰冷的目标 IP 地址（例如 `142.250.xxx.xxx`），原本的域名信息在离开应用层时就已经剥离了。',
          '为了让 TUN 模式依然能精准执行基于域名的规则分流（同时彻底杜绝本地运营商的 DNS 污染），现代代理内核引入了两套协同机制：**DNS 劫持（`dns-hijack`）**与 **Fake-IP（虚拟 IP 映射）**。开启 TUN 后，内核会自动接管系统所有发往 53 端口的 DNS 查询请求；当应用查询 `www.google.com` 时，内核不会真的去问本地运营商 DNS，而是瞬间在内存中分配一个保留私网段内的虚假 IP（通常是 `198.18.0.0/15`）返回给应用，并在内部哈希表里记下“ `198.18.0.12` = `www.google.com` ”。几微秒后，应用把目标为 `198.18.0.12` 的数据包发进 TUN 虚拟网卡，内核一查映射表就立刻还原出了原始域名 `www.google.com`，随后精准命中域名分流规则，并把域名直接交由远端海外节点做远程解析。',
          '理解了这一步，也就明白为什么在 TUN 模式下绝对不能删掉配置文件里的 `dns:` 区块，也不要在网卡里强行锁死某些会绕过本地 DNS 劫持的第三方加密 DNS 插件（如浏览器自带的“安全 DNS / DoH”与系统代理冲突时），否则一旦 DNS 劫持失效或 Fake-IP 缓存错乱，就会直接导致域名分流失灵或断网。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 桌面端高稳定性 TUN + Fake-IP 核心配置片段',
          code: `dns:
  enable: true
  listen: 0.0.0.0:1053
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  # 避开 Fake-IP 导致异常的局域网、NTP、STUN 与国内登录探测域名
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "time.*.com"
    - "ntp.*.com"
    - "+.stun.*.*"
    - "localhost.ptlogin2.qq.com"
  nameserver:
    - https://223.5.5.5/dns-query
    - https://doh.pub/dns-query

tun:
  enable: true
  stack: mixed                # 兼顾 TCP 高性能与 UDP 强兼容性
  auto-route: true            # 自动写入系统路由表接管全局流量
  auto-redirect: false        # Linux 透明代理网关按需开启，桌面端保持 false
  auto-detect-interface: true # 自动绑定当前出口物理网卡，防路由回环
  dns-hijack:
    - "any:53"
    - "tcp://any:53"
  strict-route: true          # 严格路由，防止部分系统绕过 TUN 产生流量泄漏`,
        },
      },
      {
        id: 'can-they-coexist',
        title: '三、系统代理和 TUN 模式能同时打开吗？开启 TUN 的规范步骤',
        body: [
          '这是一个在社区里被问过上万次的问题：“在 Clash Verge Rev 里，我打开了 TUN 模式之后，上面那个‘系统代理’开关到底要不要关掉？”答案非常明确：**绝大多数日常场景下，开启 TUN 模式后建议关闭系统代理，二者择一即可，没必要同时开启。**',
          '虽然在技术上同时打开两者通常不会立刻崩溃（浏览器走 `127.0.0.1:7897` 的应用层端口，其他不听话的程序走 TUN 虚拟网卡，最终都汇入同一个 Mihomo 内核），但双开会带来两个不必要的隐患：第一，部分应用（如 Electron 软件或 Java 程序）同时感知到系统代理和虚拟网卡路由时，可能触发重复代理或本地回环解析异常；第二，当你在排查某个软件的网络故障时，双开会让你分不清这条连接究竟是从 HTTP 端口进来的还是从 TUN 网卡进来的，平白增加排错复杂度。唯一例外是某些极其特殊的旧版软件（或需要显式读取 `HTTP_PROXY` 环境变量的工具）在仅开 TUN 时因为 Fake-IP 冲突而异常，才需要按需切回系统代理。',
          '在 Windows 和 macOS 上启用 TUN 模式时，因为涉及创建虚拟网络适配器和修改系统路由表，普通用户权限无法直接完成，因此必须先授权服务模式（Service Mode）。以 Clash Verge Rev 为例，只需在设置页点击安装并启用服务模式，通过一次系统管理员弹窗授权后，以后每次开机都无需右键“以管理员身份运行”，直接点亮 TUN 开关即可平滑接管全机流量。',
        ],
        steps: [
          {
            num: '01',
            title: '安装并启用客户端的 Service（服务）模式',
            detail: '在 Clash Verge Rev 的“设置 → 系统设置”中找到“服务模式”，点击盾牌图标完成安装与授权（macOS 输入锁屏密码，Windows 允许 UAC 弹窗）。',
          },
          {
            num: '02',
            title: '确认配置已启用内置 DNS 与合理的 Fake-IP 过滤',
            detail: '检查当前配置文件或覆写脚本中包含 `dns.enable: true` 与 `dns-hijack: [any:53]`，避免开启 TUN 后因缺少 DNS 接管导致全机无法解析域名。',
          },
          {
            num: '03',
            title: '关闭“系统代理”，点亮“虚拟网卡（TUN）模式”',
            detail: '先将“系统代理”开关拨回关闭状态，再打开“TUN 模式”，观察右下角托盘图标状态变化并确认网络适配器中已出现虚拟网卡。',
          },
          {
            num: '04',
            title: '同时验证浏览器与命令行工具连通性',
            detail: '打开浏览器访问常规海外网站，并在终端执行 `curl -I https://www.google.com`；若终端瞬间返回 `HTTP/2 200`，即证明三层透明接管已彻底生效。',
          },
        ],
        callout: {
          type: 'warning',
          title: '公司 VPN 与 TUN 模式的路由冲突预警',
          text: '当你需要连接公司内网 VPN（如 Cisco AnyConnect、WireGuard、OpenVPN、EasyConnect 或 Tailscale）时，切勿同时开启代理客户端的 TUN 模式！两个三层虚拟网卡都会争抢系统的默认路由表（`0.0.0.0/0`），极易造成路由黑洞导致公司内网与公网双双失联。使用企业 VPN 期间，请务必先关闭 TUN 模式，或改用仅接管浏览器的系统代理。',
        },
      },
      {
        id: 'when-to-use-which',
        title: '四、选型决策指南：系统代理与 TUN 模式各自的最佳战场',
        body: [
          '千万不要陷入“TUN 模式层级更低、技术更高级，所以我应该 24 小时无脑常驻 TUN”的误区。在真实办公与娱乐环境中，两种接管方式各有不可替代的优势区间，盲目常驻 TUN 反而可能在特定场景下添乱。',
          '如果你平时电脑的主要用途就是用浏览器查资料、看视频、逛社交平台，偶尔用一下自带代理设置功能的软件（如 Telegram Desktop、Discord），且几乎不折腾命令行开发或海外联机游戏，那么**系统代理**反而是最轻量、最省心的首选。它不需要管理员权限，不会触碰系统路由表，笔记本离电使用时电量消耗更低，而且完全不会和公司 VPN、内网杀毒网关或局域网投屏软件发生路由打架。',
          '反之，只要你符合以下任意一种画像，**TUN 模式**就是当之无愧的效率神器：第一，软件工程师与 AI 开发者，每天要在终端里高频使用 `git`、`curl`、`docker pull`、`pip`/`uv`/`npm`、`Claude Code` 或 `WSL2`，厌倦了在十几个配置文件里反复折腾 `HTTP_PROXY` 环境变量；第二，PC 联机游戏玩家，需要为不支持 SOCKS5 代理且重度依赖 UDP 传输的游戏客户端（如 Steam 联机、Minecraft、Apex 等）提供低延迟加速；第三，部分国产或跨平台桌面 App（如某些剪辑软件插件、独立 AI 客户端）顽固忽略系统代理，只有靠三层虚拟网卡才能把它们的流量强行拉进代理隧道。',
        ],
        subsections: [
          {
            id: 'tun-high-cpu-and-lan-fix',
            title: '开启 TUN 后局域网打印机连不上或笔记本掉电变快怎么解决？',
            body: [
              '如果在开启 TUN 后发现无法访问局域网 NAS、打印机或飞书/微信局域网传文件，通常是因为私有网段被 `strict-route` 误拦截或被分配了 Fake-IP。解决方法很简单：确保在 TUN 配置中保留了局域网私有段排除（`route-exclude-address` 包含 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12`），并在 `fake-ip-filter` 中放行 `*.lan` 与 `*.local`。至于功耗问题，由于 TUN 需要对全机所有直连和代理流量做内核态到用户态的包拷贝，在局域网拷贝几百 GB 大文件或跑满千兆国内下载时，建议顺手关闭 TUN 或将对应下载软件进程设为直连，即可立刻释放 CPU 占用。',
            ],
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'TUN 虚拟网卡模式与系统代理（System Proxy）全维度工程对比',
      headers: ['对比维度', '系统代理（System Proxy）', 'TUN 模式（虚拟网卡模式）'],
      rows: [
        ['OSI 网络层级', '应用层 / 会话层（HTTP / SOCKS5 端口）', '网络层（OSI 三层 IP 数据包接管）'],
        ['覆盖应用范围', '仅覆盖主动读取系统代理的软件（浏览器等）', '强制接管全机所有进程（含终端、WSL2、游戏、UWP）'],
        ['UDP 与 ICMP 支持', '仅支持显式走 SOCKS5 UDP 的极少数应用', '原生完整接管 TCP、UDP 与 ICMP（支持 Ping）'],
        ['系统权限要求', '无需管理员权限，普通用户即可随时开关', '必须具备管理员权限或安装 Service 服务模式'],
        ['对 DNS 的依赖', '低（浏览器直接把明文域名交给代理内核）', '极高（依赖 `dns-hijack` 与 Fake-IP 还原域名）'],
        ['资源消耗与续航', '极低（直连流量完全不经过代理内核）', '中等（全机流量需经虚拟网卡路由分拣，大流量略增 CPU）'],
        ['与公司 VPN 兼容性', '良好（互不抢占三层路由表）', '容易冲突（双虚拟网卡争抢默认路由导致断网）'],
      ],
    },
    prosCons: {
      pros: [
        'TUN 模式彻底解决命令行、Docker、WSL2、游戏与顽固桌面软件不走代理的痛点，一次开启全机生效',
        'TUN 模式原生接管 UDP 流量，配合支持 UDP 转发的节点可流畅支持海外语音、视频会议与联机游戏',
        '系统代理架构极简、零路由入侵、省电且不与企业 VPN 冲突，适合纯浏览器办公人群',
      ],
      cons: [
        'TUN 模式需要管理员/服务权限，且高度依赖正确的 DNS 劫持与 Fake-IP 过滤配置，配错容易整机断网',
        '开启 TUN 期间极易与公司 VPN（AnyConnect、EasyConnect、WireGuard 等）产生路由表冲突',
        '系统代理无法接管不读取系统设置的终端工具和大多数游戏，开发者需手动配置大量环境变量',
      ],
    },
    scenarios: [
      {
        title: '全栈开发者使用终端、Git、Docker 与 AI CLI 工具',
        desc: '安装 Service 服务模式并开启 TUN（关闭系统代理），无需再逐个配置 `http_proxy` 环境变量，终端、IDE 插件与 WSL2 全部无缝走规则分流。',
      },
      {
        title: '上班族在公司电脑上需要同时挂企业内网 VPN 查资料',
        desc: '务必保持 TUN 模式关闭，仅开启轻量级的“系统代理”，让浏览器正常访问海外技术文档，同时确保公司三层 VPN 路由纹丝不动。',
      },
      {
        title: 'PC 游戏玩家加速 Steam 联机或海外语音软件',
        desc: '开启 TUN 模式并将协议栈设为 `mixed`，同时确认所选机场节点已开启 `udp: true`，即可将游戏 UDP 数据包稳定送入低延迟专线。',
      },
    ],
    relatedFaqIds: ['faq-52', 'faq-53', 'faq-61'],
    relatedArticleUrls: [
      { label: '代理规则是什么？DOMAIN、IP-CIDR 与分流策略组原理', href: '/knowledge/subscribe/what-are-proxy-rules/' },
      { label: '连上节点却打不开网页？DNS 与 TUN 故障排查指南', href: '/knowledge/troubleshooting/connected-but-no-internet/' },
      { label: 'Mihomo 配置文件结构与 DNS/TUN 参数详解', href: '/knowledge/clients/mihomo-config-explained/' },
      { label: 'Clash Verge Rev 订阅导入与服务模式教程', href: '/knowledge/clients/clash-verge-rev-subscription/' },
    ],
    sources: [
      'Mihomo (Clash.Meta) 官方文档：TUN Inbound 与 Fake-IP / DNS Hijack 规范',
      'sing-box 官方文档：TUN Inbound Stack（system / gvisor / mixed）技术说明',
      'Wintun (WireGuard Project) Windows 三层虚拟网卡驱动架构文档',
    ],
  },
];
