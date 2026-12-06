import type { KnowledgeArticle } from './types';

export const catTroubleshootingArticlesA: KnowledgeArticle[] = [
  {
    slug: 'node-connection-failed',
    categorySlug: 'troubleshooting',
    url: '/knowledge/troubleshooting/node-connection-failed/',
    code: 'KB-T01',
    categoryName: '故障排查',
    title: '机场节点连接失败如何排查？从本地网络、时钟同步到入口状态的完整流程',
    seoTitle: '机场节点连接失败如何排查？本地网络、系统时钟与中转入口全链路诊断 | 机场SSR',
    metaDescription:
      '机场节点全部连接失败或单个节点报错怎么修？按本地网卡与代理端口、系统时钟同步、DNS解析、TLS握手与中转入口存活五层拆解，附 PowerShell 与终端诊断命令。',
    subtitle: '把“连不上”拆解为可验证的五层网络状态：用命令行逐层剥离本地环境、时钟偏差、协议配置与中转入口故障。',
    primaryKeyword: '机场节点连接失败',
    secondaryKeywords: ['机场节点连不上', '代理节点连接失败排查', '机场全部节点失效', 'TCP握手失败排查'],
    searchIntent: '故障诊断与可执行修复指南',
    updatedAt: '2026-04-12',
    readTime: '12 分钟',
    author: '机场SSR 网络工程组',
    featured: true,
    popular: true,
    layoutKind: 'troubleshooting',
    entities: [
      { label: '排查模型', value: '五层递进诊断（物理网卡 → 本地代理 → 时钟/协议 → 入口连通 → 出口链路）' },
      { label: '核心工具', value: 'Test-NetConnection / curl / w32tm / Mihomo 日志面板' },
      { label: '高频诱因', value: '订阅过期未刷新、系统时间偏差超 90 秒、入口域名解析失败、多代理端口冲突' },
      { label: '适用客户端', value: 'Clash Verge Rev / Mihomo / Shadowrocket / sing-box / v2rayN' },
    ],
    sections: [
      {
        id: 'symptom-classification',
        title: '第一步：先给“连接失败”做症状定性，别盲目重装客户端',
        body: [
          '在实际运维与用户排障中，“机场节点连接失败”并不是单一故障，而是五种完全不同底层错误在界面上的笼统表现。许多用户遇到节点红叉或浏览器转圈后，第一反应是卸载重装客户端或频繁切换节点，结果不仅浪费时间，还可能把原本正常的配置文件覆盖损坏。高效的排障必须先观察客户端日志与影响范围，用 30 秒完成症状归类。',
          '判断的核心维度只有两个：第一是故障影响面，即“单个/部分地区节点失败”还是“整条订阅全部节点同时失联”；第二是失败发生的阶段，即“在客户端测速阶段就显示 Timeout / Error”，还是“测速有延迟数值但浏览器或应用无法加载页面”。前者通常指向节点入口可达性、认证凭据或传输层握手，后者则往往是本地系统代理、TUN 路由表、DNS 劫持或分流规则异常。',
        ],
        subsections: [
          {
            id: 'symptom-all-vs-partial',
            title: '全节点失联与局部节点失联的根本差异',
            body: [
              '如果整份订阅里的香港、日本、新加坡、美国节点在短时间内全部连接失败，优先怀疑“共用上游或本地共性条件”：例如套餐流量耗尽或到期、本地宽带断网或光猫重启、系统时间与标准时间偏差超过协议容忍阈值、安全软件拦截了代理内核出站连接，或者机场中转入口统一更换了域名而你仍在使用旧缓存订阅。',
              '如果仅是某一批节点（例如所有日本节点或所有标注 IEPL 的节点）连接失败，而其他地区节点依然可以正常访问目标网站，这说明你的本地客户端、代理端口、系统时钟与基础宽带均处于健康状态，问题高度集中在特定中转机房维护、上游落地机故障或单个入口 IP 遭遇区域性运营商路由阻断。',
            ],
          },
          {
            id: 'symptom-log-signals',
            title: '从客户端日志关键词快速锁定报错层级',
            body: [
              '在 Clash Verge Rev、v2rayN 或 sing-box 中打开实时日志面板（将日志级别临时调至 info 或 debug），几秒钟就能看到内核吐出的真实错误栈。遇到 dial tcp: lookup xxx: no such host 说明入口域名 DNS 解析失败；遇到 connection refused 通常是目标端口未监听或本地端口冲突；遇到 i/o timeout 多为中转入口丢包阻断或防火墙静默丢弃；遇到 unexpected EOF、TLS handshake timeout 或 bad record MAC 则指向协议参数不匹配、SNI 阻断或时钟漂移。',
            ],
          },
        ],
        callout: {
          type: 'warning',
          title: '排障前先关闭“多代理叠加”',
          text: '同时开启公司 VPN、游戏加速器、浏览器代理插件（如 SwitchyOmega）与系统代理客户端，会导致流量在本地回环端口之间互相劫持。开始排查前，务必退出其他网络代理软件并将浏览器代理设为“跟随系统”或关闭第三方代理扩展。',
        },
      },
      {
        id: 'layered-root-cause',
        title: '五层分层排查流程：从本地网络到机场中转入口逐一核验',
        body: [
          '确定故障症状后，按照“由近及远、由底层到应用层”的顺序执行五层核验。只要某一层测试不通过，就立刻在该层修复并复测，不需要跳跃到下一层瞎猜。这套流程同样适用于 Windows、macOS 与 Linux 桌面端。',
        ],
        steps: [
          {
            num: '01',
            title: '核验本地直连网络与代理环境变量残留',
            detail:
              '先彻底关闭客户端的系统代理与 TUN 模式，确认本地直连访问国内站点（如 baidu.com 或 223.5.5.5）是否正常。在 Windows 上检查“设置 → 网络和 Internet → 代理”，确认手动代理服务器处于关闭状态，且环境变量 HTTP_PROXY / HTTPS_PROXY 没有残留指向失效的 127.0.0.1:7890。',
          },
          {
            num: '02',
            title: '核验系统时钟与 NTP 同步精度',
            detail:
              'VMess、VLESS、Trojan TLS 证书校验以及 Hysteria2 握手都强依赖准确的系统时间。若本地系统时间与 UTC 标准时间偏差超过 90 秒（VMess 甚至在 30～60 秒以上就会触发认证拒绝），所有采用时间敏感校验的节点会瞬间全部连接失败。开启自动时间同步并手动触发一次 NTP 校准。',
          },
          {
            num: '03',
            title: '核验订阅状态、流量余量与端口配置',
            detail:
              '登录机场官网面板（若主域名打不开请使用官方备用导航页），确认套餐未过期、剩余流量大于零、订阅链接未因重置密码或安全策略而失效。随后在客户端手动执行一次“更新订阅”，避免本地仍指向已经下线的旧中转域名或旧端口。',
          },
          {
            num: '04',
            title: '核验中转入口域名解析与 TCP 端口连通性',
            detail:
              '从客户端节点详情中复制任意一条失败节点的服务器地址（域名或 IP）与端口号，在终端使用 DNS 查询与 TCP 端口探测命令，验证本地运营商是否能解析该域名，以及 TCP 三次握手是否能在 2 秒内建立。若 TCP 都无法连通，说明故障在本地防火墙或中转入口链路层。',
          },
          {
            num: '05',
            title: '核验传输协议、TLS 握手与内核版本兼容性',
            detail:
              '如果 TCP 端口能连通，但代理内核日志依然报握手失败或 EOF，通常是客户端内核版本过旧，不支持机场新切换的 VLESS REALITY、Hysteria2、AnyTLS 或 Shadowsocks-2022 加密套件，或者配置文件中的 skip-cert-verify、sni、alpn 参数与服务端不一致。升级 Mihomo / sing-box 内核至最新稳定版后重测。',
          },
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows PowerShell 五层一键诊断命令（逐行执行）',
          code: `# 1. 检查系统代理与环境变量是否残留异常端口
Get-ItemProperty -Path 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings' | Select-Object ProxyEnable, ProxyServer
Get-ChildItem Env: | Where-Object { $_.Name -match 'PROXY' }

# 2. 检查当前系统时间与 NTP 同步偏差（需管理员权限执行 resync）
w32tm /query /status
w32tm /resync /force

# 3. 替换为节点详情中的真实入口域名与端口，测试 DNS 解析与 TCP 连通性
Resolve-DnsName -Name "entry.example-node.com" -Server 223.5.5.5
Test-NetConnection -ComputerName "entry.example-node.com" -Port 443

# 4. 测试本地代理端口（默认 7897 或 7890）是否正常监听并可转发 HTTPS
Test-NetConnection -ComputerName 127.0.0.1 -Port 7897
curl.exe -x http://127.0.0.1:7897 -I --connect-timeout 8 https://www.gstatic.com/generate_204`,
        },
      },
      {
        id: 'macos-linux-and-firewall',
        title: 'macOS / Linux 终端核验与本地防火墙放行要点',
        body: [
          '在 macOS 与 Linux 环境下，节点连接失败常常隐蔽在系统级网络配置里：例如 macOS 开启了“iCloud 专用代理”或遗留的第三方 VPN 配置描述文件，会抢占 utun 虚拟网卡的默认路由；而在 Windows Defender、火绒、360 或企业终端安全软件（EDR）环境中，代理内核可执行文件（如 mihomo.exe 或 sing-box.exe）被误判为灰产程序并静默拦截出站连接，也是全节点无法连接的头号元凶。',
        ],
        subsections: [
          {
            id: 'macos-linux-commands',
            title: 'macOS / Linux 快速核验命令',
            body: [
              '在 macOS 或 Linux 终端中，可以使用 nc（netcat）与 curl 分别验证中转入口 TCP 可达性与本地代理出口连通性。同时使用 sntp 或 timedatectl 核对系统时钟是否偏离，避免双系统（Windows + Linux）切换后硬件时钟（RTC）错乱导致的整点 8 小时时差问题。',
            ],
          },
          {
            id: 'security-software-whitelist',
            title: '安全软件拦截与双系统时钟错乱的精准处理',
            body: [
              '如果 Test-NetConnection 测试节点入口 443 端口返回 TcpTestSucceeded : True，但客户端内测速全部失败且日志显示 permission denied 或 connectex: An attempt was made to access a socket in a way forbidden by its access permissions，基本可以 100% 确定是防火墙或杀毒软件阻断了内核进程。此时需要将客户端安装目录及内核所在目录同时加入杀毒软件排除项与 Windows 防火墙出站允许列表。',
              '对于 Windows 与 Ubuntu 双系统用户，若切换系统后发现时间正好差 8 小时，不仅会导致机场节点连接失败，还会让所有 HTTPS 网站提示证书过期。应在 Linux 中执行 timedatectl set-local-rtc 1 或在 Windows 注册表中将 RealTimeIsUniversal 设为 1，从根源消除时钟跳变。',
            ],
          },
        ],
        codeBlock: {
          lang: 'bash',
          title: 'macOS / Linux 入口连通性与代理链路核验',
          code: `# 1. 查看系统时间与 NTP 同步状态（macOS 可用 sntp -sS time.apple.com）
date -u
timedatectl status 2>/dev/null || sntp time.apple.com

# 2. 测试中转入口 TCP 握手耗时（替换真实域名与端口）
nc -zv -G 5 entry.example-node.com 443

# 3. 绕过系统代理直接通过本地混合端口测试海外 204 响应
curl -x http://127.0.0.1:7897 -w "http_code=%{http_code} time_connect=%{time_connect}s time_total=%{time_total}s\\n" -o /dev/null -s https://www.gstatic.com/generate_204`,
        },
      },
      {
        id: 'isp-and-entry-isolation',
        title: '区分“本地运营商拦截”与“机场服务端故障”的对照实验',
        body: [
          '完成本地四层核验后，如果单个或多个中转入口的 TCP 探测依然超时，你需要用最小成本判断问题出在“你当前的宽带/Wi-Fi 出口”还是“机场服务端确实宕机”。最可靠的对照方法是切换完全独立的物理接入网络：断开电脑 Wi-Fi，用手机 5G/4G 流量开启热点供电脑连接（注意不要使用同一家运营商，例如宽带是电信则尽量用联通或移动热点测试）。',
          '如果在手机热点下同一批节点瞬间恢复连接，说明机场节点本身存活，故障属于原宽带的区域性运营商路由黑洞、IPv6 优先回落异常或校园网/公司内网防火墙对非标准端口的封禁。此时可以优先尝试切换机场提供的 443 端口节点、关闭本地网卡的 IPv6 协议栈进行复测，或在客户端设置中将 DNS 改为 DoH（DNS over HTTPS）以绕过宽带侧 DNS 污染。如果切换不同运营商热点后依然全线超时，且官方频道或状态页有维护公告，则确认是服务端故障，耐心等待入口切换并及时刷新订阅即可。',
        ],
        callout: {
          type: 'tip',
          title: '保留至少一条备用接入通道',
          text: '日常重度依赖跨境网络进行开发、学术或远程办公的用户，建议在客户端内长期维护两家不同上游线路（例如一家 BGP 中转 + 一家 IEPL 专线或不同落地架构）的按量/小流量备用订阅，主线路突发维护时可在 3 秒内无痛切换。',
        },
      },
    ],
    comparisonTable: {
      caption: '机场节点连接失败常见日志报错、根因与精准修复对照表',
      headers: ['客户端日志/现象关键词', '大概率根因层级', '核验方法', '对应修复动作'],
      rows: [
        [
          'lookup xxx: no such host',
          '本地 DNS 解析失败或入口域名已被污染/下线',
          '执行 Resolve-DnsName / dig 对比 223.5.5.5 与系统默认 DNS',
          '更新订阅获取新入口域名；在客户端配置可靠国内 DoH/DoT 上游 DNS',
        ],
        [
          'i/o timeout / TcpTestSucceeded: False',
          '中转入口宕机、运营商路由丢包或校园网封禁非常用端口',
          '手机热点对照测试 + Test-NetConnection 探测节点端口',
          '切换 443 端口节点或备用中转组；若全网超时则等待服务商切换入口',
        ],
        [
          'EOF / unexpected EOF / TLS handshake error',
          '系统时钟偏差、SNI 被重置或协议/加密套件不匹配',
          '核对 w32tm 时间偏差并查看节点协议与当前内核版本',
          '强制同步 NTP 时间；升级 Mihomo/sing-box 内核至最新稳定版',
        ],
        [
          'connection refused (127.0.0.1:7897)',
          '代理内核未正常启动或本地监听端口被其他程序占用',
          '执行 netstat -ano 或 Test-NetConnection 检查本地监听端口',
          '关闭冲突程序或在设置中更换混合端口（如改为 17897）后重启内核',
        ],
        [
          'access denied / socket forbidden',
          'Windows 防火墙、杀毒软件或企业安全客户端拦截内核出站',
          '查看安全软件拦截日志，对比 PowerShell 直连与内核日志差异',
          '将客户端目录与内核可执行文件加入安全软件白名单与防火墙放行规则',
        ],
      ],
    },
    prosCons: {
      pros: [
        '按“物理网络 → 系统时钟 → 订阅余量 → 入口 TCP → 协议内核”逐层排查，5 分钟内可精准定界故障归属',
        '善用客户端实时日志与 204 连通性探测命令，能直接跳过界面假象看到真实错误栈',
        '通过手机异网热点做对照实验，可立刻区分是本地宽带/公司内网限制还是机场入口故障',
      ],
      cons: [
        '盲目卸载重装客户端或清空全部配置，不仅无法解决时钟偏差与入口故障，还会丢失自定义分流规则',
        '同时开启多个代理客户端、浏览器代理扩展与加速器，极易制造本地端口环路与路由冲突',
        '长期不更新订阅与客户端内核，会在机场切换新中转域名或升级协议后突然遭遇大面积断连',
      ],
    },
    scenarios: [
      {
        title: '场景一：早起开机全节点红叉，但手机同一 Wi-Fi 下却能正常使用',
        desc: '大概率是电脑端系统时钟偏移（常见于双系统或主板电池老化）、Windows 杀毒软件半夜自动更新病毒库误杀/拦截了代理内核，或昨晚异常关机导致系统代理环境变量残留。优先执行 w32tm /resync 并检查安全软件拦截记录。',
      },
      {
        title: '场景二：公司或校园网下节点全部连接失败，回家宽带立刻恢复',
        desc: '典型内网防火墙拦截特征：部分企业网与高校网会封禁非 80/443 的高位 TCP 端口以及全部 UDP 流量（导致 Hysteria2 失效）。在客户端优先筛选基于 TCP 443 端口的 VLESS REALITY 或 Trojan 节点，并关闭 UDP 代理或 QUIC 协议。',
      },
      {
        title: '场景三：测速显示延迟 80ms，但浏览器打开任何网页都提示连接已重置',
        desc: '说明节点入口与海外链路本身畅通，故障位于本机流量接管层。检查浏览器是否开启了“安全 DNS（DoH）”与客户端 Fake-IP 冲突、是否安装了冲突的代理插件，或关闭系统代理改用 TUN 模式测试是否恢复。',
      },
    ],
    relatedFaqIds: ['faq-76', 'faq-61', 'faq-65'],
    relatedArticleUrls: [
      { label: '节点超时如何排查：URL-Test 与协议定位', href: '/knowledge/troubleshooting/node-timeout-troubleshooting/' },
      { label: '订阅更新失败怎么办：域名阻断与代理更新修复', href: '/knowledge/troubleshooting/subscription-update-failed/' },
      { label: 'TLS 握手超时深度诊断指南', href: '/diagnostics/tls-handshake-timeout/' },
      { label: 'DNS 泄漏与延迟异常排查专题', href: '/diagnostics/dns-leak-and-latency/' },
    ],
    sources: [
      'Mihomo (Clash.Meta) 官方文档：日志级别、连接生命周期与排障参考',
      'IETF RFC 5905：Network Time Protocol (NTP) 时间同步机制规范',
      'Microsoft Learn：Windows Test-NetConnection 与 w32tm 命令行诊断手册',
    ],
  },
  {
    slug: 'subscription-update-failed',
    categorySlug: 'troubleshooting',
    url: '/knowledge/troubleshooting/subscription-update-failed/',
    code: 'KB-T02',
    categoryName: '故障排查',
    title: '订阅更新失败怎么办？域名阻断、TLS 报错与代理更新修复方法',
    seoTitle: '订阅更新失败怎么办？域名阻断、TLS 证书报错与代理更新完整修复方案 | 机场SSR',
    metaDescription:
      'Clash Verge Rev、Shadowrocket 更新订阅失败、报 TLS handshake error、403 或解析失败怎么解决？系统拆解订阅拉取链路，提供代理更新、UA 修正与本地导入修复步骤。',
    subtitle: '订阅更新本质是一次带特定 User-Agent 的 HTTPS 请求：看懂状态码与握手报错，就能在 2 分钟内恢复节点列表同步。',
    primaryKeyword: '订阅更新失败怎么办',
    secondaryKeywords: ['机场订阅更新失败', 'Clash订阅拉取失败', '订阅链接打不开', '订阅TLS报错修复'],
    searchIntent: '报错排查与具体修复操作',
    updatedAt: '2026-04-12',
    readTime: '11 分钟',
    author: '机场SSR 网络工程组',
    featured: true,
    popular: true,
    layoutKind: 'troubleshooting',
    entities: [
      { label: '核心机制', value: 'HTTPS GET 拉取 + User-Agent 格式识别 + YAML/Base64 配置解析' },
      { label: '高频报错', value: 'TLS handshake timeout / 403 Forbidden / 502 Bad Gateway / YAML Parse Error' },
      { label: '关键开关', value: '代理更新（Use Proxy）、系统代理回退、自定义 User-Agent、订阅地址更换' },
      { label: '安全提醒', value: '避免将有效订阅链接随意粘贴到未知第三方在线订阅转换站' },
    ],
    sections: [
      {
        id: 'how-subscription-fetch-works',
        title: '先搞懂原理：点击“更新订阅”时，客户端到底做了哪四件事？',
        body: [
          '当你在 Clash Verge Rev、Shadowrocket 或 sing-box 里点击“更新订阅”时，客户端并不是在连接代理节点本身，而是在向机场的订阅分发服务器发起一次标准的 HTTPS GET 请求。整个过程严格经过四个环节：DNS 解析订阅域名、建立 TCP 与 TLS 加密连接、携带特定 User-Agent 请求头获取配置文本、最后在本地校验 YAML 或 JSON 语法并写入配置文件。',
          '这四个环节中任意一步出错，界面都会笼统弹出“订阅更新失败”或“Fetch failed”。如果你不区分究竟是订阅域名在直连环境下被阻断，还是客户端请求头被后端 WAF 拦截，或是旧节点已挂但你却勾选了“通过代理更新”，就很容易陷入反复点击重试却永远报错的死循环。',
        ],
        subsections: [
          {
            id: 'direct-vs-proxy-update-trap',
            title: '“直连更新”与“代理更新”的双向死锁陷阱',
            body: [
              '订阅更新失败最经典的悖论叫做“鸡生蛋死锁”：一方面，许多机场的默认订阅域名在直连宽带下容易遭到 DNS 污染或 SNI 阻断，必须走现有代理节点才能拉取成功；另一方面，如果你当前的全部旧节点都已经失效，而客户端却开启了“通过代理更新订阅（Use Proxy / With Proxy）”，更新请求就会强行发往已死掉的本地代理端口，导致必然超时。',
              '因此，排障的第一步就是确认当前“更新订阅”走的是直连还是代理：若旧节点仍有一两个可用，应优先切到可用节点再勾选“通过代理更新”；若旧节点全部阵亡，必须先关闭“通过代理更新”，改用直连尝试机场官方提供的“国内直连订阅域名”或防屏蔽备用地址。',
            ],
          },
          {
            id: 'user-agent-and-format-mismatch',
            title: 'User-Agent 识别错误导致的格式不兼容',
            body: [
              '现代机场后端（如 V2Board、Xboard、SSPanel）通常会根据请求头里的 User-Agent 自动返回不同格式的配置文件：识别到 Clash / Mihomo 时返回 YAML，识别到 Shadowrocket 或 v2rayN 时返回 Base64 节点列表，识别到 sing-box 时返回 JSON。如果你的客户端自定义了错误的 UA，或者把浏览器直接下载的 Base64 文本硬塞给只认 YAML 的配置槽位，客户端就会在第四步报 YAML parse error 或 invalid profile。',
            ],
          },
        ],
        callout: {
          type: 'warning',
          title: '切勿轻易把订阅链接丢进陌生在线转换网站',
          text: '订阅链接包含你的明文账户 Token，相当于机场账号的免密通行证。遇到更新失败时，不要随便在网上搜索“免费订阅转换”并粘贴链接，以免 Token 被记录盗刷流量；如需转换，请优先使用机场官网自带的专用订阅格式链接或本地开源转换工具。',
        },
      },
      {
        id: 'diagnostic-steps',
        title: '六步精准排查与修复订阅更新失败',
        body: [
          '不需要靠运气盲点“刷新”，按照下面六个步骤配合命令行探测，你可以直接看到订阅服务器返回的真实 HTTP 状态码与 TLS 握手结果，从而一击命中根因。',
        ],
        steps: [
          {
            num: '01',
            title: '用 curl 命令行剥离客户端干扰，直看 HTTP 状态码',
            detail:
              '在 PowerShell 或终端中模拟客户端的 User-Agent 请求订阅链接（只获取响应头与前几行内容）。如果返回 HTTP 200 且内容包含 proxies: 字样，说明订阅链接完全有效，问题出在客户端自身设置；如果返回 401/403/404，说明 Token 已重置、套餐到期或 UA 被拦截；如果卡在 TLS 握手或连接重置，则是订阅域名直连被阻断。',
          },
          {
            num: '02',
            title: '根据节点存活状态正确切换“直连更新”与“代理更新”',
            detail:
              '在 Clash Verge Rev 中，右键目标订阅配置文件 → 编辑信息（Edit Info），找到“通过代理更新（Use Proxy）”与“使用系统代理（Use System Proxy）”开关。当手中仍有可用节点时开启代理更新；当所有节点均失效时关闭代理更新并测试直连拉取。',
          },
          {
            num: '03',
            title: '核对账户面板获取最新的防屏蔽订阅域名',
            detail:
              '机场的订阅域名可能因遭到封锁而定期轮换。通过官方发布的备用网址、Telegram 通知频道或邮件公告进入用户面板，点击“一键复制订阅”核对新旧域名是否发生变化。注意：切勿在未确认原因前频繁点击“重置订阅地址”，一旦重置，你所有其他设备（手机、平板、路由器）上的旧订阅都会立刻失效。',
          },
          {
            num: '04',
            title: '排查系统时钟与根证书过期导致的 TLS 报错',
            detail:
              '如果报错明确出现 x509: certificate has expired or is not yet valid 或 TLS handshake failed，先核对电脑/手机的系统日期和时间是否准确；其次检查老旧操作系统（如长期未更新的 Windows 7/10 或旧版 macOS）是否缺失 Let’s Encrypt ISRG Root X1 根证书，必要时临时在订阅编辑项中测试跳过证书校验（仅作定位，长期使用应修复系统根证书）。',
          },
          {
            num: '05',
            title: '修正 User-Agent 与客户端内核版本',
            detail:
              '如果后端返回的是标准 YAML，但客户端提示 unsupported proxy type（例如不支持 anytls、hysteria2 或 vless reality），说明你的客户端内核版本过老，无法解析机场新下发的协议字段。升级 Clash Verge Rev 至最新版本并在内核管理中切换为最新 Mihomo 稳定版即可消除解析报错。',
          },
          {
            num: '06',
            title: '终极兜底方案：浏览器下载后本地导入配置文件',
            detail:
              '如果遇到极端的 Cloudflare 盾拦截客户端请求（curl 报 403 且返回 HTML 挑战页，但手机流量或浏览器能打开），可以直接在浏览器打开订阅链接（或带 flag=clash 参数的专用地址），将页面保存为 .yaml 文件，再在客户端选择“新建 → Local 本地文件”导入使用，待网络环境恢复后再切回远程订阅。',
          },
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows PowerShell 诊断订阅链接响应与 TLS 状态',
          code: `# 1. 模拟 Clash Verge / Mihomo 请求头，测试直连拉取订阅的状态码与耗时（将 URL 替换为你的真实订阅）
$subUrl = "https://sub.example-airport.com/api/v1/client/subscribe?token=YOUR_TOKEN"
curl.exe -v -I -A "clash-verge/v2.2.0" --connect-timeout 10 $subUrl

# 2. 若直连超时或被重置，尝试通过当前仍可用的本地代理端口拉取
curl.exe -x http://127.0.0.1:7897 -I -A "clash-verge/v2.2.0" --connect-timeout 10 $subUrl

# 3. 预览返回内容前 15 行，验证是合法 YAML 还是被 WAF 拦截成了 HTML 错误页
curl.exe -s -L -A "clash-verge/v2.2.0" --connect-timeout 10 $subUrl | Select-Object -First 15`,
        },
      },
      {
        id: 'special-client-fixes',
        title: '不同客户端（Clash Verge Rev / Shadowrocket / sing-box）的专属修复要点',
        body: [
          '虽然订阅更新的底层协议一致，但不同平台客户端在默认请求头、TLS 校验策略与代理更新开关的位置上差异较大，很多用户正是卡在某个隐藏开关上。',
        ],
        subsections: [
          {
            id: 'clash-verge-rev-sub-fix',
            title: 'Clash Verge Rev：区分“配置级更新选项”与“全局覆写冲突”',
            body: [
              '在 Clash Verge Rev 中，不仅可以在单个订阅的“编辑信息”里单独设置更新间隔、User-Agent、仅通过代理更新，还会受到“全局扩展配置（Merge）”或“全局扩展脚本（Script）”的影响。如果你自己写过 JavaScript 覆写脚本，脚本里出现语法错误或引用了不存在的策略组名称，即使远程 YAML 拉取成功，客户端也会在应用阶段报错并回滚为更新失败。排查时可先临时禁用全局扩展脚本再重试更新。',
            ],
          },
          {
            id: 'shadowrocket-ios-sub-fix',
            title: 'iOS Shadowrocket：后台更新失败与规则缓存清理',
            body: [
              '在 iPhone 的 Shadowrocket（小火箭）中，订阅更新失败常见于两个原因：一是开启了“设置 → 订阅 → 通过代理更新”，而当前选中的节点恰好不可用；二是国内运营商移动网络对特定订阅域名施加了劫持。可先关闭代理更新、切换 Wi-Fi 与 5G 蜂窝网络对比测试，或在“设置 → 订阅”中关闭“打开时更新”改为手动左滑单条订阅更新，同时检查“配置”页面是否误选了包含损坏规则的远程 conf 文件。',
            ],
          },
        ],
        codeBlock: {
          lang: 'yaml',
          title: '健康 Clash/Mihomo 订阅响应头与基础结构自检示例',
          code: `# 合法的响应头通常会包含流量与到期元数据（非必须，但有助于判断 Token 有效）
# subscription-userinfo: upload=12345678; download=987654321; total=107374182400; expire=1798761600

# 合法的 YAML 配置开头通常包含基础端口与 proxies 节点列表：
mixed-port: 7890
allow-lan: false
mode: rule
log-level: info
proxies:
  - name: "香港 IEPL 01"
    type: trojan
    server: hk01.example-node.com
    port: 443
    password: "your-password"
    sni: hk01.example-node.com`,
        },
      },
      {
        id: 'preventive-practices',
        title: '如何避免以后频繁遭遇订阅更新失败？',
        body: [
          '长期稳定的订阅管理需要养成三个习惯：第一，将订阅自动更新间隔设置为 24 小时或 48 小时，而不是 15 分钟一次，高频轮询不仅毫无意义，还容易触发机场后端的频率限制（HTTP 429 Too Many Requests）；第二，定期在本地导出并备份一份可用的配置文件快照，一旦遇到机场面板临时维护或域名轮换，可以直接切回本地快照保底连通；第三，只使用受信任的客户端自带更新逻辑，避免在多台设备上反复点击“重置订阅 Token”导致全家桶配置同时失效。',
        ],
      },
    ],
    comparisonTable: {
      caption: '订阅更新失败常见报错代码、根因与修复方案对照表',
      headers: ['报错信息 / HTTP 状态码', '故障本质原因', '快速验证方式', '精准修复步骤'],
      rows: [
        [
          'HTTP 401 / 403 Forbidden',
          '订阅 Token 失效、套餐到期或后端 Cloudflare WAF 拦截当前 UA',
          '登录面板核对套餐状态，用 curl 更换 UA 测试',
          '续费或重新复制最新订阅链接；在订阅设置中将 UA 改为 clash-verge 或 mihomo',
        ],
        [
          'HTTP 429 Too Many Requests',
          '自动更新间隔过短或短时间内连续手动刷新触发限流',
          '观察响应头 Retry-After 字段',
          '等待 10～30 分钟后重试，将自动更新间隔调至 24 小时以上',
        ],
        [
          'HTTP 502 / 503 / 504',
          '机场面板后端服务维护、数据库过载或反代网关超时',
          '浏览器访问机场官网确认面板是否正常打开',
          '无需修改本地配置，查看官方维护公告，待服务端恢复后重新拉取',
        ],
        [
          'TLS handshake timeout / EOF',
          '直连环境下订阅域名遭 SNI 阻断，或开启代理更新但旧节点已死',
          '对比直连 curl 与走可用代理 curl 的返回差异',
          '有可用节点时开启“通过代理更新”；全断时关闭代理更新并换官方备用域名',
        ],
        [
          'YAML parse error / invalid profile',
          '返回了 Base64/HTML 错误页而非 YAML，或内核不支持新协议字段',
          'curl 查看返回文本前 15 行是否为合法 YAML',
          '确认复制的是 Clash 专用订阅链接；升级 Mihomo 内核；临时关闭自定义覆写脚本',
        ],
      ],
    },
    prosCons: {
      pros: [
        '使用 curl -v -I 实测订阅地址，能绕过客户端模糊报错直接定位到具体 HTTP 状态码与 TLS 阶段',
        '灵活切换“直连更新”与“通过代理更新”，可快速打破旧节点失效与域名阻断造成的死锁',
        '保留一份本地可用 YAML 备份，在机场面板短暂维护时依然能维持业务不断线',
      ],
      cons: [
        '一遇到更新失败就在面板里点“重置订阅链接”，会导致手机、电脑、软路由全部设备旧配置瞬间作废',
        '将包含账户 Token 的订阅地址直接粘贴到第三方不明在线转换站，存在严重的流量盗刷与隐私泄露风险',
        '把自动更新频率设为几分钟一次，极易被机场防火墙误判为恶意爬虫并封禁 IP',
      ],
    },
    scenarios: [
      {
        title: '场景一：换了新电脑刚装好 Clash Verge Rev，第一次导入订阅就报超时',
        desc: '新机没有任何可用历史节点，若默认订阅域名在当前宽带下受阻，直连拉取就会超时。此时应先登录机场官网查看是否提供“国内免翻订阅链接”，或先用手机端已连通的代理开热点/局域网共享完成首次拉取。',
      },
      {
        title: '场景二：订阅能更新成功，但节点列表变成空的或只剩一条提示信息',
        desc: '说明 HTTPS 请求已经成功到达机场后端（HTTP 200），但后端根据你的账户状态返回了“占位提示节点”（如“套餐已到期”、“流量已用尽”或“请升级客户端”）。直接查看那条节点的名称文字并登录面板核对账户状态。',
      },
      {
        title: '场景三：更新订阅提示脚本执行失败或配置校验不通过',
        desc: '九成是用户启用了过时的全局扩展配置（Merge）或第三方覆写脚本，或者新订阅中新增了 Hysteria2 / AnyTLS 节点而本地 Mihomo 内核版本停留在一年前。先关闭全局扩展脚本并升级内核即可解决。',
      },
    ],
    relatedFaqIds: ['faq-42', 'faq-41', 'faq-79', 'faq-48'],
    relatedArticleUrls: [
      { label: '如何正确更新机场订阅与设置自动更新频率', href: '/knowledge/subscribe/how-to-update-subscription/' },
      { label: '机场节点连接失败完整排查流程', href: '/knowledge/troubleshooting/node-connection-failed/' },
      { label: 'Clash Verge Rev 无法启动与配置损坏修复', href: '/knowledge/troubleshooting/clash-verge-rev-wont-start/' },
      { label: 'TLS 握手超时诊断专题', href: '/diagnostics/tls-handshake-timeout/' },
    ],
    sources: [
      'Clash Verge Rev 官方 Wiki：Profile 更新机制与代理拉取说明',
      'MDN Web Docs：HTTP 状态码与 TLS 握手错误排查参考',
      'Mihomo 内核规范：配置文件语法与订阅元数据头定义',
    ],
  },
  {
    slug: 'clash-verge-rev-wont-start',
    categorySlug: 'troubleshooting',
    url: '/knowledge/troubleshooting/clash-verge-rev-wont-start/',
    code: 'KB-T03',
    categoryName: '故障排查',
    title: 'Clash Verge Rev无法启动怎么办？端口占用、内核缺失与配置文件损坏修复',
    seoTitle: 'Clash Verge Rev无法启动怎么办？端口占用、内核被杀与YAML损坏修复教程 | 机场SSR',
    metaDescription:
      'Clash Verge Rev 双击无反应、闪退、白屏、服务模式启动失败或内核崩溃怎么修？覆盖端口占用清理、WebView2 修复、内核恢复与配置文件回滚的完整实操步骤。',
    subtitle: '把“打不开”拆成四个独立组件：桌面外壳（Tauri/WebView2）、代理内核（Mihomo）、服务进程（Service）与本地配置目录。',
    primaryKeyword: 'Clash Verge Rev无法启动',
    secondaryKeywords: ['Clash Verge Rev闪退', 'Clash Verge白屏打不开', 'Mihomo内核启动失败', 'Clash端口占用解决'],
    searchIntent: '客户端启动故障修复教程',
    updatedAt: '2026-04-12',
    readTime: '12 分钟',
    author: '机场SSR 网络工程组',
    layoutKind: 'troubleshooting',
    entities: [
      { label: '软件架构', value: 'Tauri 桌面前端（WebView2）+ Mihomo (Clash.Meta) 核心进程 + 可选系统服务' },
      { label: '数据目录', value: 'Windows: %APPDATA%\\io.github.clash-verge-rev.clash-verge-rev' },
      { label: '高频诱因', value: '混合端口/控制端口冲突、杀毒软件隔离 mihomo.exe、YAML/verge.yaml 语法损坏、WebView2 异常' },
      { label: '修复原则', value: '先备份配置目录再定位崩溃组件，避免直接强删丢失订阅与自定义规则' },
    ],
    sections: [
      {
        id: 'architecture-diagnosis',
        title: '先分清是“界面打不开”还是“代理内核启动失败”',
        body: [
          'Clash Verge Rev 采用经典的前后端分离架构：你看到的图形界面是基于 Tauri 构建的轻量桌面窗口（Windows 端依赖系统内置的 Microsoft Edge WebView2 运行时），真正负责代理转发、规则分流和 TUN 虚拟网卡的是后台运行的 Mihomo 内核进程（verge-mihomo.exe），而开启 TUN 模式时还会额外涉及系统服务进程（clash-verge-service）。',
          '理解这三层架构后，“无法启动”立刻就能对号入座：如果双击图标完全没窗口、或者弹出纯白窗口后秒退，问题几乎都在 Tauri 外壳、WebView2 运行时或后台残留的僵尸进程；如果窗口能正常打开，但右下角一直提示“内核启动失败”“Core Error”或代理开关灰掉无法启用，问题则出在端口占用、内核文件被杀毒软件误删，或者某份配置文件的 YAML 语法损坏导致内核拒绝加载。',
        ],
        subsections: [
          {
            id: 'symptom-ui-vs-core',
            title: '四类启动异常的典型特征速判',
            body: [
              '第一类：双击图标无任何反应，但任务管理器后台能看到 clash-verge.exe 进程。这通常是上次关闭时窗口隐藏到系统托盘、多显示器坐标越界，或旧进程卡死占用了单实例锁。',
              '第二类：界面打开后一直白屏或提示 WebView2 初始化失败。常见于精简版 Windows 系统（LTSC 或第三方魔改镜像）卸载了 Edge WebView2 运行时，或显卡驱动与硬件加速渲染冲突。',
              '第三类：界面正常，但代理内核反复重启或报错 address already in use。说明默认的混合端口（7897）或外部控制端口（9097）已被其他软件、Hyper-V 保留端口段或残留的旧内核进程占用。',
              '第四类：刚导入某个新配置或修改了全局扩展配置后，客户端直接崩溃且再也起不来。这是典型的配置文件解析异常或配置文件权限损坏。',
            ],
          },
        ],
        callout: {
          type: 'note',
          title: '定位前先找到配置与日志目录',
          text: 'Windows 默认配置与日志路径位于 %APPDATA%\\io.github.clash-verge-rev.clash-verge-rev（macOS 位于 ~/Library/Application Support/io.github.clash-verge-rev.clash-verge-rev）。目录内的 logs 文件夹记录了每一次启动失败的精确堆栈信息，修复前建议先完整复制一份 profiles 文件夹作备份。',
        },
      },
      {
        id: 'step-by-step-repair',
        title: '按优先级执行的五步精准修复流程',
        body: [
          '无论遇到上述哪一类无法启动，都建议严格按以下五步顺序排查。前两步解决残留进程与端口冲突，后三步解决内核缺失、服务异常与配置文件损坏，全过程无需重装系统。',
        ],
        steps: [
          {
            num: '01',
            title: '彻底清理僵尸进程并排查 7897 / 9097 端口与保留端口段冲突',
            detail:
              '先用任务管理器或命令行结束所有残留的 clash-verge.exe 与 verge-mihomo.exe 进程。随后检查 7897（默认混合端口）与 9097（外部控制端口）是否被其他程序占用，同时在 Windows 上检查 netsh excludedportrange，确认 Hyper-V / WSL2 / Docker 没有把 7897 或 9097 划进系统动态保留端口段。',
          },
          {
            num: '02',
            title: '核查内核文件是否被安全软件误杀或隔离',
            detail:
              '打开 Clash Verge Rev 安装目录（通常在 C:\\Program Files\\Clash Verge 或用户本地安装目录），检查 verge-mihomo.exe（或 verge-mihomo-alpha.exe）是否存在且文件大小正常（通常在 15MB～30MB 左右）。若文件消失，去 Windows 安全中心 → 保护历史记录 或火绒/360 隔离区将其还原，并将整个安装目录加入信任排除项。',
          },
          {
            num: '03',
            title: '隔离损坏的配置文件（clash-verge.yaml / verge.yaml / profiles.yaml）',
            detail:
              '如果是修改配置后突然打不开，进入配置目录将当前激活的订阅文件或 verge.yaml、profiles.yaml 临时重命名（例如加上 .bak 后缀）再启动软件，让客户端自动重建默认配置。若重命名后立刻能正常启动，即可确认是原配置文件存在非法缩进、Tab 字符或无效字段。',
          },
          {
            num: '04',
            title: '修复 Windows WebView2 运行时与显卡白屏问题',
            detail:
              '若出现白屏、闪退或缺少 WebView2Loader.dll 提示，从微软官网下载并安装“Evergreen Standalone Installer（常青独立安装程序）”修复 WebView2 运行时。若安装了仍白屏，尝试在环境变量中设置 WEBKIT_DISABLE_DMABUF_RENDERER=1（Linux）或在 Windows 上更新核显/独显驱动并关闭冲突的屏幕录屏/叠层注入工具。',
          },
          {
            num: '05',
            title: '重建服务模式（Service Mode）权限与 TUN 驱动状态',
            detail:
              '若仅在开启 TUN 模式后启动失败或内核崩溃，先以管理员身份打开命令行卸载残留的旧版 clash-verge-service 服务，再以普通用户启动软件并在设置中重新安装服务模式。避免用“始终以管理员身份运行”暴力启动主界面，否则容易引发托盘权限与拖放导入异常。',
          },
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows PowerShell 清理进程、查端口占用与校验内核文件',
          code: `# 1. 强制结束可能卡死的残留主程序与内核进程
Stop-Process -Name "clash-verge","verge-mihomo","verge-mihomo-alpha" -Force -ErrorAction SilentlyContinue

# 2. 检查默认代理端口 7897 与控制端口 9097 是否被占用
Get-NetTCPConnection -LocalPort 7897, 9097, 7890 -ErrorAction SilentlyContinue | Format-Table LocalAddress, LocalPort, State, OwningProcess

# 3. 检查 Windows Hyper-V / WSL2 是否把代理端口划入了系统保留端口段
netsh interface ipv4 show excludedportrange protocol=tcp

# 4. 打开配置与日志目录，快速查看最新 40 行启动报错日志
$cfgDir = "$env:APPDATA\\io.github.clash-verge-rev.clash-verge-rev"
Get-ChildItem "$cfgDir\\logs" | Sort-Object LastWriteTime -Descending | Select-Object -First 1 | Get-Content -Tail 40`,
        },
      },
      {
        id: 'yaml-and-hyperv-deep-dive',
        title: '两个最容易被忽略的深水坑：Hyper-V 端口保留与 YAML 隐形语法错误',
        body: [
          '在技术社群里，有一类启动失败特别让人抓狂：端口明明没有被任何进程占用（netstat 里查不到 7897），内核文件也完好无损，但启动时就是报错 bind: An attempt was made to access a socket in a way forbidden by its access permissions。这几乎 100% 是 Windows 的 WinNAT / Hyper-V 动态端口保留机制惹的祸。',
        ],
        subsections: [
          {
            id: 'hyperv-port-reservation-fix',
            title: '如何绕过 Windows Hyper-V / WSL2 动态端口保留',
            body: [
              '当你启用了 WSL2、Docker Desktop 或 Hyper-V 虚拟机后，Windows 每次重启都会随机划走几段连续的 TCP 端口作为系统保留段，7890～7990 与 9000～9100 恰好是高频中招区间。解决方法有两种：最省事的是直接编辑 verge.yaml，将 verge_mixed_port 改为高位非保留端口（例如 17897 或 27897）；或者以管理员身份重启 winnat 服务并收窄系统动态端口起始范围，防止重启后再次撞车。',
            ],
          },
          {
            id: 'yaml-syntax-validation',
            title: '用内核命令行直接校验 YAML 配置文件语法',
            body: [
              '不要靠肉眼在几千行的订阅文件里找报错，Mihomo 内核自带配置语法检测参数 -t。你可以在命令行直接把配置目录和待测 YAML 传给内核执行测试，内核会精确指出第几行、第几列出现了 Tab 缩进、重复键名或不被支持的加密算法。',
            ],
          },
        ],
        codeBlock: {
          lang: 'powershell',
          title: '直接调用 Mihomo 内核进行配置文件语法体检（-t 参数）',
          code: `# 将路径替换为你的实际安装目录与配置目录
$core = "C:\\Program Files\\Clash Verge\\verge-mihomo.exe"
$cfgDir = "$env:APPDATA\\io.github.clash-verge-rev.clash-verge-rev"

# 检测当前运行时合成配置 clash-verge.yaml 是否合法
& $core -d $cfgDir -t -f "$cfgDir\\clash-verge.yaml"`,
        },
      },
      {
        id: 'macos-linux-startup-notes',
        title: 'macOS 与 Linux 无法启动的专项排查要点',
        body: [
          '在 macOS 上，Clash Verge Rev 无法启动最常见的报错是“已损坏，无法打开，你应该将它移到废纸篓”。这并非安装包真的损坏，而是因为开源应用未向苹果支付高额公证费或本地下载触发了 Gatekeeper 隔离属性（com.apple.quarantine）。在终端执行 sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app" 即可安全放行。此外，Apple Silicon（M1/M2/M3/M4）机型切勿误装 Intel（x64）版本，应选择 aarch64 安装包以避免 Rosetta 转译引发的服务进程异常。',
          '如果在 macOS 升级系统大版本后遇到 TUN 服务模式启动失败，通常是因为 /Library/PrivilegedHelperTools 或 LaunchDaemons 里的旧版辅助守护进程权限与新版本客户端不匹配。此时可以先在软件内卸载服务模式，或在终端执行 launchctl 卸载残留的 io.github.clash-verge-rev 服务项后，再重新点击“安装服务模式”触发系统授权弹窗。',
          '在 Linux 桌面环境（尤其是 Wayland + NVIDIA 显卡组合）下，Tauri 应用可能因 DMA-BUF 渲染异常导致启动即白屏或核心转储。可以在终端先通过环境变量 WEBKIT_DISABLE_DMABUF_RENDERER=1 clash-verge 启动验证，确认有效后将该环境变量写入桌面快捷方式（.desktop 文件）即可永久解决。如果使用的是 AppImage 打包版本，还需确认系统已安装 libfuse2 运行库，避免双击后因 FUSE 挂载失败而静默退出。',
        ],
        subsections: [
          {
            id: 'clean-reset-without-losing-subs',
            title: '彻底重置客户端环境但不丢失订阅与规则的安全流程',
            body: [
              '当你在尝试了结束进程、更换端口、恢复内核与语法体检后，Clash Verge Rev 依然无法启动，或者界面出现严重的设置项错乱、开关点不动等状态损坏，可以执行一次“无损热重置”。具体操作是：先完整退出主程序并停止后台服务，进入配置目录将 profiles 文件夹（存放所有远程订阅与本地配置文件）和 profiles.yaml 复制到桌面备份；随后删除配置目录下其余的缓存与状态文件（如 verge.yaml、clash-verge.yaml、logs 以及 WebView2 缓存目录），重新打开软件让其生成一套全新的干净配置。',
              '软件恢复正常启动后，先不要一次性把旧文件全部覆盖回去，而是先在设置里把端口改回无冲突的高位端口并测试单条默认订阅是否连通，确认内核健康后再将备份的自定义规则或常用订阅逐条迁回。相比直接用第三方卸载工具暴力清理注册表，这种分层重置既能彻底清除损坏的运行时状态，又能百分之百保住你的核心配置资产。',
            ],
          },
          {
            id: 'autostart-and-uac-conflict',
            title: '开机自启失败与管理员权限冲突排查',
            body: [
              '不少 Windows 用户反映“手动双击能打开，但开机自启永远启动失败”或“开启开机自启后每次进桌面都弹出 UAC 权限拦截”。这是因为你在软件快捷方式的属性里勾选了“以管理员身份运行此程序”，而 Windows 标准注册表启动项不允许高权限程序在无交互状态下静默拉起。正确做法是取消主程序的管理员兼容模式勾选，仅在需要开启 TUN 模式时通过 Clash Verge Rev 内置的“服务模式（Service Mode）”安装系统后台服务，这样普通权限启动界面即可无缝接管全局虚拟网卡流量，开机自启也能稳定生效。',
            ],
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'Clash Verge Rev 无法启动常见现象、根因与修复动作对照表',
      headers: ['启动异常现象', '核心根因', '关键排查点', '推荐修复方式'],
      rows: [
        [
          '双击无反应，后台有残留进程',
          '上次异常退出残留单实例锁，或窗口最小化到托盘/副屏',
          '任务管理器查看 clash-verge.exe 与系统托盘折叠区',
          '结束残留进程后重新启动；检查多屏显示设置',
        ],
        [
          '界面打开但提示 Core Error / 端口绑定失败',
          '7897/9097 端口被占用，或落入 Hyper-V/WSL2 保留端口段',
          '运行 Get-NetTCPConnection 与 netsh excludedportrange',
          '释放占用程序，或修改 verge.yaml 将端口换为 17897 等高位端口',
        ],
        [
          '提示找不到内核文件或权限被拒绝',
          'Windows Defender / 第三方杀毒软件误杀隔离 verge-mihomo.exe',
          '检查安装目录内核文件体积及安全软件隔离记录',
          '从隔离区恢复内核文件并将安装目录加入安全软件白名单',
        ],
        [
          '导入新配置或写完覆写脚本后闪退打不开',
          'YAML 语法错误、Tab 缩进或扩展脚本异常导致内核校验失败',
          '使用 verge-mihomo.exe -t 测试 clash-verge.yaml 与查看 logs',
          '备份后重命名损坏配置或禁用全局扩展脚本，重启恢复默认配置',
        ],
        [
          'Windows 白屏 / macOS 提示“应用已损坏”',
          'Windows 缺 WebView2 运行时；macOS 触发 Gatekeeper 隔离属性',
          '检查系统已安装程序列表 / macOS 芯片架构与隔离标记',
          '重装微软 WebView2 常青版 / macOS 执行 xattr 移除 quarantine 标记',
        ],
      ],
    },
    prosCons: {
      pros: [
        '优先读取 logs 目录下的最新日志并使用 mihomo -t 做语法体检，能直接定位到具体报错行号',
        '修改 verge_mixed_port 避开 7890/7897 常见撞车区间，可一劳永逸摆脱 WSL2 与 Docker 端口保留冲突',
        '排障前先备份 profiles 文件夹，即使需要重置整个配置目录也不会丢失已购买的订阅与自建规则',
      ],
      cons: [
        '盲目使用第三方清理工具或强删安装目录却不清理残留服务，容易导致服务模式损坏且重装后依旧报错',
        '长期以“管理员权限兼容模式”运行主程序，容易造成开机自启失效、系统托盘异常和文件拖放被拦截',
        '从非官方第三方下载站获取魔改安装包，不仅容易触发安全软件拦截，还存在植入恶意代理规则的风险',
      ],
    },
    scenarios: [
      {
        title: '场景一：装完 Docker Desktop 或 WSL2 重启电脑后，Clash Verge Rev 突然启动失败',
        desc: '极高概率是 Hyper-V 动态端口保留吃掉了 7897 或 9097 端口。执行 netsh interface ipv4 show excludedportrange protocol=tcp 验证后，在 verge.yaml 中把端口改到 17897/19097 即可立刻恢复。',
      },
      {
        title: '场景二：更新到新版 Clash Verge Rev 后，原本正常的配置全部提示内核报错',
        desc: '新版 Mihomo 内核会逐步废弃部分陈旧的 Clash 原版兼容字段（例如不规范的 cipher 写法或旧版实验性字段）。在终端用 verge-mihomo.exe -t 运行校验，按提示删除或修正废弃字段即可。',
      },
      {
        title: '场景三：Windows 精简版系统安装后打开一片纯白，菜单栏什么都点不了',
        desc: '系统缺失 Microsoft Edge WebView2 运行时或运行时文件损坏。前往微软官方页面下载 Evergreen Standalone Installer 安装后重启客户端，白屏问题即可消失。',
      },
    ],
    relatedFaqIds: ['faq-56', 'faq-61', 'faq-51'],
    relatedArticleUrls: [
      { label: 'Clash Verge Rev 安装、导入与基础配置指南', href: '/knowledge/clients/clash-verge-rev-install/' },
      { label: '机场节点连接失败完整排查流程', href: '/knowledge/troubleshooting/node-connection-failed/' },
      { label: '订阅更新失败修复方法', href: '/knowledge/troubleshooting/subscription-update-failed/' },
      { label: '节点超时如何排查：URL-Test 与协议定位', href: '/knowledge/troubleshooting/node-timeout-troubleshooting/' },
    ],
    sources: [
      'Clash Verge Rev GitHub 官方仓库：FAQ 与故障排查文档',
      'Microsoft Learn：WebView2 Runtime 分发与 Windows WinNAT 动态端口保留说明',
      'Mihomo 官方文档：命令行 -t 配置测试与服务模式说明',
    ],
  },
  {
    slug: 'node-timeout-troubleshooting',
    categorySlug: 'troubleshooting',
    url: '/knowledge/troubleshooting/node-timeout-troubleshooting/',
    code: 'KB-T04',
    categoryName: '故障排查',
    title: '节点超时如何排查？URL-Test 原理、系统时钟偏差与协议不匹配定位',
    seoTitle: '节点超时如何排查？URL-Test 测速原理、时钟偏差与协议不匹配诊断 | 机场SSR',
    metaDescription:
      '机场节点测速全部显示 Timeout 超时，但有些节点其实能用？深入解析 URL-Test 真实延迟原理，拆解测速目标阻断、时钟漂移、协议版本不兼容与 UDP 封禁排查方案。',
    subtitle: '“Timeout”并不等于节点已死：先读懂 URL-Test 测速链路，再精准区分假超时、时钟拒绝、协议失配与链路丢包。',
    primaryKeyword: '节点超时如何排查',
    secondaryKeywords: ['机场节点全部timeout', 'Clash测速超时怎么办', 'URL-Test超时排查', '节点超时能用吗'],
    searchIntent: '技术原理拆解与精准故障定位',
    updatedAt: '2026-04-12',
    readTime: '11 分钟',
    author: '机场SSR 网络工程组',
    popular: true,
    layoutKind: 'troubleshooting',
    entities: [
      { label: '测速原理', value: 'URL-Test（通过代理访问 204 测试地址，计算完整握手 + 首字节响应耗时）' },
      { label: '关键区分', value: '假超时（测速 URL 失效/超时阈值过短）vs 真超时（时钟偏差/协议不匹配/入口不通）' },
      { label: '时间容差', value: 'VMess/TLS 对本地系统时钟敏感，偏差超 60～90 秒即触发服务端静默丢弃' },
      { label: '特殊协议', value: 'Hysteria2 / TUIC 基于 UDP QUIC，在屏蔽 UDP 的网络下会全线显示 Timeout' },
    ],
    sections: [
      {
        id: 'url-test-principle',
        title: '先破除误区：客户端里的“测速超时（Timeout）”到底测的是什么？',
        body: [
          '很多用户看到节点列表里一片红色的 Timeout 就认定“机场跑路了”或“节点全挂了”，其实这是一个非常典型的认知误区。与传统服务器监控使用的 ICMP Ping（只测本地到入口的往返时间）不同，Clash Verge Rev、Mihomo、Shadowrocket 与 sing-box 默认使用的都是 URL-Test（HTTP/HTTPS 延迟测试）。',
          'URL-Test 的真实执行链路包含完整五段耗时：第一，本地客户端与机场中转入口建立 TCP/UDP 连接；第二，完成代理协议加密握手（如 TLS / REALITY / QUIC）；第三，中转入口把流量转发至海外落地节点；第四，落地节点向预设的测试 URL（常见为 http://www.gstatic.com/generate_204 或 https://cp.cloudflare.com/generate_204）发起请求；第五，收到 HTTP 204 响应并原路返回给你的客户端。只要这五个环节的总耗时超过了客户端设定的超时上限（通常为 3000ms 或 5000ms），或者第四步的测试目标地址在当前落地机上不可达，界面就会统一显示 Timeout。',
        ],
        subsections: [
          {
            id: 'false-timeout-phenomenon',
            title: '为什么经常出现“测速全超时，但点选节点后网页却能秒开”的假超时？',
            body: [
              '假超时通常由三个原因触发：第一，订阅配置或客户端默认填写的测试 URL 被目标落地机屏蔽（例如某些特定地区落地机访问 gstatic 异常缓慢，或测试地址写成了已失效的旧链接）；第二，同时对上百个节点一键并发测速，瞬间发起大量握手连接触发了本地路由器连接数上限或机场中转入口的防 CC 限流，导致后半批节点全部排队超时；第三，客户端设定的默认测试超时时间过短（例如被改成了 1000ms），而跨洲冷门节点（如南美、欧洲）首次 TLS 握手本就需要 1200ms 以上。',
            ],
          },
        ],
        callout: {
          type: 'tip',
          title: '3 秒分辨真超时与假超时',
          text: '看到全线 Timeout 时，不要急着换订阅。先将客户端的测速地址切换为 https://cp.cloudflare.com/generate_204，超时阈值调至 5000ms，然后只对单个香港或新加坡节点单独点击测速；或者直接选中该节点并在浏览器访问一个海外网页实测。',
        },
      },
      {
        id: 'four-root-causes',
        title: '排除假超时后，真超时的四大核心根因与定位路径',
        body: [
          '如果单独测试单个节点依然超时，且开启代理后浏览器也完全无法打开海外网页，那就属于“真超时”。按照发生频率从高到低，真超时主要集中在系统时钟偏差、协议/内核版本不匹配、UDP/QUIC 阻断以及中转入口丢包四个层面。',
        ],
        steps: [
          {
            num: '01',
            title: '排查系统时钟偏差（VMess 与 TLS 校验静默超时）',
            detail:
              '很多用户以为时间不准只会报证书错误，实际上在 VMess（即便启用 AEAD）以及部分定制鉴权服务端中，当客户端系统时间与服务端 UTC 时间偏差超过 60～90 秒时，服务端会直接静默丢弃数据包而不返回任何拒绝响应，客户端表现出来的就是持续等待直到 i/o timeout。务必用命令行核对本机与标准 NTP 服务器的秒级误差。',
          },
          {
            num: '02',
            title: '核对协议类型与客户端内核支持度',
            detail:
              '检查超时节点的协议标签：如果是 VLESS + REALITY、Hysteria2、TUIC v5、Shadowsocks-2022 或 AnyTLS 等较新协议，而你还在使用早已停更的 Clash for Windows 原版内核、旧版 v2rayN 核心或过期半年的 Mihomo，客户端在握手阶段就会因参数无法识别而直接超时或无响应。',
          },
          {
            num: '03',
            title: '排查 UDP 协议封禁与运营商 QoS（针对 Hysteria2 / TUIC 节点）',
            detail:
              '如果你的订阅里 TCP 类节点（Trojan / VLESS TCP / Shadowsocks）测速正常，唯独 Hysteria2 或 TUIC 节点全部显示 Timeout，几乎可以确定是当前网络环境封禁了 UDP 出站（常见于校园网、企业内网防火墙）或宽带运营商对大流量 UDP 施加了严厉 QoS 丢包。',
          },
          {
            num: '04',
            title: '分层探测中转入口连通性与落地端出口状态',
            detail:
              '用命令行对节点服务器地址执行 TCP 握手测试。如果连中转入口的 TCP 端口都无法在 3 秒内建连，属于前半段（本地到中转）故障；如果中转入口 TCP 握手仅需 20ms 就成功，但通过代理请求 204 依然超时，则 100% 属于后半段故障（中转到海外落地机断链、落地机宕机或用户套餐流量被限速暂停）。',
          },
        ],
        codeBlock: {
          lang: 'powershell',
          title: '精准区分“前半段入口超时”与“后半段落地超时”的诊断脚本',
          code: `# 1. 核对本地时钟与微软时间服务器的实时偏移量（单位：秒）
w32tm /stripchart /computer:time.windows.com /dataonly /samples:3

# 2. 前半段测试：测量本机到节点中转入口的纯 TCP 握手耗时
$sw = [System.Diagnostics.Stopwatch]::StartNew()
$res = Test-NetConnection -ComputerName "hk-entry.example-node.com" -Port 443
$sw.Stop()
"TCP连接结果: $($res.TcpTestSucceeded) | 耗时: $($sw.ElapsedMilliseconds) ms"

# 3. 后半段测试：经由本地代理端口访问 Cloudflare 204 测试地址，观察各阶段耗时
curl.exe -x http://127.0.0.1:7897 -w "连接代理=%{time_connect}s | 收到首字节=%{time_starttransfer}s | 总耗时=%{time_total}s | HTTP=%{http_code}\n" -o NUL -s --max-time 8 https://cp.cloudflare.com/generate_204`,
        },
      },
      {
        id: 'protocol-and-config-tuning',
        title: '配置文件层面的超时优化：测速地址、并发控制与协议参数核对',
        body: [
          '除了外部网络故障，不合理的客户端测速参数本身也会制造大量“人为超时”。尤其是在使用拥有 80～150 个节点的大型机场订阅时，如果在弱网 Wi-Fi 或入门级家用路由器下频繁触发一键全量测速，很容易把路由器的 NAT 连接跟踪表打满，导致所有后续请求排长队超时。',
        ],
        subsections: [
          {
            id: 'custom-url-test-yaml',
            title: '如何合理配置 url-test 策略组参数避免误判',
            body: [
              '在 Mihomo / Clash 的 YAML 配置中，自动测速策略组（type: url-test）建议将 interval（自动测速周期）设为 600 秒以上，避免过于频繁地向全部节点发起探测；同时启用 lazy: true（惰性测速），这样只有当你真正使用到该策略组时内核才会在后台测速，既省电省流量，又不会因为后台高并发测速触发机场风控导致整批节点临时超时。',
            ],
          },
          {
            id: 'reality-and-tls-mismatch',
            title: 'REALITY / TLS 协议参数不匹配的典型特征',
            body: [
              '对于手动导入或经由第三方订阅转换生成的节点，如果出现 TCP 连通正常但节点永远超时，重点核对三项参数：一是 VLESS REALITY 节点的 reality-opts 中的 public-key 与 short-id 是否在转换过程中丢失或被截断；二是 client-fingerprint（uTLS 指纹，如 chrome / firefox）是否缺失；三是 Trojan / VMess TLS 节点的 servername（SNI）与服务端证书域名是否一致。订阅转换工具版本过旧时，极易丢弃 REALITY 专属字段，导致节点变成“残缺配置”而永远握手超时。',
            ],
          },
        ],
        codeBlock: {
          lang: 'yaml',
          title: '推荐的 Mihomo url-test 策略组防误判配置片段',
          code: `proxy-groups:
  - name: "自动选择"
    type: url-test
    url: "https://cp.cloudflare.com/generate_204"
    interval: 600
    timeout: 5000
    tolerance: 80
    lazy: true
    proxies:
      - "香港 IEPL 01"
      - "香港 IEPL 02"
      - "新加坡 BGP 01"`,
        },
      },
      {
        id: 'ipv6-and-mtu-edge-cases',
        title: '进阶隐蔽诱因：IPv6 优先回落超时与 MTU 分片丢包',
        body: [
          '如果你发现某个节点在手机 5G 网络下测速仅 45ms，但在家里宽带下却稳定显示 Timeout，且排查了时钟、内核与防火墙依然无解，可以重点排查两个进阶网络参数：第一是 IPv6 残缺回落。部分国内家庭宽带虽然给光猫下发了 IPv6 地址，但国际出口对 IPv6 路由极差甚至直接丢包；当机场入口域名同时解析出 A（IPv4）与 AAAA（IPv6）记录时，如果客户端默认优先尝试 IPv6 连接，就会在等待 IPv6 超时后才回落到 IPv4，直接击穿 URL-Test 的 5 秒超时阈值。此时只需在客户端设置中关闭 ipv6: true 或在配置中开启 prefer-ipv4 即可立竿见影。',
          '第二是 MTU 过大导致的分片丢包。常见于 PPPoE 拨号套软路由、校园网二次 NAT 或叠加了 WireGuard/VPN 隧道的场景。大尺寸的 TLS ClientHello 数据包或 QUIC 初始包在经过较小 MTU 链路时若不允许分片（DF 位），会被中间路由静默丢弃，表现为小包 Ping 通畅但 TLS/QUIC 节点持续超时。在客户端或路由器上适当调低 TUN 网卡的 MTU（例如从 9000/1500 降至 1280～1400）往往能瞬间打通阻塞。',
        ],
        subsections: [
          {
            id: 'dns-timeout-and-dialer-proxy',
            title: '本地 DNS 解析超时与链式代理（dialer-proxy）引发的叠加超时',
            body: [
              '还有一种非常隐蔽的超时诱因出在本地 DNS 配置阶段：当你把配置文件中的 proxy-server-nameserver 设为海外不可直连的 DNS（例如直接填写明文 8.8.8.8:53），客户端在测速前试图解析机场入口域名本身就会因为 DNS 查询被丢弃而耗尽全部 5000ms 超时额度，结果表现为所有使用域名作为入口的节点全部显示 Timeout，而纯 IP 入口节点却完好无损。排查时只需在日志里观察是否伴随 DNS resolve failed 或 lookup timeout 即可瞬间确认。',
              '此外，对于使用“前置中转 + 住宅 IP 落地”链式代理（Mihomo 中的 dialer-proxy 或 sing-box 中的 detour）的进阶用户，节点超时要分两段检查：因为整条链路的握手耗时等于“前置节点握手 + 落地节点二次握手 + 目标 204 响应”三者之和。只要前置节点抖动或落地住宅 IP 触发风控限流，整条链式节点就会频繁显示超时。排障时应先单独测试前置节点延迟，确认前置稳定后再检查落地机端口与认证状态。',
            ],
          },
          {
            id: 'client-url-test-differences',
            title: '不同客户端（Clash Verge Rev / Shadowrocket / sing-box）测速口径差异',
            body: [
              '用户经常疑惑“为什么同一个机场订阅，在 iPhone 的 Shadowrocket 里测速全是 60ms，放到电脑的 Clash Verge Rev 里却大面积 Timeout 或延迟翻倍？”这往往源于默认测速算法不同：Shadowrocket 默认的“连通性测试”方式中，若选成了 TCPing（CONNECT），它只测量本机到机场国内中转入口的 TCP 握手时间，根本不会把流量发到海外落地机；而 Clash Verge Rev 与 sing-box 默认执行的是端到端 URL-Test，必须等海外落地机成功返回 204 状态码才算通过。因此对比跨设备延迟时，务必先在 Shadowrocket 的“设置 → 延迟测试方法”中统一改为“CONNECT（URL）”或统一对比真实网页首字节耗时。',
            ],
          },
        ],
      },
    ],
    comparisonTable: {
      caption: '节点超时（Timeout）五类成因特征与精准定位对照表',
      headers: ['超时表现特征', '核心根因', '决定性验证指标', '精准修复方案'],
      rows: [
        [
          '测速全显示 Timeout，但直接选节点能正常上网',
          '假超时：测速 URL 受阻、超时阈值过短或高并发测速被限流',
          '更换测试 URL 为 Cloudflare 204 并单节点重测',
          '更换稳定 204 测速地址，将超时调至 5000ms，开启 lazy 惰性测速',
        ],
        [
          '全订阅 VMess/TLS 节点同时超时，日志无拒绝码',
          '本地系统时钟与 UTC 标准时间偏差超过 60～90 秒',
          '运行 w32tm /stripchart 查看秒级时间偏移',
          '开启自动时间同步并强制 NTP 校准；修复双系统 RTC 时差',
        ],
        [
          '仅 Hysteria2 / TUIC 节点超时，TCP 类节点正常',
          '本地网络（校园网/公司网）屏蔽 UDP 或运营商 UDP QoS',
          '切换手机 5G 热点复测同款 Hysteria2 节点',
          '在受限网络下优先选用 TCP 443 端口的 VLESS REALITY / Trojan 节点',
        ],
        [
          '仅新协议节点超时，旧版 Shadowsocks 节点正常',
          '客户端内核版本过旧，或第三方订阅转换丢弃了 REALITY 字段',
          '检查节点 YAML 是否缺 public-key / sni 及当前 Mihomo 版本',
          '升级客户端与 Mihomo 内核；改用机场原生的 Clash/Mihomo 订阅链接',
        ],
        [
          '中转入口 TCP 20ms 连通，但代理访问 204 超时',
          '中转到海外落地机断链、落地宕机或账户流量耗尽被停机',
          '对比入口 TCP 耗时与代理 curl 204 耗时，核对面板流量',
          '切换其他地区/线路节点组，核对套餐余额并等待服务商修复落地机',
        ],
      ],
    },
    prosCons: {
      pros: [
        '理解 URL-Test 五段链路后，能第一时间识别“假超时”，避免因测速地址失效而误判整个机场不可用',
        '通过对比“中转入口 TCP 耗时”与“代理 204 耗时”，可精确切分本地接入故障与海外落地故障',
        '合理设置 url-test 的 interval 与 lazy 参数，能显著降低并发测速带来的误超时与路由压力',
      ],
      cons: [
        '把 ICMP Ping 当成代理真实延迟，或只看一次全量并发测速的 Timeout 结果就频繁切换配置',
        '使用老旧第三方订阅转换工具处理 VLESS REALITY 或 Hysteria2 订阅，导致关键握手字段被静默丢弃',
        '忽略 IPv6 残缺线路与双系统时钟漂移问题，在错误的方向上反复重装客户端',
      ],
    },
    scenarios: [
      {
        title: '场景一：上百个节点一键全部测速，后半截全部红字 Timeout，单独点又正常',
        desc: '典型的高并发测速拥堵或机场中转入口并发限流。不要频繁点击全局全量测速，建议只对常用的“香港/日本/新加坡”策略组分别测速，或在配置中启用 lazy: true 减少无效探测。',
      },
      {
        title: '场景二：家里电信宽带开 IPv6 后，原本 50ms 的节点频繁超时',
        desc: '中转入口域名启用了双栈解析，客户端优先尝试了拥堵或不通的 IPv6 通道。在 Clash Verge Rev 设置中关闭 IPv6 支持，或在配置中指定 dns.ipv6: false 即可立刻恢复 50ms 稳定响应。',
      },
      {
        title: '场景三：经过某在线订阅转换后的链接导入客户端，所有 REALITY 节点全部超时',
        desc: '旧版 subconverter 后端不识别 VLESS REALITY 的 reality-opts 字段，转换后直接把公钥和 short-id 丢掉了。改用机场官网直接提供的 Mihomo/Clash Meta 专属订阅链接即可彻底修复。',
      },
    ],
    relatedFaqIds: ['faq-76', 'faq-57', 'faq-65'],
    relatedArticleUrls: [
      { label: '机场节点连接失败完整排查流程', href: '/knowledge/troubleshooting/node-connection-failed/' },
      { label: '机场延迟突然升高怎么办：路由与入口排查', href: '/knowledge/troubleshooting/sudden-high-latency/' },
      { label: 'TLS 握手超时深度诊断', href: '/diagnostics/tls-handshake-timeout/' },
      { label: 'DNS 泄漏与延迟异常诊断专题', href: '/diagnostics/dns-leak-and-latency/' },
    ],
    sources: [
      'Mihomo 官方文档：Proxy Groups url-test 参数与 lazy 机制说明',
      'Xray-core / sing-box 技术文档：VLESS REALITY 与 VMess 时间戳校验规范',
      'Cloudflare 网络工程参考：generate_204 连通性探测与 MTU 分片机制',
    ],
  },
  {
    slug: 'sudden-high-latency',
    categorySlug: 'troubleshooting',
    url: '/knowledge/troubleshooting/sudden-high-latency/',
    code: 'KB-T05',
    categoryName: '故障排查',
    title: '机场延迟突然升高怎么办？路由绕路、入口切换与本地 Wi-Fi 干扰排查',
    seoTitle: '机场延迟突然升高怎么办？路由绕路、晚高峰入口切换与本地Wi-Fi排查 | 机场SSR',
    metaDescription:
      '原本 40ms 的机场节点突然飙升到 300ms 甚至 800ms 怎么排查？从本地 Wi-Fi 信道与缓冲膨胀、运营商跨境绕路、机场中转入口切换三层定位，附路由追踪实操命令。',
    subtitle: '延迟从 40ms 暴涨到 350ms 绝非偶然：用分段测速与路由追踪，看清额外多出来的 300ms 究竟消耗在家里、运营商还是海外绕路。',
    primaryKeyword: '机场延迟突然升高',
    secondaryKeywords: ['节点延迟突然变高', '机场晚高峰延迟飙升', '代理延迟高排查', '路由绕路检测方法'],
    searchIntent: '性能劣化根因定位与优化方案',
    updatedAt: '2026-04-12',
    readTime: '12 分钟',
    author: '机场SSR 网络工程组',
    layoutKind: 'troubleshooting',
    entities: [
      { label: '延迟拆解', value: '本地局域网耗时 + 国内接入至中转入口耗时 + 跨境传输耗时 + 落地至目标站耗时' },
      { label: '核心工具', value: 'tracert / pathping / mtr / NextTrace / URL-Test 分段对照' },
      { label: '高频诱因', value: '晚高峰公网拥塞、机场遭遇攻击切换清洗入口、运营商路由绕美、本地 Wi-Fi 缓冲膨胀' },
      { label: '优化手段', value: '有线/5GHz 隔离、刷新订阅切回主力入口、启用分流与故障转移、避开高倍率拥堵节点' },
    ],
    sections: [
      {
        id: 'latency-anatomy',
        title: '拆解延迟构成：多出来的 200ms 到底藏在哪一段？',
        body: [
          '当一条平时稳定在 45ms 的香港或日本节点，突然在某天下午或晚间飙升到 280ms 甚至 600ms 以上，且网页打开明显粘滞、SSH 敲命令出现回显卡顿、语音通话断断续续时，最忌讳把所有锅都笼统地推给“机场变差了”。一条代理链路的端到端延迟由四段串联组成：本地设备到路由器（Wi-Fi/有线）、家庭宽带到机场国内中转入口、中转入口跨境到海外落地机、以及海外落地机到目标网站。',
          '物理光速决定了地理距离的延迟下限：国内华南到香港直连理论延迟约 10～35ms，华东到日本约 35～65ms，国内到美国西海岸约 130～180ms。如果你连香港节点突然出现 280ms 以上的延迟，只有三种可能：第一，你的本地 Wi-Fi 或路由器发生了严重信道干扰、丢包重传或下载占满带宽引发的缓冲膨胀（Bufferbloat）；第二，你的本地宽带到机场中转入口之间出现了跨网绕路（例如电信宽带被解析到了移动单线入口）；第三，机场中转入口遭 DDoS 攻击被迫切到了高防清洗节点，或直连线路在晚高峰（20:00–23:30）触发了运营商国际出口拥塞与绕美路由。',
        ],
        subsections: [
          {
            id: 'ping-vs-urltest-latency',
            title: '先区分“单跳延迟升高”与“TCP 握手翻倍”',
            body: [
              '在客户端里看到的 URL-Test 延迟通常包含 1～2 次完整的 RTT（往返时延）加上 TLS 握手耗时。如果原本 40ms 的节点现在变成 90ms，但网页加载和 4K 视频依然丝滑，这往往只是正常晚高峰小幅波动或测速目标节点变动，无需过度焦虑；但若延迟跃升至 250ms 以上且伴随频繁丢包重传，就需要立即通过分段诊断锁定瓶颈段。',
            ],
          },
        ],
        callout: {
          type: 'note',
          title: '先看是不是全网延迟都在涨',
          text: '打开终端同时 Ping 你的家用路由器网关（如 192.168.1.1）和国内稳定公共地址（如 223.5.5.5）。如果连路由器网关都已经跳动到 50ms 以上甚至丢包，问题 100% 在你家本地 Wi-Fi 或网线，与机场毫无关系。',
        },
      },
      {
        id: 'four-stage-troubleshooting',
        title: '四步分段定位法：从本地 Wi-Fi 到跨境路由逐跳查清真凶',
        body: [
          '按照以下四个步骤依次采集数据，每一步只需 15 秒，就能把“延迟突然升高”的责任精确划分到本地局域网、国内运营商接入、机场中转切换或海外跨境链路。',
        ],
        steps: [
          {
            num: '01',
            title: '排查本地 Wi-Fi 干扰、后台占网与缓冲膨胀（Bufferbloat）',
            detail:
              '连续 Ping 路由器网关 20 次并观察最大值与抖动。如果局域网延迟就经常飙到 30ms～200ms，检查是否误连了拥挤的 2.4GHz Wi-Fi（蓝牙设备、微波炉与邻居路由器都会造成同频干扰），或者局域网内有设备正在满速跑 PT/BT 下载、云盘上传、Steam 更新，把家庭宽带窄小的上行带宽彻底打满，导致所有代理 ACK 确认包被迫在光猫队列里排队。',
          },
          {
            num: '02',
            title: '测量本地宽带到机场中转入口的国内段延迟与路由跳数',
            detail:
              '提取高延迟节点的入口域名或 IP，在终端执行路由追踪（Windows 用 tracert 或 pathping，macOS/Linux 用 mtr）。正常情况下，国内宽带到达优质 BGP 中转入口的延迟应在 10～45ms 之间。如果国内段就已经高达 120ms 以上，或在运营商骨干网节点出现明显丢包，说明入口解析失配或中转机房正在遭受攻击。',
          },
          {
            num: '03',
            title: '检查是否因未更新订阅而滞留在“应急高防入口”',
            detail:
              '当机场的某个主力中转入口遭到 DDoS 流量攻击时，服务商通常会临时把该域名切换至海外高防清洗中心（例如套上 Cloudflare 或境外清洗节点），此时延迟会瞬间从 40ms 暴涨至 250～350ms。风波平息后，机场往往会启用新入口并推送订阅更新；如果你很久没更新订阅，就会一直被困在老的清洗入口上。手动刷新一次订阅并重测，往往能瞬间回落。',
          },
          {
            num: '04',
            title: '排查晚高峰运营商国际出口拥塞与跨境路由绕路',
            detail:
              '如果本地到中转入口仅 15ms，且订阅已是最新，但香港/日本节点在晚上 8 点到 11 点延迟翻倍甚至飙到 300ms，而在凌晨 2 点又自动恢复 40ms，这是典型的“非专线公网中转或普通直连线路晚高峰拥塞”特征（如普通 163 骨干网或廉价 NTT/Cogent 绕美线路）。此时只能切换到 IEPL/IPLC 专线节点、CN2 GIA 线路，或错峰切换负载较低的冷门地区节点。',
          },
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows PowerShell 分段延迟与路由追踪实操命令',
          code: `# 1. 排查本地局域网 Wi-Fi 抖动（将 192.168.1.1 替换为你的实际路由器网关）
ping -n 15 192.168.1.1

# 2. 排查国内基础宽带到阿里 DNS 的基准延迟与丢包
ping -n 15 223.5.5.5

# 3. 追踪到机场节点中转入口的每一跳延迟（-d 不反解域名可大幅加快输出）
tracert -d -h 20 entry.example-node.com

# 4. 进阶：同时统计丢包率与延迟分布（需约 30 秒，可精准定位哪一跳开始丢包）
pathping -n -q 10 -w 1000 entry.example-node.com`,
        },
      },
      {
        id: 'wifi-and-dns-routing-deep-dive',
        title: '容易被忽视的两个延迟倍增器：国内 DNS 调度失准与本地上行打满',
        body: [
          '即便你购买的是昂贵的 IEPL 专线机场，如果本地网络的两个细节没调好，延迟照样会毫无征兆地飙升数倍。',
        ],
        subsections: [
          {
            id: 'dns-edns-entry-mismatch',
            title: '机场入口 DNS 被境外 DNS 解析导致的“跨省/跨网绕路”',
            body: [
              '大型多线 BGP 机场通常依赖智能 DNS（GeoDNS / EDNS Client Subnet）把电信用户分配到电信最优入口、把联通用户分配到联通最优入口、把华南用户分配到深圳/广州入口。如果你在客户端的 proxy-server-nameserver（专门用于解析节点入口域名的 DNS）里错误填写了 8.8.8.8 或 1.1.1.1，智能 DNS 就会把你误判为海外用户，直接分配一个远离你所在省份甚至绕道境外的入口 IP，导致国内段延迟白白多出 80～150ms。',
              '正确做法是：在 Mihomo 配置中明确将 proxy-server-nameserver 指定为国内运营商原生 DNS 或支持 ECS 的阿里/腾讯 DoH（如 https://dns.alidns.com/dns-query 或 https://doh.pub/dns-query），确保节点入口永远就近解析。',
            ],
          },
          {
            id: 'uplink-saturation-and-wifi',
            title: '家庭宽带上行跑满与 2.4GHz Wi-Fi 同频拥堵',
            body: [
              '国内绝大多数家庭宽带都是“下行大、上行小”的不对称结构（例如 500M 下行配 30M～50M 上行）。只要家里有一台手机正在向网盘自动备份 4K 视频，或者电脑在后台做种上传，上行带宽被占满 95% 以上后，光猫缓冲区迅速塞满，此时任何代理节点的 TCP 握手和网页请求都会瞬间飙升到 400～1000ms。在路由器开启 SQM/QoS 限速，或者给网盘上传设置 70% 上行限速，并确保主力工作电脑接入 5GHz Wi-Fi（避开 149/153 以外的拥堵信道）或直接插千兆网线，延迟立刻恢复平稳。',
            ],
          },
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 配置中防止入口绕路的 DNS 正确写法',
          code: `dns:
  enable: true
  enhanced-mode: fake-ip
  # 专门用于解析机场节点入口域名，务必使用国内低延迟 DNS 以获得就近 BGP 入口
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  # 国内直连域名解析
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query`,
        },
      },
      {
        id: 'tactical-mitigation',
        title: '面对晚高峰或突发延迟升高的实战应对策略',
        body: [
          '当通过分段追踪确认延迟升高来自外部运营商晚高峰拥塞或中转机房临时维护时，可以通过三项实战策略把影响降到最低：第一，善用客户端的“故障转移（fallback）”与“低延迟自动选择（url-test）”组合策略，为游戏、SSH、远程桌面等对延迟极度敏感的流量单独指定一条独立专线策略组，与普通流媒体下载流量隔离；第二，避开全员扎堆的“香港 01 / 日本 01”默认首位节点，很多机场同地区的编号靠后节点（如 04、05 或冷门新加坡/台湾节点）负载远低于首位节点；第三，如果某家机场连续多周在晚高峰全线延迟飙升且伴随高丢包，说明其带宽超售严重或线路已降级，应果断对照路由实测数据评估更换更稳定的专线架构服务商。',
        ],
      },
    ],
    comparisonTable: {
      caption: '机场延迟突然升高五类根因、数据特征与对应解决策略',
      headers: ['延迟升高场景特征', '核心根因', '关键诊断命令/指标', '立竿见影的修复动作'],
      rows: [
        [
          'Ping 路由器网关也跳动到 50～200ms',
          '本地 2.4GHz Wi-Fi 干扰、信号弱或局域网设备跑满上行带宽',
          'ping 192.168.1.1 观察抖动；查看路由器实时上行占用',
          '切换 5GHz Wi-Fi 或有线网线；给网盘/BT 上传限速留出 20% 余量',
        ],
        [
          '国内中转入口跳数异常多，入口延迟就超 100ms',
          'proxy-server-nameserver 误用海外 DNS 导致智能调度跨省/跨网绕路',
          'tracert 观察入口 IP 归属地与客户端 DNS 配置',
          '将 proxy-server-nameserver 改为阿里/腾讯国内 DoH，刷新 DNS 缓存',
        ],
        [
          '某地区全组节点突然从 40ms 变成 280ms 且稳定不动',
          '中转入口遭攻击切换至海外高防清洗，或入口已更换未刷新订阅',
          '查看机场公告频道；手动更新订阅前后对比入口 IP',
          '更新订阅获取新入口，临时切往其他未受攻击的中转地区组',
        ],
        [
          '每天 20:00–23:30 准时飙高丢包，凌晨自动恢复',
          '直连公网（163/普通 BGP）晚高峰国际出口拥塞与带宽超售',
          '分时段对比 10:00 与 21:00 的 pathping/mtr 丢包率',
          '切换 IEPL/IPLC 专线或 CN2 GIA 节点；避开编号靠前的拥堵节点',
        ],
        [
          '仅访问特定网站延迟高，其他海外网站正常',
          '落地机到目标站点路由绕路（如亚洲节点访问美西源站或 CDN 调度不佳）',
          '对比不同目标站点的 curl time_starttransfer 耗时',
          '按目标服务就近匹配落地地区（如访问美区服务改选美西优化节点）',
        ],
      ],
    },
    prosCons: {
      pros: [
        '通过“网关 → 国内公共 DNS → 中转入口 → 海外 204”四段测速，可快速撇清本地 Wi-Fi 与机场线路责任',
        '正确配置 proxy-server-nameserver 使用国内 DoH，能确保多线 BGP 机场的智能就近调度生效',
        '针对 SSH、会议、游戏等低延迟业务拆分独立策略组，避免被大流量下载拖垮整体体验',
      ],
      cons: [
        '把 8.8.8.8 或 1.1.1.1 填进节点入口解析 DNS，经常导致原本 25ms 的就近入口被调度成 150ms 的跨网绕路',
        '忽视家庭宽带窄小上行被云盘/BT 占满的缓冲膨胀现象，误以为是机场晚高峰崩溃',
        '全员长期死守节点列表的第一条节点，导致单机过载延迟飙升而旁边负载极低的节点无人问津',
      ],
    },
    scenarios: [
      {
        title: '场景一：远程 SSH 或联机游戏平时稳在 45ms，室友一开网盘备份立刻飙到 600ms',
        desc: '典型的家庭宽带上行拥塞引发的 Bufferbloat。无需折腾代理节点，直接在路由器开启智能 QoS 或让上传软件限制上行速率至宽带上限的 75% 以内，延迟会立刻跌回 45ms。',
      },
      {
        title: '场景二：给客户端配完“防 DNS 泄漏全走 1.1.1.1”教程后，所有机场节点延迟集体上涨 80ms',
        desc: '过度配置 DNS 导致连节点入口域名也走了海外 1.1.1.1 解析，破坏了机场国内 BGP 入口的智能就近调度。将 proxy-server-nameserver 单独改回阿里或腾讯国内 DoH，既保防泄漏又恢复低延迟。',
      },
      {
        title: '场景三：平时飞快的香港专线，今天突然全部 260ms 且官方通知称入口正遭流量清洗',
        desc: '服务商为防打死机器把入口临时切入了境外清洗中心。此时优先切换至该机场使用独立入口的其他地区（如日本或新加坡线路），待清洗结束后再手动更新订阅切回香港主力组。',
      },
    ],
    relatedFaqIds: ['faq-72', 'faq-74', 'faq-80'],
    relatedArticleUrls: [
      { label: '为什么晚高峰机场会变慢？拥塞成因与线路差异', href: '/knowledge/network/why-peak-hour-slows-down/' },
      { label: '节点超时如何排查：URL-Test 与协议定位', href: '/knowledge/troubleshooting/node-timeout-troubleshooting/' },
      { label: 'DNS 泄漏与延迟异常诊断专题', href: '/diagnostics/dns-leak-and-latency/' },
      { label: '机场节点连接失败完整排查流程', href: '/knowledge/troubleshooting/node-connection-failed/' },
    ],
    sources: [
      'Bufferbloat.net：网络缓冲膨胀原理与上行队列拥塞排查指南',
      'Mihomo 官方文档：proxy-server-nameserver 与 GeoDNS 就近调度说明',
      'IETF RFC 7871：EDNS Client Subnet (ECS) 客户端子网扩展机制',
    ],
  },
];
