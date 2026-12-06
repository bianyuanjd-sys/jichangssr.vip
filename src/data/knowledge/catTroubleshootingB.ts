import type { KnowledgeArticle } from './types';

export const catTroubleshootingArticlesB: KnowledgeArticle[] = [
  {
    slug: 'connected-but-no-internet',
    categorySlug: 'troubleshooting',
    url: '/knowledge/troubleshooting/connected-but-no-internet/',
    code: 'KB-T06',
    categoryName: '故障排查',
    title: '代理连接成功但网页打不开怎么办？系统代理端口、浏览器扩展与安全 DNS 冲突',
    seoTitle: '代理连接成功但网页打不开怎么办？端口冲突、扩展劫持与安全DNS排查指南 | 机场SSR',
    metaDescription:
      '系统解决代理软件显示已连接、节点有延迟但浏览器打不开网页的常见故障。按系统代理端口、浏览器扩展接管、DoH安全DNS冲突、本地回环与TLS证书五层逐一验证修复。',
    subtitle:
      '客户端测速绿色、日志无报错，浏览器却提示 ERR_PROXY_CONNECTION_FAILED 或一直转圈？本文从端口监听、系统代理注入、扩展抢占与浏览器安全 DNS 四条链路拆解排查。',
    primaryKeyword: '代理连接成功但网页打不开',
    secondaryKeywords: [
      '连上节点打不开网页',
      'ERR_PROXY_CONNECTION_FAILED 解决',
      '系统代理端口冲突',
      'SwitchyOmega 与 Clash 冲突',
      '浏览器安全 DNS 冲突',
    ],
    searchIntent: '故障诊断与分步修复',
    updatedAt: '2026-04-15',
    readTime: '12 分钟',
    author: '机场SSR 技术编辑部',
    featured: true,
    popular: true,
    layoutKind: 'troubleshooting',
    entities: [
      { label: '高频报错代码', value: 'ERR_PROXY_CONNECTION_FAILED / ERR_CONNECTION_RESET / ERR_TIMED_OUT' },
      { label: '核心冲突源', value: '系统代理端口不一致、浏览器代理扩展抢占、浏览器内置 DoH 绕过' },
      { label: '核心核验命令', value: 'netstat -ano / curl -x / chrome://net-internals/#proxy' },
      { label: '适用客户端', value: 'Clash Verge Rev、Mihomo Party、v2rayN、Shadowrocket、sing-box' },
    ],
    sections: [
      {
        id: 'symptom-classification',
        title: '一、先看浏览器报错代码：30 秒锁定故障发生在哪一层',
        body: [
          '在实际排查中，“代理连接成功但网页打不开”并非单一故障，而是本地应用层、操作系统代理表、代理内核监听端口以及远程出口链路之间某一环断裂的外在表现。很多用户看到 Clash Verge Rev 或 v2rayN 里节点延迟测试显示 40ms，便以为远程线路完全正常，于是反复切换节点或重启路由器，结果问题毫无改善。',
          '高效排查的第一原则是先区分“流量有没有真正进入代理内核”。最直观的判据有两个：一是观察浏览器给出的精确错误码（如 Chrome 的 ERR_PROXY_CONNECTION_FAILED 与 ERR_CONNECTION_CLOSED 指向截然不同的根因），二是打开代理客户端的“连接（Connections）”面板，刷新一次目标网页，观察实时连接列表中是否出现了该域名的记录。',
          '如果刷新网页后，客户端的连接列表里完全没有出现目标域名，说明流量根本没有发给代理内核，或者被发往了一个错误的本地端口，问题百分之百出在浏览器扩展、系统代理设置、PAC 残留或第三方安全软件拦截。反之，如果连接列表里已经出现了该域名，但上传下载字节长期停留在 0 B 或迅速断开，则说明流量已经进入内核，故障位于内核分流规则、内置 DNS 解析、远程节点握手或目标站点风控拦截。',
        ],
        subsections: [
          {
            id: 'chrome-error-codes',
            title: '四类典型浏览器错误码的真实指向',
            body: [
              '第一类是 ERR_PROXY_CONNECTION_FAILED（代理服务器连接失败）。这是最明确的本地链路断裂信号，代表浏览器试图将请求交给系统代理或扩展指定的地址（例如 127.0.0.1:7890），但该端口上根本没有进程在监听，或者被防火墙拒绝。常见诱因是用户更换客户端后默认端口从 7890 变成了 7897，但 SwitchyOmega 扩展或旧版系统代理仍死死指着 7890。',
              '第二类是 ERR_CONNECTION_RESET 或 ERR_CONNECTION_CLOSED（连接被重置或意外关闭）。这类报错通常意味着流量绕过了代理内核直接发往了公网出口，在握手阶段触发了网络侧阻断；另一种常见情况则是节点本身协议配置异常、服务端时间偏差过大，或者用户开启了系统的旧版代理但未启用 TLS 适配。',
              '第三类是 ERR_NAME_NOT_RESOLVED（无法解析域名）。它说明浏览器没拿到有效的 IP 地址。在系统代理模式下，如果本地网卡 DNS 被改坏，或浏览器开启了独立的安全 DNS（DoH）且所选 DoH 服务器本身在国内无法直连，浏览器甚至来不及把域名交给代理端口就会直接报解析失败。',
              '第四类是网页长期卡在“正在等待响应”后触发 ERR_TIMED_OUT，同时客户端里能看到连接记录但只有发送没有接收。这往往不是浏览器配置问题，而是系统代理与 TUN 虚拟网卡、系统 VPN、校园网客户端或杀毒软件的网络过滤驱动产生了路由回环，数据包在本地网卡与内核之间不断打转直至超时。',
            ],
          },
          {
            id: 'curl-baseline-check',
            title: '用一条 curl 命令剥离浏览器干扰',
            body: [
              '在动任何配置之前，最省时的做法是用命令行绕开浏览器直接测试代理端口本身是否健康。打开 Windows PowerShell 或 macOS 终端，使用 curl 显式指定代理客户端当前监听的混合端口（例如 Clash Verge Rev 默认的 7897 或旧版 Clash 的 7890）去请求一个纯文本测试接口。',
              '如果命令行通过代理端口能够瞬间返回 HTTP 200 状态码和境外出口 IP，那就铁板钉钉地证明：机场节点没坏、代理内核没坏、本地监听端口也没坏，故障完全局限在浏览器自身设置或操作系统代理分发层。这一步能帮你直接省去大量无意义的换节点和重拉订阅操作。',
            ],
          },
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows PowerShell 验证本地代理端口与出口连通性',
          code: `# 1. 检查 Clash Verge Rev / Mihomo 常见端口 7897 或 7890 是否处于 LISTENING 状态
netstat -ano | Select-String "127.0.0.1:789"

# 2. 查看当前 Windows 注册表中生效的系统代理配置
Get-ItemProperty -Path "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings" |
  Select-Object ProxyEnable, ProxyServer, AutoConfigURL, ProxyOverride

# 3. 绕开浏览器，直接通过本地代理端口请求测试接口（端口按实际修改）
curl.exe -v -x http://127.0.0.1:7897 https://www.gstatic.com/generate_204 --max-time 8`,
        },
      },
      {
        id: 'system-proxy-port-layer',
        title: '二、系统代理与端口监听层：端口错位、PAC 残留与 UWP 隔离',
        body: [
          '桌面端代理客户端（如 Clash Verge Rev、v2rayN、Mihomo Party）在未开启 TUN 模式时，依赖“系统代理”机制接管浏览器流量。客户端会在启动并打开系统代理开关时，向操作系统的网络设置写入代理地址（例如 127.0.0.1:7897）。然而在实际环境中，系统代理极易因为多客户端混装、异常关机或脚本残留而出现“表实不符”。',
          '特别需要注意的是，Clash Verge Rev 新版本默认将混合端口（mixed-port）从传统的 7890 调整为了 7897，而 v2rayN 的默认端口则是 10808（SOCKS）和 10809（HTTP）。如果你在电脑上先后装过两款客户端，或者手动修改过订阅 YAML 里的 mixed-port 字段，却没有关闭旧软件写入的自动配置脚本（AutoConfigURL / PAC），操作系统就会优先执行旧的 PAC 脚本，把浏览器流量导向已经关闭的旧端口。',
          '此外，Windows 平台还存在“系统代理权限被组策略或安全软件锁定”以及“代理忽略列表（ProxyOverride）被污染”两类隐蔽问题。部分企业电脑、校园网认证工具或网银安全控件会定时重写注册表里的 Internet Settings 键值，导致你刚在客户端打开系统代理，几秒后就被悄悄清空。',
        ],
        subsections: [
          {
            id: 'port-conflict-and-pac',
            title: '排查端口被占用与 PAC 自动配置脚本残留',
            body: [
              '当本地端口被其他程序（例如后台残留的旧内核进程 mihomo.exe、xray.exe，或某些开发工具与 Hyper-V 动态端口保留区间）占用时，代理客户端虽然界面上能打开，但核心监听可能静默失败或自动漂移到了随机端口。通过 netstat -ano 找到占用端口的 PID，再用 Get-Process -Id 核对进程名，就能一眼看出是不是旧内核僵尸进程占着茅坑。',
              '另一方面，务必检查操作系统设置中的“使用设置脚本（AutoConfigURL）”。在 Windows 的“设置 → 网络和 Internet → 代理”以及 macOS 的“系统设置 → 网络 → 代理”中，只要存在残留的自动代理配置 URL，它的优先级往往高于手动代理服务器设置，甚至会在你关闭代理软件后导致国内国外网页全部无法打开。排查时应将自动检测设置和脚本地址全部关闭并清空。',
            ],
          },
          {
            id: 'macos-and-localhost-bypass',
            title: 'macOS 多网卡代理不同步与本地回环排除',
            body: [
              '在 macOS 上，系统代理是按网络服务（Wi-Fi、USB 10/100/1000 LAN、Thunderbolt Bridge）分别配置的。很多用户插拔扩展坞切换有线和无线网卡后，客户端只更新了 Wi-Fi 的代理配置，而当前实际走流量的有线网卡代理仍为空，或者反向残留了旧端口。终端运行 scutil --proxy 可以直接打印当前生效的 HTTPProxy、HTTPSProxy、SOCKSProxy 与 ProxyAutoConfigEnable 状态，比图形界面准确得多。',
              '对于 Windows 下的 Microsoft Store 应用、Edge 侧边栏或部分内置 WebView 组件，即使系统代理配置完全正确，也可能因为 UWP 应用沙箱禁止访问 127.0.0.1 本地回环地址而无法联网。此时需要在代理客户端的设置中点击一次“UWP 回环解除（Loopback Exemption）”，或直接切换到 TUN 虚拟网卡模式从三层接管流量。',
            ],
          },
        ],
        callout: {
          type: 'warning',
          title: '不要同时开启两个代理客户端的系统代理或 TUN 模式',
          text: '同时运行 Clash Verge Rev 与 v2rayN，或者在开启代理客户端的同时开着国内游戏加速器、公司 SSL VPN（如 EasyConnect、AnyConnect），几乎必然导致路由表与系统代理互相覆盖。排查时必须彻底退出其他网络接管工具，并在任务管理器确认无残留内核进程。',
        },
      },
      {
        id: 'browser-extension-and-doh',
        title: '三、浏览器层深度冲突：代理扩展抢占、安全 DNS（DoH）与 QUIC 协议',
        body: [
          '如果前一步用 curl -x 测试本地代理端口返回正常，但 Chrome、Edge 或 Firefox 依然打不开网页，那么故障重心就完全落在了浏览器内部。现代浏览器拥有独立于操作系统的代理扩展接口、内置加密 DNS（DNS-over-HTTPS，简称 DoH）以及基于 UDP 的 HTTP/3（QUIC）传输栈，这三者是造成“命令行能通、浏览器不通”的三大元凶。',
          '首先看浏览器扩展权限。只要浏览器安装了 Proxy SwitchyOmega、ZeroOmega、SmartProxy、某款自带代理功能的翻墙插件、或者某些学术文献加速插件与广告拦截插件，Chrome 的扩展 API 就会接管浏览器的最高代理控制权。此时你在操作系统里怎么开关 Clash 的“系统代理”，浏览器根本不会理会，而是死守扩展里写死的端口或情景模式。',
          '检查这一冲突最权威的方法，是在地址栏输入 chrome://net-internals/#proxy（Edge 为 edge://net-internals/#proxy）并回车。页面会直接显示浏览器当前生效的“Effective proxy settings”。如果里面写的是 DIRECT、旧端口，或者提示由某个扩展控制，就立刻定位了问题根源。',
        ],
        subsections: [
          {
            id: 'browser-doh-conflict',
            title: '浏览器“使用安全 DNS”导致的解析黑洞与规则失效',
            body: [
              '现代 Chrome 和 Edge 默认在“设置 → 隐私和安全 → 安全”中开启了“使用安全 DNS”。当该选项处于开启状态且选择了 Cloudflare（1.1.1.1）、Google（8.8.8.8）或自动尝试升级为 DoH 时，会出现两种致命冲突：第一，如果当前处于规则分流模式，浏览器发往 1.1.1.1 或 8.8.8.8 的 DoH 加密查询包可能被本地网络阻断，导致所有网页卡死在解析阶段并报 ERR_NAME_NOT_RESOLVED。',
              '第二，即使 DoH 查询成功，浏览器拿到了真实 IP 后再把纯 IP 而不是域名交给代理客户端，会导致代理内核里的 DOMAIN-SUFFIX 等域名分流规则全部失效，原本该走代理的域名被误判为直连，或者在 Fake-IP 模式下引发严重的地址映射错乱。因此，在使用 Clash、Mihomo、sing-box 等具备完整 DNS 模块的代理客户端时，强烈建议直接关闭浏览器的“使用安全 DNS”，将域名解析权统一交还给系统与代理内核。',
            ],
          },
          {
            id: 'quic-and-tls-interference',
            title: 'HTTP/3（QUIC）UDP 阻断与本地杀毒软件 HTTPS 扫描',
            body: [
              '部分机场节点或老旧中转线路并未开放 UDP 转发，或者只支持 HTTP 系统代理而不转发原生 UDP 数据包。而 Google、YouTube、Cloudflare 托管站点会优先尝试使用基于 UDP 443 端口的 QUIC（HTTP/3）协议建立连接。当浏览器强制尝试 QUIC 但代理链路丢弃 UDP 时，页面就会出现“能搜到结果但点不开网页”、“部分图片和脚本加载超时”的半残现象。',
              '此时可以在浏览器地址栏输入 chrome://flags/#enable-quic，将 Experimental QUIC protocol 临时设为 Disabled 并重启浏览器验证。另外，卡巴斯基、ESET、Avast 等安全软件的“HTTPS / SSL 流量扫描”功能会替换网页证书并在本地建立中间人代理，与代理客户端叠加后容易触发 ERR_CERT_AUTHORITY_INVALID 或直接断连，必要时需在安全软件中将代理内核程序加入网络过滤白名单。',
            ],
          },
        ],
        codeBlock: {
          lang: 'bash',
          title: 'macOS / Linux 终端快速核查代理状态与 DNS 绕过情况',
          code: `# 1. macOS 查看系统全局生效的代理配置（含 PAC 与忽略列表）
scutil --proxy

# 2. 检查代理进程实际监听的地址和端口
lsof -nP -iTCP:7897 -sTCP:LISTEN

# 3. 对比“通过代理走域名解析”与“本地先解析再走代理”的差异
# --socks5-hostname 会把域名交给代理内核解析，模拟正确的浏览器代理行为
curl -I --socks5-hostname 127.0.0.1:7897 https://www.google.com --max-time 8`,
        },
      },
      {
        id: 'step-by-step-recovery',
        title: '四、标准五步排查修复流程：从最省时到彻底重置',
        body: [
          '面对“连上但打不开网页”的故障，切忌同时修改五六个参数，否则既找不到真实病因，还可能引入新的配置冲突。下面这套五步排查流程严格按照“先验证内核 → 再查系统代理 → 再排浏览器 → 最后核查分流与时间”的顺序编排，正常情况下 3 分钟内即可定位并恢复访问。',
        ],
        steps: [
          {
            num: '01',
            title: '核对客户端实时连接日志与单端口连通性',
            detail:
              '打开代理客户端的“连接”或“日志”页面，刷新一次打不开的网页。同时在终端执行 curl -x http://127.0.0.1:<当前端口> https://www.gstatic.com/generate_204。若 curl 返回 204 说明节点与内核完全正常，直接进入第 02 步；若 curl 也超时或报错，说明是节点本身故障、端口未监听或机场账号到期，应先切换其他地区节点并检查订阅剩余流量。',
          },
          {
            num: '02',
            title: '清理系统代理残留并核对端口号一致',
            detail:
              '关闭客户端的“系统代理”开关，手动打开系统网络设置，确认手动代理开关已关闭且 PAC 脚本地址为空。随后重新打开客户端“系统代理”，在终端确认系统代理端口与客户端设置里的混合端口完全一致（如均为 7897），并确认没有第二个代理软件或公司 VPN 在后台抢占。',
          },
          {
            num: '03',
            title: '用无痕模式与 net-internals 排查浏览器扩展',
            detail:
              '打开浏览器无痕窗口（默认禁用扩展）访问目标网站。若无痕模式下瞬间秒开，说明 100% 是某个浏览器扩展劫持了代理。访问 chrome://net-internals/#proxy 查看控制权归属，停用 SwitchyOmega 等扩展或将其情景模式改为“系统代理”。',
          },
          {
            num: '04',
            title: '关闭浏览器安全 DNS 并测试禁用 QUIC',
            detail:
              '进入浏览器“设置 → 隐私和安全 → 安全”，关闭“使用安全 DNS”；如访问 Google/YouTube 仍半残，在 chrome://flags/#enable-quic 中禁用 QUIC 并重启浏览器。随后在客户端中确认分流模式为“规则（Rule）”，避免误切到“直连（Direct）”。',
          },
          {
            num: '05',
            title: '校准系统时间并按需切换 TUN 模式兜底',
            detail:
              'VMess、VLESS、Trojan 等现代协议对本地系统时间敏感，时间误差超过 60 秒即会导致握手失败或连接重置，请先在系统日期设置中执行一次“立即同步时间”。若仅特定桌面应用或 UWP 程序无法联网，则开启客户端的 TUN 虚拟网卡模式（需管理员/服务权限）实现全局路由接管。',
          },
        ],
      },
      {
        id: 'edge-cases-and-prevention',
        title: '五、容易被忽略的边缘诱因与长期防复发建议',
        body: [
          '除了端口、扩展与安全 DNS 三大主因之外，还有两类隐蔽故障经常让老手栽跟头。第一类是操作系统“时间偏差”。Windows 双系统切换（如 Windows 与 Linux 双启动）后主板硬件时钟容易偏差 8 小时，或者电脑长时间断网休眠导致时钟漂移。此时客户端测速接口有时能返回 ICMP 或简单 TCP 延迟，但真正的加密代理握手（尤其是 VMess 与 TLS 证书校验）会直接被服务端拒绝，表现为连得上却打不开任何 HTTPS 网页。',
          '第二类是客户端误处于“直连模式（Direct）”或节点策略组全线选中了 DIRECT / REJECT。不少用户在排查国内网站变慢时顺手把出站模式从 Rule 切到了 Direct，之后忘了切回；或者订阅更新后节点名称变化，原本选中的节点失效，策略组自动回退到了直连或无效的说明节点（例如“剩余流量：120GB”、“官网地址”这类信息节点）。每次遇到连上打不开网页，顺手确认一下策略组当前选中的究竟是不是一个真实可用的业务节点，往往能避免白忙一场。',
        ],
        callout: {
          type: 'tip',
          title: '建立“纯净备用浏览器”排查习惯',
          text: '建议在电脑上保留一个不装任何代理扩展、关闭安全 DNS 的原生浏览器（如系统自带的 Edge 或 Firefox 干净配置文件）专门作为诊断对照工具。遇到打不开网页时用它打开一次，一秒钟就能区分是主力浏览器扩展冲突，还是操作系统/节点层面的真故障。',
        },
      },
    ],
    comparisonTable: {
      caption: '代理连接成功但网页打不开：常见报错现象、根因与精准修复对照表',
      headers: ['浏览器现象 / 错误码', '客户端连接列表状态', '最高概率根因', '精准修复动作'],
      rows: [
        [
          'ERR_PROXY_CONNECTION_FAILED',
          '完全无目标域名记录',
          '系统代理端口或 SwitchyOmega 端口与客户端监听端口不一致，或 PAC 脚本残留',
          '核对客户端端口（如 7897），清空系统 PAC 地址，将扩展设为“系统代理”或停用',
        ],
        [
          'ERR_NAME_NOT_RESOLVED',
          '无记录或仅出现 DoH 域名失败',
          '浏览器开启了内置安全 DNS（DoH）且所选 DoH 无法直连，或本地 DNS 损坏',
          '关闭浏览器“使用安全 DNS”，重置网卡 DNS 为自动获取，重启客户端',
        ],
        [
          'ERR_CONNECTION_RESET / CLOSED',
          '无记录（说明流量未进内核）',
          '分流模式误切为 Direct、节点组选中了信息提示节点，或系统代理被安全软件清空',
          '切换回 Rule 模式并选中真实节点，检查系统代理是否开启，排查安全软件拦截',
        ],
        [
          'ERR_CONNECTION_RESET / 超时',
          '有记录，但上传有数据、下载长期为 0',
          '系统时间误差超过 60 秒、节点服务端故障，或同时开启了 TUN 与第三方 VPN 产生回环',
          '同步操作系统时间，关闭其他 VPN/加速器，切换其他地区或协议节点验证',
        ],
        [
          'Google/YouTube 部分加载失败或卡转圈',
          '有记录，UDP 443 连接大量失败',
          '浏览器启用了 QUIC（HTTP/3），但当前节点或系统代理未正确转发 UDP',
          '在 chrome://flags/#enable-quic 中禁用 QUIC，或切换支持 UDP 的节点并开启 TUN',
        ],
        [
          '仅微信/终端/商店应用连不上，浏览器正常',
          '浏览器有记录，目标应用无记录',
          '该应用不遵循系统代理设置，或受 Windows UWP 本地回环限制',
          '执行 UWP 回环解除，或在客户端中启用 TUN 虚拟网卡模式接管全局流量',
        ],
      ],
    },
    prosCons: {
      pros: [
        '优先用 curl -x 与无痕窗口分层排查，可在 2 分钟内精准定位，避免盲目重装系统或误删配置',
        '统一关闭浏览器内置安全 DNS 与多余代理扩展后，系统代理与规则分流稳定性会显著提升',
        '保留干净备用浏览器作为对照组，后续任何网络异常都能秒级区分是浏览器问题还是线路问题',
      ],
      cons: [
        '纯系统代理模式对不读取系统代理的终端工具与 UWP 应用支持有限，仍需按需配合 TUN 模式',
        '部分企业内网终端受组策略或准入客户端管控，手动修改系统代理后可能被定时策略回写覆盖',
      ],
    },
    scenarios: [
      {
        title: '从旧版 Clash 升级到 Clash Verge Rev 后网页全部报错',
        desc: '旧版默认端口为 7890，新版默认改为 7897。浏览器里的 SwitchyOmega 扩展仍指向 7890，导致全站报 ERR_PROXY_CONNECTION_FAILED。将扩展端口同步改为 7897 或切换为跟随系统代理即可立即恢复。',
      },
      {
        title: '开了代理后国内网站能开、境外网站全报 ERR_NAME_NOT_RESOLVED',
        desc: 'Chrome 开启了“使用安全 DNS”并选用了 Cloudflare DoH，本地网络阻断了 1.1.1.1 加密查询。关闭浏览器的安全 DNS 选项后，域名重新交给代理内核解析，境外网站立刻恢复访问。',
      },
      {
        title: '公司电脑连接了 SSL VPN 后代理客户端完全失效',
        desc: '办公 VPN 接管了默认路由并重写了系统代理设置，与代理客户端产生路由抢占。在不需要访问公司内网时彻底退出 VPN 客户端并重新开关代理的系统代理，或使用独立策略避免双开。',
      },
    ],
    relatedFaqIds: ['faq-77', 'faq-53', 'faq-61'],
    relatedArticleUrls: [
      { label: 'DNS 异常如何排查：Fake-IP、DoH 与 IPv6 泄漏修复', href: '/knowledge/troubleshooting/dns-error-troubleshooting/' },
      { label: 'TUN 模式与系统代理有什么区别？适用场景详解', href: '/knowledge/subscribe/tun-mode-vs-system-proxy/' },
      { label: '代理规则（Rule）分流原理解析', href: '/knowledge/subscribe/what-are-proxy-rules/' },
      { label: 'DNS 泄漏与节点延迟在线诊断指南', href: '/diagnostics/dns-leak-and-latency/' },
    ],
    sources: [
      'Chromium Net-Internals & Proxy Resolution Documentation',
      'Mihomo (Clash.Meta) Core Configuration & Mixed-Port Specification',
      'Microsoft Windows WinINET Proxy Registry Reference',
      'Apple macOS scutil Network Configuration Manual',
    ],
  },
  {
    slug: 'dns-error-troubleshooting',
    categorySlug: 'troubleshooting',
    url: '/knowledge/troubleshooting/dns-error-troubleshooting/',
    code: 'KB-T07',
    categoryName: '故障排查',
    title: 'DNS异常如何排查？Fake-IP、DNS 污染、DoH 冲突与 IPv6 泄漏修复',
    seoTitle: 'DNS异常如何排查？Fake-IP、DNS污染、DoH冲突与IPv6泄漏完整修复方案 | 机场SSR',
    metaDescription:
      '深入解析代理环境下 DNS 解析失败、Fake-IP 198.18.0.0 残留、DNS 污染、浏览器 DoH 冲突与 IPv6 泄漏四大根因，提供 dig/nslookup 核验命令与 Mihomo DNS 修复配置。',
    subtitle:
      '访问网站报 DNS_PROBE_FINISHED_NXDOMAIN、关闭代理后依然打不开国内网站，或者流媒体提示地区不符？本文系统拆解 Fake-IP、污染、DoH 与 IPv6 泄漏四条 DNS 故障链。',
    primaryKeyword: 'DNS异常如何排查',
    secondaryKeywords: [
      'Fake-IP 198.18.0.1 断网',
      'DNS 污染修复方法',
      '代理 DNS 泄漏排查',
      'IPv6 DNS 泄漏关闭',
      'Mihomo DNS 配置修复',
    ],
    searchIntent: '故障诊断与 DNS 配置修复',
    updatedAt: '2026-04-15',
    readTime: '13 分钟',
    author: '机场SSR 技术编辑部',
    popular: true,
    layoutKind: 'troubleshooting',
    entities: [
      { label: '核心故障类型', value: 'Fake-IP 缓存残留、传统 UDP 53 污染、浏览器 DoH 抢占、IPv6 AAAA 泄漏' },
      { label: '典型特征网段', value: '198.18.0.0/16（RFC 2544 保留段，Clash/Mihomo 默认 Fake-IP 池）' },
      { label: '命令行工具', value: 'nslookup / dig / ipconfig /flushdns / dscacheutil -flushcache' },
      { label: '配置关键段', value: 'dns.enhanced-mode / default-nameserver / fake-ip-filter / ipv6' },
    ],
    sections: [
      {
        id: 'dns-architecture-basics',
        title: '一、理解代理环境下的 DNS 链路：为什么 DNS 最容易出怪毛病',
        body: [
          '在普通上网环境中，操作系统只需要把域名发给路由器或运营商分配的 DNS 服务器，拿回 IPv4 或 IPv6 地址后直接建立连接即可。但在启用了分流代理（如 Clash Verge Rev、Mihomo、sing-box、Shadowrocket）后，DNS 承担了远超“翻译域名”的重任：代理内核必须先拿到准确、未被污染的解析结果，或者通过虚拟映射延迟解析，同时还要确保国内域名走国内 CDN 就近解析、境外域名不在本地明文暴露。',
          '一旦本地网卡、操作系统缓存、浏览器安全 DNS（DoH）、路由器和代理内核五个环节中任意两个产生冲突，就会出现五花八门的 DNS 异常症状：例如网页提示 DNS_PROBE_FINISHED_NXDOMAIN 或 DNS_PROBE_FINISHED_BAD_CONFIG；开启代理时一切正常，关掉代理后所有国内网站瞬间断网；又或者节点明明选的是新加坡或日本，但打开 DNS 泄漏检测网站却赫然显示国内三大运营商的本地 DNS 出口，导致流媒体解锁失败或 AI 服务拒绝访问。',
          '排查 DNS 异常的黄金法则是“先看返回了什么 IP，再看是谁返回的”。不要凭感觉乱改 8.8.8.8 或 114.114.114.114，直接用 nslookup 或 dig 检查解析结果，10 秒内就能判断究竟是 Fake-IP 残留、UDP 53 污染，还是 IPv6 绕路泄漏。',
        ],
        subsections: [
          {
            id: 'four-root-causes',
            title: '四类高频 DNS 异常的核心特征识别',
            body: [
              '第一类是 Fake-IP 缓存残留与局域网冲突。当代理客户端开启 TUN 模式并使用 enhanced-mode: fake-ip 时，客户端会给本地应用返回一个来自 198.18.0.0/16 保留段的虚拟 IP（例如 198.18.0.12），再由虚拟网卡在内核里把虚拟 IP 还原为真实域名发往节点。如果客户端崩溃、异常退出，或者某款游戏/内网软件把 198.18.x.x 写进了自己的缓存里，关掉代理后访问这些域名就会直接指向根本不存在的 198.18.x.x，造成“关代理就断网”或“重启才好”的诡异现象。',
              '第二类是本地明文 UDP 53 端口 DNS 污染。当代理配置中 dns.enable 未开启，或 nameserver 错误地填入了明文 8.8.8.8 / 1.1.1.1 且直接经由本地公网发送查询时，境外域名的 UDP 53 响应会被篡改成一个毫无关系的随机境外 IP（例如 Facebook、Twitter 或某些黑洞地址），导致即使流量随后走了代理或直连，也会因为目标 IP 本身就是假的而触发证书错误或连接重置。',
              '第三类是浏览器 DoH（DNS-over-HTTPS）与代理内核争夺解析权。现代浏览器默认尝试绕过系统 DNS，直接用 HTTPS 向内置服务商查询。若该 DoH 节点在国内被阻断，所有域名解析直接超时；若该 DoH 节点通畅但未走代理，又会把国内运营商 DNS 或直连解析结果塞进浏览器，彻底架空代理的域名分流与 Fake-IP 机制。',
              '第四类是 IPv6 DNS 泄漏与双栈优先抢跑。如今国内家庭宽带与手机 5G 网络几乎全面开启了 IPv6，运营商 DHCPv6 / SLAAC 会自动向电脑下发 IPv6 DNS 服务器地址。如果你的代理客户端仅接管了 IPv4 路由或未开启 ipv6: true 与 IPv6 DNS 接管，操作系统会遵循“IPv6 优先”原则，直接通过本地原生 IPv6 通道向运营商发起 AAAA 记录查询并直连访问，既造成 DNS 泄漏，又经常引发流媒体锁区和网页半加载超时。',
            ],
          },
          {
            id: 'quick-cli-diagnosis',
            title: '用 nslookup 和 dig 一眼看穿当前 DNS 状态',
            body: [
              '在 Windows PowerShell 或 macOS/Linux 终端中分别解析一个国内常用域名（如 www.baidu.com）和一个境外域名（如 www.google.com），观察“Server（响应服务器）”与“Address（返回结果）”。如果响应地址落在了 198.18.x.x 网段，说明 Fake-IP 正在生效；如果关闭代理后依然返回 198.18.x.x，说明系统或路由器残留了 Fake-IP 缓存；如果开启了 TUN 模式却看到响应服务器是运营商的 2408:/2409:/240e: 开头的 IPv6 地址，则实锤存在 IPv6 DNS 抢跑泄漏。',
            ],
          },
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows PowerShell 诊断当前网卡 DNS、Fake-IP 残留与 IPv6 泄漏',
          code: `# 1. 查看当前活跃网卡配置的 IPv4 与 IPv6 DNS 服务器列表
Get-DnsClientServerAddress | Where-Object { $_.ServerAddresses.Count -gt 0 } |
  Format-Table InterfaceAlias, AddressFamily, ServerAddresses -AutoSize

# 2. 解析境外与国内域名，观察是否返回 198.18.x.x (Fake-IP) 或运营商 IPv6 DNS
nslookup www.google.com
nslookup www.baidu.com

# 3. 清理 Windows 本地 DNS 解析缓存（Fake-IP 残留导致关代理断网时立竿见影）
ipconfig /flushdns

# 4. 核对本地路由表中是否残留虚拟网卡或异常默认路由
route print 0.0.0.0`,
        },
      },
      {
        id: 'fake-ip-deep-fix',
        title: '二、Fake-IP 模式疑难修复：过滤清单、NTP 对时与内网应用兼容',
        body: [
          'Fake-IP 是 Mihomo（Clash.Meta）与 sing-box 在 TUN 模式下性能最优、防 DNS 泄漏能力最强的解析方案，因为它直接省去了本地等待境外真实 IP 返回的往返延迟，同时让客户端无需在本地暴露真实域名。但 Fake-IP 并非零副作用：只要某类应用需要直接校验真实 IP（例如 STUN 联机游戏、局域网 NAS 域名、Windows 网络连通性探测 NCSI、微信/QQ 语音、以及 NTP 时间同步服务），返回 198.18.x.x 就会导致其误判“无互联网连接”或无法建立直连。',
          '解决这类问题的正确方式，不是盲目放弃 Fake-IP 退回容易引发污染与高延迟的 Redir-Host，而是精准维护配置中的 fake-ip-filter（Fake-IP 排除名单）。把局域网域名（*.lan、*.local）、NTP 时间服务器（time.*.com、pool.ntp.org）、Windows/Apple 网络探测域名（dns.msftncsi.com、captive.apple.com）以及游戏联机域名加入 fake-ip-filter 后，这些特定域名会直接返回真实 IP，其余常规网页继续享受 Fake-IP 的零泄漏与低延迟。',
          '此外，如果你在软路由（OpenWrt）上运行代理并开启了 Fake-IP，却发现手机切换 Wi-Fi 到 4G/5G 后部分 App 报网络错误，原因在于手机系统缓存了软路由下发的 198.18.x.x 结果。此时只需在客户端或软路由的 DNS 配置里缩短 fake-ip 的 TTL，或者在排查时开关一次飞行模式即可清掉移动端 DNS 缓存。',
        ],
        subsections: [
          {
            id: 'clean-fake-ip-residue',
            title: '异常退出后“关代理断网”的急救与根治',
            body: [
              '当代理软件崩溃、被任务管理器强杀，或者电脑未关闭 TUN 直接休眠唤醒后，物理网卡的 DNS 可能还停留在代理内核接管时的 127.0.0.1 或 198.18.0.2，而内核进程已经不在了。此时任何域名查询都会发往无人监听的回环地址，造成全机彻底断网。',
              '急救方法非常简单：Windows 下打开“网络连接（ncpa.cpl）”，右键当前使用的 Wi-Fi 或以太网 → 属性 → Internet 协议版本 4 (TCP/IPv4)，确认 DNS 已恢复为“自动获得 DNS 服务器地址”，然后在终端执行 ipconfig /flushdns；macOS 下在系统设置 → 网络 → 详细信息 → DNS 中删除手动写入的 127.0.0.1 或 198.18.0.2，再执行 sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder 刷新缓存即可秒恢复。',
            ],
          },
        ],
        callout: {
          type: 'note',
          title: 'Mihomo DNS 配置中 default-nameserver 的核心作用',
          text: '很多用户把 DoH 地址（如 https://dns.alidns.com/dns-query）直接写进了 nameserver，却忘了配置纯 IP 形式的 default-nameserver（例如 223.5.5.5、119.29.29.29）。内核在启动时必须先用纯 IP 的 default-nameserver 去解析 DoH 服务器自身的域名，否则会陷入“先有鸡还是先有蛋”的死循环，导致全部 DNS 查询超时。',
        },
      },
      {
        id: 'doh-pollution-and-ipv6',
        title: '三、彻底根治 DNS 污染、DoH 冲突与 IPv6 泄漏',
        body: [
          '如果你通过在线工具（如 dnsleaktest.com、browserleaks.com/dns 或本站的 DNS 泄漏诊断页）检测时，发现出口列表里混入了中国电信、中国联通、中国移动的 DNS 服务器，或者在访问境外站点时偶尔拿到错误的解析 IP，说明你的 DNS 分流链存在漏洞。最常见的漏洞集中在三处：明文 UDP 53 查询、浏览器内置 DoH 抢跑、以及未接管的 IPv6 栈。',
          '在代理内核的 DNS 模块中，应当遵循“国内走加密国内 DoH/DoT、境外走代理隧道或可信加密上游、引导解析用纯 IP”三层分离架构。具体来说，default-nameserver 使用纯 IP 的 223.5.5.5 与 119.29.29.29；proxy-server-nameserver 同样使用国内可靠加密 DNS（用于解析机场节点域名本身，避免节点域名无法解析导致死锁）；nameserver 与 fallback 则通过 respect-rules: true 或 nameserver-policy 精确分离国内与境外域名。',
          '针对 IPv6 泄漏，必须根据你的机场线路能力二选一：如果你的机场节点原生支持 IPv6 出口且你确实需要访问纯 IPv6 资源，则在代理内核中同时开启 ipv6: true、dns.ipv6: true 以及 TUN 的 IPv6 接管；如果你的机场节点仅支持 IPv4（目前绝大多数中转与专线机场的默认情况），最稳妥、最彻底消除泄漏与加载卡顿的做法，是在代理配置里显式设置 dns.ipv6: false，并在本地路由器或网卡属性中关闭非必要的 IPv6 协议栈，彻底杜绝系统走本地 IPv6 绕路直连。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo (Clash.Meta) 防污染、防泄漏标准 DNS 覆写片段',
          code: `dns:
  enable: true
  ipv6: false
  listen: 0.0.0.0:1053
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  # 避免局域网、时间同步、系统连通性检测被 Fake-IP 误伤
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "localhost.ptlogin2.qq.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "captive.apple.com"
    - "time.*.com"
    - "ntp.*.com"
    - "+.pool.ntp.org"
  # 仅填纯 IP，用于引导解析下方 DoH 服务器域名
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  # 专门用于解析机场节点本身域名，防止启动死锁
  proxy-server-nameserver:
    - https://223.5.5.5/dns-query
    - https://120.53.53.53/dns-query
  # 遵循分流规则发起 DNS 查询，杜绝境外域名走国内 DNS 泄漏
  respect-rules: true
  nameserver:
    - https://dns.cloudflare.com/dns-query
    - https://dns.google/dns-query
  nameserver-policy:
    "geosite:cn,private":
      - https://223.5.5.5/dns-query
      - https://120.53.53.53/dns-query`,
        },
      },
      {
        id: 'dns-fix-steps',
        title: '四、DNS 异常五步标准化排查与验证清单',
        body: [
          '当出现无法解析域名、流媒体锁区、或者 DNS 泄漏检测异常时，请严格按以下五个步骤依次执行，每完成一步即验证一次效果，避免无效折腾。',
        ],
        steps: [
          {
            num: '01',
            title: '关闭浏览器安全 DNS 并清除浏览器内置缓存',
            detail:
              '在 Chrome/Edge 的“设置 → 隐私和安全 → 安全”中关闭“使用安全 DNS”；随后在地址栏打开 chrome://net-internals/#dns 点击“Clear host cache”，再打开 chrome://net-internals/#sockets 点击“Flush socket pools”，彻底清除浏览器内部残留的旧解析与半开连接。',
          },
          {
            num: '02',
            title: '核查网卡 DNS 与 IPv6 状态，清除系统缓存',
            detail:
              '确认本机物理网卡 IPv4 DNS 为自动获取或路由器地址（勿在关闭代理时残留 127.0.0.1），如机场不支持 IPv6 出口，临时取消网卡属性中的“Internet 协议版本 6 (TCP/IPv6)”勾选。Windows 执行 ipconfig /flushdns，macOS 执行 sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder。',
          },
          {
            num: '03',
            title: '检查代理内核 DNS 配置与 default-nameserver',
            detail:
              '打开客户端配置文件或全局扩展覆写，确认 dns.enable 为 true、default-nameserver 填写的是国内纯 IP（如 223.5.5.5、119.29.29.29），并且 proxy-server-nameserver 已配置国内加密 DNS，避免节点域名自身无法解析。',
          },
          {
            num: '04',
            title: '验证 Fake-IP 过滤清单与规则协同',
            detail:
              '若开启了 TUN 与 Fake-IP，检查 fake-ip-filter 是否包含 *.lan、*.local、时间服务器及系统连通性检测域名；同时确认 dns.respect-rules: true 与 nameserver-policy 正确区分了国内与境外域名。',
          },
          {
            num: '05',
            title: '执行在线 DNS 泄漏检测与国内 CDN 命中核验',
            detail:
              '访问 dnsleaktest.com 执行 Extended Test，确认返回的 DNS 解析节点全部与当前所选代理节点地区一致（或为 Cloudflare/Google 境外递归节点），绝不出现本地运营商 IP；同时用 nslookup 检查国内视频与网盘域名是否仍能解析到就近的国内 CDN 节点。',
          },
        ],
      },
    ],
    comparisonTable: {
      caption: '代理环境常见 DNS 异常现象、底层成因与对应修复方案',
      headers: ['故障现象', '命令行 / 检测特征', '底层成因', '推荐修复方案'],
      rows: [
        [
          '关闭代理后国内国外网页全部打不开',
          'nslookup 返回 198.18.x.x 或网卡 DNS 停留在 127.0.0.1',
          '客户端异常退出，系统缓存残留 Fake-IP 或网卡 DNS 未恢复',
          '将网卡 DNS 改为自动获取，执行 ipconfig /flushdns（macOS 刷新 mDNSResponder）',
        ],
        [
          '网页报 DNS_PROBE_FINISHED_NXDOMAIN',
          '关闭代理可打开国内站，开代理全站无法解析',
          '浏览器开启了被阻断的 DoH，或内核缺省纯 IP default-nameserver 导致死锁',
          '关闭浏览器安全 DNS；在 YAML 中补齐纯 IP 的 default-nameserver（223.5.5.5）',
        ],
        [
          'DNS 泄漏测试出现本地三大运营商出口',
          'Extended Test 显示本地电信/联通/移动 IPv4 或 IPv6 DNS',
          '未开启 dns.respect-rules、仅开系统代理未接管应用，或本地 IPv6 抢跑泄漏',
          '启用 Fake-IP + TUN 模式，配置 respect-rules: true，并关闭多余 IPv6 或设为 dns.ipv6: false',
        ],
        [
          '开了 TUN 后系统托盘显示“无 Internet 访问”或游戏无法联机',
          'msftncsi.com 或游戏 STUN 域名被解析为 198.18.x.x',
          '系统连通性探测与 STUN 域名被 Fake-IP 接管返回虚拟地址',
          '将 +.msftncsi.com、+.msftconnecttest.com 及对应游戏域名加入 fake-ip-filter',
        ],
        [
          '访问国内大站（淘宝、B站、网盘）速度极慢或绕道海外',
          '国内域名解析结果指向美国/新加坡 IP 而非本地省市 CDN',
          '所有域名均被发往境外 DoH（如 8.8.8.8），丢失国内 EDNS 客户端子网优化',
          '配置 nameserver-policy 让 geosite:cn 走阿里/腾讯国内加密 DNS（223.5.5.5）',
        ],
      ],
    },
    prosCons: {
      pros: [
        '采用 Fake-IP 配合 respect-rules 与 nameserver-policy，可同时实现境外零 DNS 泄漏与国内满速就近 CDN 解析',
        '用纯 IP 引导解析（default-nameserver）搭配加密 DoH/DoT 上游，能彻底绕过运营商明文 UDP 53 劫持与污染',
        '针对非 IPv6 出口机场显式关闭 dns.ipv6，可立竿见影消除大量流媒体锁区与网页半残加载故障',
      ],
      cons: [
        'Fake-IP 对局域网设备、内网域名及部分 P2P/STUN 联机软件存在天然排斥，必须维护好 fake-ip-filter 排除名单',
        '在软路由或客户端异常崩溃时，若系统未及时还原网卡 DNS，容易触发短暂的“关代理后断网”现象',
      ],
    },
    scenarios: [
      {
        title: 'AI 工具或流媒体明明切了日本原生节点，却仍提示“您所在地区不可用”',
        desc: '打开 DNS 泄漏检测发现页面同时出现了本地运营商的 IPv6 DNS 地址。这是因为系统优先走本地 IPv6 完成了域名解析并泄露了真实位置。在配置中关闭 dns.ipv6 并在网卡停用 IPv6 后，清除浏览器缓存重新访问即可正常解锁。',
      },
      {
        title: '电脑休眠唤醒后微信、浏览器全部打不开，重启代理软件才恢复',
        desc: '休眠前客户端处于 TUN + Fake-IP 模式，系统挂起期间虚拟网卡断开但 DNS 缓存里仍保留着 198.18.x.x。通过刷新系统 DNS 缓存或更新客户端服务模式（Service Mode）即可避免唤醒断网。',
      },
      {
        title: '开启代理后访问 GitHub 报证书错误或连接被重置',
        desc: '订阅自带的配置文件未开启内置 DNS 或使用了明文 8.8.8.8，导致本地解析结果遭遇 UDP 53 污染。启用内核 dns.enable: true 并改用加密 DoH 上游与 Fake-IP 模式后，证书报错立即消失。',
      },
    ],
    relatedFaqIds: ['faq-78', 'faq-77', 'faq-52'],
    relatedArticleUrls: [
      { label: 'DNS 泄漏与节点延迟诊断工具与解读指南', href: '/diagnostics/dns-leak-and-latency/' },
      { label: '代理连接成功但网页打不开怎么办？端口与安全 DNS 冲突', href: '/knowledge/troubleshooting/connected-but-no-internet/' },
      { label: 'TUN 模式与系统代理有什么区别？何时必须开 TUN', href: '/knowledge/subscribe/tun-mode-vs-system-proxy/' },
      { label: '客户端配置错误如何恢复？YAML 校验与覆写回滚', href: '/knowledge/troubleshooting/restore-client-config-error/' },
    ],
    sources: [
      'RFC 2544 Benchmarking Methodology for Network Interconnect Devices (198.18.0.0/15)',
      'RFC 8484 DNS Queries over HTTPS (DoH)',
      'Mihomo (Clash.Meta) Official DNS & Fake-IP Documentation',
      'sing-box DNS Routing & FakeIP Architecture Reference',
    ],
  },
  {
    slug: 'slow-node-speed-diagnosis',
    categorySlug: 'troubleshooting',
    url: '/knowledge/troubleshooting/slow-node-speed-diagnosis/',
    code: 'KB-T08',
    categoryName: '故障排查',
    title: '节点速度慢如何判断原因？单线程限速、晚高峰拥塞与本地带宽瓶颈区分',
    seoTitle: '节点速度慢如何判断原因？单线程限速、晚高峰拥塞与本地瓶颈排查指南 | 机场SSR',
    metaDescription:
      '系统教你在 5 分钟内判断机场节点变慢的真实原因：区分客户端/服务端单线程限速、20:00-23:00晚高峰跨境拥塞、丢包导致的TCP降窗，还是本地Wi-Fi与宽带瓶颈。',
    subtitle:
      '测速能跑满 300Mbps，看 4K 视频或下载文件却只有 1MB/s？本文通过单线程对照、时段采样、丢包诊断与本地硬件核查四步拆解慢速根因。',
    primaryKeyword: '节点速度慢原因',
    secondaryKeywords: [
      '机场节点速度慢怎么排查',
      '单线程与多线程测速区别',
      '晚高峰节点卡顿原因',
      '本地宽带与机场限速区分',
      '丢包率导致带宽下降',
    ],
    searchIntent: '性能诊断与原因归类',
    updatedAt: '2026-04-15',
    readTime: '12 分钟',
    author: '机场SSR 技术编辑部',
    layoutKind: 'troubleshooting',
    entities: [
      { label: '四大慢速源头', value: '本地接入瓶颈、单线程套餐/QoS限速、晚高峰线路拥塞、高RTT与丢包降窗' },
      { label: '核心对照方法', value: '直连基准测速 vs 代理单线程测速 vs 代理多线程测速 vs 非高峰时段对照' },
      { label: '关键网络指标', value: 'RTT 往返延迟、丢包率（Packet Loss）、BDP 带宽时延积、单连接吞吐' },
      { label: '常见诊断工具', value: 'Speedtest Single/Multi、Cloudflare Speed、curl -w、ping / pathping / mtr' },
    ],
    sections: [
      {
        id: 'why-speed-perception-misleads',
        title: '一、为什么“感觉节点很慢”常常找错方向？先做三组基准对照',
        body: [
          '当用户抱怨“机场节点太慢、看 YouTube 卡成幻灯片、下载 GitHub 只有几百 KB/s”时，真实原因往往分布在整个端到端链路的四个完全不同的区间：第一段是你家里的路由器、Wi-Fi 频段、网线协商速率与设备 CPU 解密性能；第二段是本地宽带运营商到机场中转入口（或直连落地机）的跨省/国际骨干链路；第三段是机场服务商对套餐设置的单连接/总带宽限速、晚高峰超售拥塞；第四段则是目标网站本身（如冷门网盘、远端源站）的限速。',
          '只看代理客户端里的“延迟测试（URL-Test）”数字根本无法判断带宽快慢。很多线路在 21:00 晚高峰时 Ping 值依然只有 45ms，但入口带宽已被上千名用户打满，丢包率飙升到 5% 以上，TCP 协议会立刻触发拥塞控制将发送窗口压缩到极低水平，实际下载速度跌至不到 2Mbps。相反，一条延迟 180ms 的美西优质专线如果零丢包且带宽充裕，单线程依然能稳定跑出 100Mbps 以上，看 4K 视频丝滑流畅。',
          '因此，判断节点慢的科学入口不是反复换节点，而是做“三组控制变量对照”：直连本地测速对照（排本地瓶颈）、单线程与多线程测速对照（排单连接限速与高丢包）、白天平峰与晚高峰同节点对照（排运营商与机场晚高峰超售）。',
        ],
        subsections: [
          {
            id: 'single-vs-multi-thread',
            title: '单线程测速与多线程测速的决定性差异',
            body: [
              '大多数人习惯打开 Speedtest 点一下“开始”，默认的 Multi（多线程）模式会同时建立 8 到 16 条并发 TCP 连接，把所有连接的吞吐量加总后给你看一个漂亮的“350 Mbps”峰值。但你在真实场景中看视频、刷网页、执行 git clone、下载安装包或拉取 Docker 镜像时，绝大多数请求都是“单线程（单 TCP 连接）”完成的。',
              '如果你把 Speedtest 切换成 Single（单线程）模式，或者打开 speed.cloudflare.com 观察单连接下载速度，就会立刻看到真相：若多线程能跑 300Mbps、单线程却被死死锁在 20Mbps 甚至 5Mbps，说明链路存在三类问题之一——要么是机场节点对单连接做了限速或存在较高丢包率（1% 的丢包在 150ms 延迟下就能把单条 TCP 吞吐打掉 70% 以上），要么是运营商针对大流量单流触发了 QoS 限速，要么是代理协议在弱网下没有启用抗丢包机制。',
            ],
          },
          {
            id: 'local-bottleneck-blindspot',
            title: '最常被忽视的“伪节点慢”：本地 Wi-Fi、软路由性能与宽带降级',
            body: [
              '在怀疑机场之前，必须先排除本地接入层瓶颈。排查过大量案例后我们发现，至少有三成“节点突然变慢”其实出在用户自家环境：例如笔记本自动连上了穿墙后的 2.4GHz Wi-Fi（实际物理吞吐仅 30-50Mbps 且干扰严重）；百兆老网线或劣质面板导致网口协商退化为 100Mbps Full Duplex；或者在低性能硬路由（如老旧 MT7621 芯片）上直接跑 OpenWrt 代理，单核 CPU 在执行 AES-256-GCM 或 ChaCha20 加解密时早已 100% 满载，哪怕给你千兆专线也只能跑出 40Mbps。',
              '此外，部分地区家庭宽带在检测到持续加密上传或触发 PCDN 误判后，会被运营商静默限速（尤其是上行被压到 1-5Mbps，导致 TCP ACK 确认包回传堵塞，进而拖垮下行速度）。只需彻底关闭代理，先测一次本机直连本地电信/联通/移动测速点的上下行与抖动，就能一秒验证本地底座是否健康。',
            ],
          },
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows PowerShell 分段测速：对比单连接代理吞吐与本地链路丢包',
          code: `# 1. 检查当前网卡物理协商速率（确认未退化到 100Mbps 或低速 2.4G Wi-Fi）
Get-NetAdapter | Where-Object Status -eq "Up" |
  Select-Object Name, InterfaceDescription, LinkSpeed

# 2. 通过本地代理端口执行 Cloudflare 25MB 单线程下载测速，精确输出速度与握手耗时
curl.exe -x http://127.0.0.1:7897 -o NUL -s -w "DNS:%{time_namelookup}s | Connect:%{time_connect}s | TLS:%{time_appconnect}s | TTFB:%{time_starttransfer}s | Speed:%{speed_download} B/s\n" "https://speed.cloudflare.com/__down?bytes=25000000"

# 3. 直连测试本地到国内骨干 DNS 的连续 30 次 Ping，排除自家 Wi-Fi 丢包抖动
ping -n 30 223.5.5.5`,
        },
      },
      {
        id: 'peak-hour-and-qos',
        title: '二、晚高峰拥塞 vs 套餐限速：从时间曲线与曲线形态一眼分辨',
        body: [
          '当本地底座确认健康后，接下来要区分的是“机场固定限速（套餐/节点限速）”还是“晚高峰动态拥塞（线路超售或国际出口堵车）”。这两者在测速曲线与时间分布上有截然不同的指纹特征，不需要靠猜。',
          '如果属于套餐限速或服务端单流限速，你会观察到“刀切般的平直天花板”：无论凌晨 3 点、上午 10 点还是晚上 9 点，单线程或总速度都会迅速爬升到一个非常规整的整数值（例如精准稳定在 50Mbps、100Mbps 或 200Mbps，即 6.25MB/s、12.5MB/s、25MB/s），并且几乎没有剧烈波动，也没有丢包断流。这种现象属于服务商按套餐等级做的显式限速（常见于低价入门套餐），不属于故障，只能通过升级套餐或更换不限速服务商解决。',
          '相反，如果属于晚高峰拥塞，速度曲线会呈现典型的“锯齿状断崖与时段周期性”：上午 9:00 至下午 17:00 速度极快、曲线平稳；一到每天 20:00 至 23:30，同一节点的延迟瞬间拉高 30ms 至 150ms，下载速度在 1Mbps 到 30Mbps 之间剧烈跳动，看视频频繁降画质到 480P 甚至转圈缓冲，而到了凌晨 1:00 之后又奇迹般恢复满速。',
        ],
        subsections: [
          {
            id: 'direct-vs-relay-congestion',
            title: '公网直连晚高峰堵车与专线机场超售的区别',
            body: [
              '晚高峰拥塞又细分为两种截然不同的成因。第一种是“公网国际出口拥塞”，常见于使用普通 163 骨干网、普通 4837 或廉价境外 VPS 直连的机场。晚上 8 点后全国国际出口链路饱和，数据包在跨境跳点大量丢包，此时你会发现该机场的香港、日本、新加坡、美国所有直连节点几乎同时瘫痪，切换不同落地国家也无济于事。',
              '第二种则是“中转/专线入口带宽超售或单台落地机被打满”。即便机场宣传使用了 IEPL/IPLC 专线或 BGP 中转，但如果商家把 1Gbps 的专线卖给了 5000 名重度视频用户，或者某台热门日本/香港落地机被同车用户疯狂跑 BT、批量拉取大模型权重占满网卡，晚高峰依然会剧烈减速。区分两者的诀窍是：在晚高峰测试同一机场的“冷门地区节点”（例如台湾、韩国、德国、英国或标记为低峰/高倍率的专线节点）。如果冷门节点依然满速，说明是热门落地机负载过高，手动换冷门节点即可立刻满血复活；如果全线所有节点（包括冷门欧洲节点）同时卡成龟速，则是入口总带宽严重超售或你本地宽带跨省路由拥堵。',
            ],
          },
          {
            id: 'protocol-and-udp-qos',
            title: '运营商 UDP QoS 限速与协议选型影响',
            body: [
              '近年来不少地区运营商在晚高峰对 UDP 流量实施严厉的限速甚至随机丢包（UDP QoS），导致基于 QUIC 的 Hysteria2、TUIC 等协议在白天能跑满千兆，晚上却突然掉速甚至频繁断连。如果你在晚高峰发现 Hysteria2 节点比同机房的 Shadowsocks、Trojan 或 VLESS+REALITY 节点还要慢得多，或者完全无速度，十有八九触发了本地宽带的 UDP QoS。此时不要死磕 UDP 协议，切换回基于 TCP 的 TLS/REALITY/Shadowsocks 节点往往能立刻恢复稳定吞吐。',
            ],
          },
        ],
        callout: {
          type: 'warning',
          title: '警惕客户端“自动选择（URL-Test）”选出高延迟低速节点',
          text: '很多用户习惯把节点组常驻在“自动选择”模式，但 URL-Test 仅依据单次 HTTP 204 握手延迟排序，完全不衡量带宽与拥塞程度。一个带宽已打满但响应还算快的香港节点，往往会被自动选择优先命中，把你锁死在拥堵节点上。晚高峰卡顿时，务必手动切换并对比 2-3 个不同入口或不同地区的节点。',
        },
      },
      {
        id: 'tcp-physics-and-client-tuning',
        title: '三、隐蔽减速元凶：高丢包降窗、远端源站限制与客户端配置拖累',
        body: [
          '除了本地瓶颈、固定限速与晚高峰拥塞，还有三类技术因素常常让用户在测速正常的情况下依然觉得“实际用起来很慢”。',
          '第一类是跨洋高 RTT 叠加轻微丢包引发的 TCP 吞吐雪崩。根据 TCP 带宽时延积与 Mathis 公式，在 180ms 延迟的美西链路上，哪怕只有 1% 的随机丢包，传统拥塞控制算法的单流理论上限就会被压制在几 Mbps 左右。这也是为什么很多人测香港节点（35ms）能跑 300Mbps，而换到美西节点（180ms）后单线程下载直接腰斩。对于远距离高延迟节点，尽量使用多线程下载器（如 aria2、IDM）或选择已开启 BBR 拥塞控制与专线接入的近邻地区节点（香港、日本、新加坡、台湾）。',
          '第二类是目标网站自身限速或 CDN 调度错误。例如你在新加坡节点去下载托管在欧洲的小众网盘文件，或者因为 DNS 配置失误导致访问 YouTube、Steam、GitHub Releases 时被调度到了跨洲冷门边缘节点，速度自然只有几百 KB/s。此时用 Speedtest 测节点本身速度极快，唯独特定站点慢，说明锅不在机场，而在目标源站或你的 DNS 解析落点。',
          '第三类是本地客户端自身开销。在部分 Windows 电脑上，开启 TUN 模式后若系统网卡开启了过激的硬件校验卸载，或者杀毒软件（如 Windows Defender 实时防护、第三方火绒/卡巴斯基流量扫描）正在逐包扫描代理内核进程，会导致高速下载时 CPU 飙升、速度卡死在 20-30Mbps。将代理客户端目录加入杀毒软件排除项，并测试“系统代理”与“TUN 模式”的速度差，就能快速验证是否存在本地软件拖累。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'macOS / Linux 排查单线程速度、TLS 握手耗时与节点路由跳点',
          code: `# 1. 分别测试“直连国内”与“走代理”的单连接下载速率
curl -o /dev/null -s -w "Proxy Speed: %{speed_download} B/s | TTFB: %{time_starttransfer}s\n" \
  -x http://127.0.0.1:7897 "https://speed.cloudflare.com/__down?bytes=25000000"

# 2. 如果客户端支持 SOCKS5，对比系统代理端口与直连延迟波动
# 连续 5 次探测 TTFB（首字节响应时间），观察晚高峰抖动是否剧烈
for i in 1 2 3 4 5; do
  curl -o /dev/null -s -w "Run $i -> Connect: %{time_connect}s | TTFB: %{time_starttransfer}s\n" \
    -x http://127.0.0.1:7897 https://www.google.com/generate_204
done`,
        },
      },
      {
        id: 'five-step-diagnosis',
        title: '四、五步定位节点慢速真凶的标准作业流程',
        body: [
          '遇到速度不如预期时，按下面五个步骤逐项排除，5 分钟内就能拿到有理有据的结论，知道究竟该调路由器、换协议、换节点，还是该换机场。',
        ],
        steps: [
          {
            num: '01',
            title: '关闭代理做本地宽带基准测试',
            detail:
              '彻底退出代理客户端，用 Speedtest 选择本地省市运营商服务器测一次上下行与抖动，并检查网卡物理连接速率（确认 5GHz Wi-Fi 或千兆有线）。若直连都达不到宽带标称的 80% 或上行不足 10Mbps，优先重启光猫/路由器并排查自家内网。',
          },
          {
            num: '02',
            title: '分别跑单线程（Single）与多线程（Multi）代理测速',
            detail:
              '开启代理后，在同一测速节点上先后执行 Multi 与 Single 测速。若 Multi 极快（>200Mbps）而 Single 极慢（<15Mbps），说明不是总带宽不足，而是单连接限速、高延迟叠加丢包，或存在 UDP QoS。',
          },
          {
            num: '03',
            title: '横向切换冷门地区节点与 TCP/UDP 不同协议',
            detail:
              '保持在当前时段，手动切换到同一机场的冷门地区节点（如新加坡、台湾、英国）以及不同协议节点（将 Hysteria2 换为 Shadowsocks/VLESS/Trojan）。若冷门节点或 TCP 节点瞬间满速，说明是原热门节点过载或触发了本地 UDP QoS。',
          },
          {
            num: '04',
            title: '对比“系统代理”与“TUN 模式”并排查本地 CPU 占用',
            detail:
              '在高速下载时打开任务管理器或活动监视器，观察 mihomo/xray 进程与杀毒软件的 CPU 占用。若软路由或电脑 CPU 跑满，或关闭 TUN 改用系统代理后速度翻倍，说明瓶颈在本地加解密性能或安全软件流量扫描。',
          },
          {
            num: '05',
            title: '留存平峰（上午）与晚高峰（21:00）两次对比数据',
            detail:
              '在次日上午 10:00 对同一节点复测单线程速度。若上午跑满 300Mbps、晚上 21:00 跌破 10Mbps 且全线冷门节点同步暴跌，则可实锤该机场线路存在晚高峰严重拥塞或入口超售，建议更换带稳定专线/BGP 冗余的服务商。',
          },
        ],
      },
    ],
    comparisonTable: {
      caption: '节点速度慢常见现象与四大根因精准鉴别对照表',
      headers: ['测速与使用表现', '单线程 vs 多线程特征', '时段规律', '真实根因与解决方向'],
      rows: [
        [
          '无论何时测速都卡在一个规整整数（如 50/100Mbps）',
          '多线程封顶于固定值，曲线笔直无锯齿',
          '全天 24 小时完全一致',
          '套餐明确限速或节点端口限速；需升级不限速套餐或切换无上限节点',
        ],
        [
          '白天看 4K 秒开，晚上 8-11 点卡成 480P',
          '晚间单线程暴跌且曲线呈剧烈锯齿状',
          '仅 20:00-23:30 严重恶化，凌晨恢复',
          '晚高峰公网拥塞或机场入口超售；先换冷门地区/专线节点，全线卡顿则换机场',
        ],
        [
          'Speedtest 多线程 300Mbps，浏览器单文件下载只有 1MB/s',
          'Multi 极高，Single 极低（差距超 5 倍）',
          '美西/欧洲等高延迟节点尤甚',
          '跨洋高 RTT 叠加丢包触发 TCP 降窗，或单流 QoS；换近邻港日新节点或改多线程下载',
        ],
        [
          'Hysteria2 / TUIC 极慢或断流，同机场 SS/Trojan 正常',
          'UDP 协议节点吞吐归零或剧烈抖动',
          '晚高峰或跨省联通/移动宽带频发',
          '本地运营商实施了 UDP QoS 限速；改用 TCP 协议节点（VLESS/Trojan/SS）',
        ],
        [
          '所有节点上限都卡在 30-60Mbps，软路由或电脑风扇狂转',
          '本地直连正常，开代理全节点同天花板',
          '全天一致，且代理进程 CPU 接近 100%',
          '本地硬件加解密瓶颈（低配硬路由）或杀毒软件逐包扫描；换高性能设备或加白名单',
        ],
        [
          'Speedtest 代理测速很快，仅某个网站/网盘下载极慢',
          '测速站 Single 正常，特定目标站慢',
          '与节点地区匹配度高度相关',
          '目标源站自身限速或 DNS 解析命中远端 CDN；检查 DNS 分流并就近切换同区节点',
        ],
      ],
    },
    prosCons: {
      pros: [
        '通过“本地直连 → 单/多线程对照 → 冷门节点横向对比 → 平峰/晚高峰纵向对比”四步法，可 100% 避免冤枉好节点或盲目升级宽带',
        '用 curl 精确输出 TTFB 与单连接字节速率，能剥离测速网站多线程注水，还原最真实的网页与视频体验',
        '识别 UDP QoS 与软路由 CPU 瓶颈后，往往无需花钱换机场，仅调整协议或运行终端即可让速度翻倍',
      ],
      cons: [
        '晚高峰运营商跨省路由抖动具有地区差异性，同一家机场在不同省份的电信、联通、移动宽带上表现可能完全不同',
        '频繁跑大流量测速文件（如数百 MB 的下载测速）会快速消耗高倍率节点配额，诊断时建议控制在 25MB 单次采样以内',
      ],
    },
    scenarios: [
      {
        title: 'YouTube 4K 视频白天丝滑，晚上 9 点频繁缓冲降画质',
        desc: '按流程在晚上 9 点分别测试香港热门节点与台湾/新加坡冷门节点，发现香港节点单线程仅 4Mbps，而同机场新加坡节点单线程高达 120Mbps。说明是香港热门落地机晚间拥塞，将流媒体策略组手动切至新加坡或日本冷门节点即刻恢复 4K 秒开。',
      },
      {
        title: '家里办了千兆宽带，软路由开代理后全屋设备测速最高只有 70Mbps',
        desc: '电脑直连光猫测速 930Mbps，经软路由代理后始终卡在 70Mbps，SSH 登录软路由执行 top 发现 mihomo 进程单核 CPU 飙升至 98%。证实是老旧 ARM/MIPS 路由器算力瓶颈，改由电脑客户端直接运行代理后速度立刻跃升至 650Mbps。',
      },
      {
        title: '从某高速 Hysteria2 节点下载大型开源模型权重突然跌到 200KB/s',
        desc: '持续高带宽 UDP 流量触发了本地宽带的动态 UDP QoS 惩罚机制。切换为同一机场的 VLESS + REALITY（TCP）专线节点后，单连接恢复稳定 28MB/s，未再出现断崖式掉速。',
      },
    ],
    relatedFaqIds: ['faq-80', 'faq-74', 'faq-73'],
    relatedArticleUrls: [
      { label: '延迟、带宽与丢包率的关系：为什么低延迟也会卡顿', href: '/knowledge/network/latency-vs-bandwidth/' },
      { label: 'DNS 异常如何排查？避免解析错误导致的 CDN 绕路降速', href: '/knowledge/troubleshooting/dns-error-troubleshooting/' },
      { label: '机场流量异常消耗排查：测速与高倍率节点注意要点', href: '/knowledge/troubleshooting/abnormal-traffic-usage/' },
      { label: 'DNS 泄漏与节点延迟在线诊断参考', href: '/diagnostics/dns-leak-and-latency/' },
    ],
    sources: [
      'Cloudflare Speed Test & Single-Connection Throughput Methodology',
      'Mathis TCP Throughput Equation & BDP Network Engineering Principles',
      'IETF RFC 9000 QUIC Transport Protocol & ISP UDP Shaping Studies',
      'Mihomo Core Benchmark & Hardware Crypto Offload Guidelines',
    ],
  },
  {
    slug: 'restore-client-config-error',
    categorySlug: 'troubleshooting',
    url: '/knowledge/troubleshooting/restore-client-config-error/',
    code: 'KB-T09',
    categoryName: '故障排查',
    title: '客户端配置错误如何恢复？YAML 语法校验、覆写回滚与干净重装步骤',
    seoTitle: '客户端配置错误如何恢复？YAML校验、覆写回滚与Clash Verge Rev干净重装 | 机场SSR',
    metaDescription:
      '解决 Clash Verge Rev、Mihomo、v2rayN 因 YAML 语法错误、全局覆写脚本崩溃、规则集损坏或内核启动失败导致的报错，提供 mihomo -t 校验、覆写回滚与彻底干净重装教程。',
    subtitle:
      '改完规则或导入订阅后客户端红字报错、内核起不来、配置切不回去，甚至卸了重装依然报错？本文教你按“校验 → 回滚 → 清缓存 → 干净重装”四步无损恢复。',
    primaryKeyword: '客户端配置错误如何恢复',
    secondaryKeywords: [
      'YAML 语法错误校验',
      'Clash Verge Rev 覆写回滚',
      'Mihomo 内核启动失败恢复',
      '代理客户端干净重装步骤',
      'yaml unmarshal errors 修复',
    ],
    searchIntent: '故障恢复与配置排错',
    updatedAt: '2026-04-15',
    readTime: '12 分钟',
    author: '机场SSR 技术编辑部',
    layoutKind: 'troubleshooting',
    entities: [
      { label: '高频核心报错', value: 'yaml: line X / unmarshal errors / proxy group not found / rule-provider failed' },
      { label: '核心校验命令', value: 'mihomo -t -f config.yaml（离线语法与引用完整性检测）' },
      { label: '关键数据目录', value: '%APPDATA%\\io.github.clash-verge-rev.clash-verge-rev（Win）' },
      { label: '恢复四级阶梯', value: '停用全局覆写 → 校验修复 YAML → 清理规则/Geo 缓存 → 卸载服务并干净重装' },
    ],
    sections: [
      {
        id: 'why-reinstall-fails',
        title: '一、为什么直接卸载重装经常治不好客户端配置报错？',
        body: [
          '当代理客户端（尤其是 Clash Verge Rev、Mihomo Party、sing-box 图形前端等）突然弹出“内核启动失败”、“yaml: line XX: found character that cannot start any token”或者“Proxy group not found”时，很多用户的第一反应是卸载软件再重新安装。但装完打开一看，原来的报错丝毫未变，甚至所有订阅都没法正常切换。',
          '根本原因在于现代跨平台客户端（Tauri / Electron 架构）严格遵循“程序本体与用户数据分离”原则。常规卸载程序只会删掉 Program Files 或 /Applications 里的可执行文件，而把真正导致崩溃的配置文件、损坏的全局扩展覆写（Merge / Script）、残缺的 GeoIP/GeoSite 数据库、订阅 YAML 缓存以及系统级后台服务（Service Mode）原封不动地留在了用户数据目录中。重装后的新程序一启动，照单全收读入旧的错误配置，自然原地复发。',
          '因此，恢复配置错误必须按“从轻到重、先保数据再清残留”的四级阶梯推进：第一级是回滚最近修改的全局覆写与规则脚本；第二级是用内核自带的校验模式定位具体哪一行 YAML 语法或引用损坏；第三级是清理损坏的 Geo 数据库与规则集缓存；只有在配置目录彻底损坏或服务模式卡死时，才执行第四级的彻底干净重装。',
        ],
        subsections: [
          {
            id: 'read-error-message-first',
            title: '三类高频配置报错的精确含义拆解',
            body: [
              '第一类是 YAML 缩进与字符语法报错，典型日志为 yaml: line 42: did not find expected key 或 found tab character that violates indentation。YAML 格式对缩进极其严苛：严禁使用 Tab 制表符，只能用半角空格；冒号后面必须紧跟一个空格；包含冒号、星号或特殊符号的密码/域名必须用英文双引号或单引号包裹；且中文输入法误打出的全角冒号（：）和全角破折号会直接让解析器崩盘。',
              '第二类是逻辑引用断裂报错，典型日志为 proxy-group [XXX] not found 或 rule-provider [YYY] not found。这通常发生在用户套用了网上的“全局扩展覆写（Merge / JavaScript Script）”模板，而该模板里硬编码的策略组名称（例如“节点选择”或“Proxy”）与当前机场订阅下发的策略组名称对不上，或者订阅更新后机场删掉了某个旧分组，导致规则指向了不存在的出口。',
              '第三类是字段不兼容或外部资源下载残缺，典型日志为 unsupported proxy type: hysteria2 或 load mmdb/geosite error。前者是因为使用了过旧的 Clash Premium/原版内核去加载包含 VLESS+REALITY、Hysteria2、AnyTLS 等新协议的订阅，只需在客户端设置中切换至 Mihomo（Clash.Meta）内核即可解决；后者则是因为网络波动导致 Country.mmdb、geosite.dat 或远程 rule-provider 文件只下了一半（常见 0 字节或 HTML 报错页），内核加载校验失败后直接拒绝启动。',
            ],
          },
          {
            id: 'backup-before-touch',
            title: '动手修复前必做的一步：备份订阅链接与个人规则',
            body: [
              '在清理任何配置目录之前，务必先从客户端的“订阅”页面右键复制出你正在使用的机场原始订阅链接（或登录机场官网确认能重新获取），并把你自己手写过的自定义分流规则、全局扩展脚本另存为纯文本备份到桌面。这样即便后续选择彻底清空数据目录干净重装，也只需 30 秒就能把全部节点无损导回。',
            ],
          },
        ],
      },
      {
        id: 'yaml-validation-and-override-rollback',
        title: '二、YAML 语法离线校验与全局覆写（Merge / Script）回滚',
        body: [
          '在 Clash Verge Rev 等客户端中，80% 以上的“改完就报错”都不是机场原始订阅坏了，而是用户添加的“全局扩展配置（Merge）”或“全局扩展脚本（Script）”写错了语法、改坏了关键字段，或者与新版 Mihomo 内核参数冲突。',
          '最快的验证方式是“剥离覆写，裸跑原订阅”：进入客户端的“订阅（Profiles）”页面，右键全局扩展配置（Merge）与全局扩展脚本（Script），先将其内容全部清空或取消关联；如果某个具体订阅单独绑定了局部覆写（Edit Rules / Edit Merge / Edit Script），一并临时清空。保存后重新点击激活原始订阅，如果此时内核瞬间变绿、代理恢复正常，就证明机场订阅本身完好无损，病根全在覆写代码里。',
          '对于需要自己维护自定义 YAML 配置的进阶用户，千万不要靠肉眼逐行找错，直接使用 Mihomo 内核自带的 -t（Test）参数进行离线语法与逻辑校验。它能在 1 秒内把精确到行号的语法错误、非法字段、缺失策略组或损坏的规则集全部打印在终端里，比图形界面的简略弹窗信息详细十倍。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows PowerShell 使用 Mihomo 内核离线校验 YAML 配置与备份数据目录',
          code: `# 1. 备份 Clash Verge Rev 完整配置目录到桌面（防止误操作丢失订阅与脚本）
$DataDir = "$env:APPDATA\\io.github.clash-verge-rev.clash-verge-rev"
Copy-Item -Path $DataDir -Destination "$env:USERPROFILE\\Desktop\\clash-verge-backup" -Recurse -Force

# 2. 使用客户端内置的 Mihomo 内核离线测试配置文件语法与策略组引用完整性
# 若安装路径不同，请将 clash-verge-rev 安装目录替换为实际路径
& "C:\\Program Files\\Clash Verge\\verge-mihomo.exe" -t -d $DataDir -f "$DataDir\\clash-verge.yaml"

# 3. 检查数据目录下是否存在 0 字节的损坏 Geo 数据库或规则缓存
Get-ChildItem -Path $DataDir -Include "*.mmdb","*.dat","*.mrs" -Recurse |
  Select-Object Name, Length, LastWriteTime`,
        },
        callout: {
          type: 'tip',
          title: '最常见的三处隐蔽 YAML 雷区',
          text: '排查自定义规则或 Merge 配置时，重点盯紧三个位置：① 缩进混入了 Tab 键（在 VS Code 右下角可一键将缩进转换为 2 空格）；② 节点密码、UUID 或包含 * 与 + 的域名（如 +.google.com）未加引号，被解析器误认为 YAML 锚点或运算符；③ 同一层级下写了两个重复的 dns: 或 rules: 顶级键，导致前者被静默覆盖或报重复键错误。',
        },
      },
      {
        id: 'corrupted-cache-and-service-fix',
        title: '三、修复损坏的 Geo 数据库、规则集缓存与 Service Mode 服务卡死',
        body: [
          '如果你已经清空了所有覆写脚本、也确认订阅 YAML 语法无误，但客户端启动时仍然报错，或者日志里反复出现 load geosite/geoip failed、rule-provider update failed、failed to start core 等字样，那么故障极有可能出在“损坏的本地缓存文件”或“卡死的系统后台服务”。',
          '第一类是 GeoIP（Country.mmdb / geoip.dat）与 GeoSite（geosite.dat）文件损坏。当客户端在无代理状态下首次自动更新地理数据库时，GitHub Releases 在国内经常下载中断，结果在配置目录里留下一个只有几 KB 的残缺文件或 404 网页文本。此后每次启动内核都会因为校验该文件失败而直接退出。解决方法是退出客户端，删除数据目录中的 Country.mmdb、geoip.dat、geosite.dat 与 ruleset 缓存文件夹，然后重新拉取完整文件，或直接从官方 Release 离线下载后覆盖放回目录。',
          '第二类是 Windows/macOS 上的“服务模式（Service Mode）”异常。Clash Verge Rev 等客户端为了免 UAC 弹窗运行 TUN 模式，会安装一个常驻系统服务（如 clash_verge_service）。在软件跨大版本升级、异常断电或被杀毒软件拦截后，旧版服务与新版主程序版本不匹配，就会导致主界面连不上内核 IPC 管道，表现为无论切什么配置都报错或端口始终未监听。此时必须在软件设置中先点击“卸载服务（Uninstall Service）”，彻底退出客户端后重新安装匹配版本的服务。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'macOS 排查配置目录、离线校验 YAML 与清理残缺 Geo 缓存',
          code: `# 1. 备份 Clash Verge Rev 用户数据目录
DATA_DIR="$HOME/Library/Application Support/io.github.clash-verge-rev.clash-verge-rev"
cp -R "$DATA_DIR" "$HOME/Desktop/clash-verge-backup"

# 2. 离线校验当前生成的最终配置文件 clash-verge.yaml
"/Applications/Clash Verge.app/Contents/MacOS/verge-mihomo" -t -d "$DATA_DIR" -f "$DATA_DIR/clash-verge.yaml"

# 3. 查看 Geo 数据库文件大小（正常应为数 MB，若仅几 KB 则说明已损坏）
ls -lh "$DATA_DIR"/*.mmdb "$DATA_DIR"/*.dat 2>/dev/null

# 4. 核对后台是否残留卡死的内核进程
pgrep -fl "mihomo|clash"`,
        },
      },
      {
        id: 'clean-reinstall-procedure',
        title: '四、标准五步恢复与“彻底干净重装”操作手册',
        body: [
          '当常规排错耗时超过 10 分钟、配置目录已被多次覆写改得面目全非，或者客户端界面白屏、无法打开设置页时，最省心的方案是执行一次真正意义上的“彻底干净重装”。请严格按以下五步执行，确保不留任何旧配置、旧服务或旧注册表代理残留。',
        ],
        steps: [
          {
            num: '01',
            title: '关闭代理开关、卸载服务模式并备份订阅链接',
            detail:
              '若客户端仍能打开，先关闭“系统代理”和“TUN 模式”，在设置里点击“卸载服务（Service Mode）”，并提前复制保存你的机场订阅链接和个人规则脚本。随后右键系统托盘彻底退出客户端。',
          },
          {
            num: '02',
            title: '终止所有残留内核进程并还原系统代理表',
            detail:
              '打开任务管理器（Windows）或活动监视器（macOS），确认已结束 clash-verge、verge-mihomo、mihomo、xray、sing-box 等全部相关进程。检查系统网络设置，确保手动代理与 PAC 脚本均已关闭，网卡 DNS 为自动获取。',
          },
          {
            num: '03',
            title: '卸载主程序并手动删除残留用户数据目录',
            detail:
              '通过系统“应用和功能”卸载客户端主程序（macOS 将 .app 移入废纸篓）。紧接着手动删除残留数据目录：Windows 删除 %APPDATA%\\io.github.clash-verge-rev.clash-verge-rev（或对应客户端的 %LOCALAPPDATA% 目录）；macOS 删除 ~/Library/Application Support/io.github.clash-verge-rev.clash-verge-rev 及 ~/Library/Caches/ 下同名缓存目录。',
          },
          {
            num: '04',
            title: '从官方 GitHub Release 下载最新稳定版重新安装',
            detail:
              '切勿从不明第三方下载站获取安装包（极易捆绑恶意修改版）。前往项目官方 GitHub Releases 下载与本机架构匹配的安装包（Windows x64 / ARM64，macOS Apple Silicon / Intel）完成安装，首次启动确认内核状态为绿色正常。',
          },
          {
            num: '05',
            title: '先导入原始订阅验证连通，再分批恢复自定义覆写',
            detail:
              '重新导入机场原始订阅链接，不加任何第三方 Merge/Script 覆写，先测试节点连通与网页访问。确认基础环境 100% 正常后，如有需要再逐段加回个人分流规则，每加一段就用校验或重启验证一次，避免旧错复发。',
          },
        ],
        callout: {
          type: 'warning',
          title: '务必校验官方安装包并妥善保管本地配置备份',
          text: '配置文件（尤其是包含节点密码、UUID 与订阅 Token 的 YAML 文件）等同于你的机场账号钥匙。排查报错时如果需要向他人或社区求助，务必先抹除订阅 URL 中的 token 参数以及 proxies 列表里的 server、password、uuid 字段，切勿直接把完整 YAML 截图或发到公开群组。',
        },
      },
    ],
    comparisonTable: {
      caption: '客户端配置报错常见日志、根因定位与最快恢复路径对照表',
      headers: ['典型报错信息 / 症状', '根本原因', '最快无损修复动作', '是否需要干净重装'],
      rows: [
        [
          'yaml: line XX: found tab character / did not find expected key',
          'YAML 缩进混用 Tab、少空格、全角符号或特殊字符未加引号',
          '用 mihomo -t 定位行号，改用 2 空格缩进并补齐引号',
          '不需要，直接修复对应行即可',
        ],
        [
          'proxy group [XXX] not found / rule-provider not found',
          '全局覆写（Merge/Script）引用的策略组名与新订阅不匹配',
          '停用或清空全局扩展覆写与局部脚本，重新激活原订阅',
          '不需要，修正覆写中的组名即可',
        ],
        [
          'unsupported proxy type: hysteria2 / vless / anytls',
          '当前运行的内核版本过旧（如旧版 Clash 原版内核）',
          '在客户端设置中将内核切换为最新 Mihomo (Clash.Meta)',
          '若客户端本身已停更则需更换新版客户端',
        ],
        [
          'load mmdb/geosite error 或启动后闪退报错',
          'Country.mmdb / geosite.dat 下载中断导致文件残缺（几 KB）',
          '退出客户端，删除残缺的 .mmdb/.dat 文件后重新更新或手动替换',
          '不需要，清理缓存文件即可',
        ],
        [
          '开启 TUN 失败、服务模式报错、内核 IPC 连接超时',
          '跨版本升级导致后台 Service Mode 服务与主程序不匹配或被拦截',
          '先在设置中卸载 Service Mode，重启电脑后重新安装服务',
          '卸载服务无效时建议按五步干净重装',
        ],
        [
          '软件启动白屏、无法点击设置、重装后依然报错',
          '用户数据目录（AppData/Application Support）配置库损坏',
          '备份订阅链接后彻底删除数据目录并从官方重装稳定版',
          '必须彻底清理数据目录后干净重装',
        ],
      ],
    },
    prosCons: {
      pros: [
        '遵循“先停覆写 → 再用 mihomo -t 校验 → 再清 Geo 缓存 → 最后干净重装”阶梯，90% 的故障可在 3 分钟内无损修复',
        '用命令行离线校验能精确报出行号与缺失引用，彻底告别盲猜和反复开关重启',
        '干净重装前先卸载后台服务并删除 AppData 残留，能根治“重装完还是老毛病”的顽疾',
      ],
      cons: [
        '彻底删除数据目录会清空历史流量统计、自定义规则与本地覆写脚本，动手前必须先做好备份',
        '跨客户端迁移配置（如从 v2rayN 迁到 Mihomo/sing-box）无法直接复用原始配置文件，需重新导入对应格式订阅',
      ],
    },
    scenarios: [
      {
        title: '套用了网上找的“全能去广告覆写脚本”后，所有节点全红无法启动内核',
        desc: '脚本里把规则指向了名为“Proxy”的策略组，而当前机场订阅的策略组叫“🚀 节点选择”。清空全局扩展脚本后内核立即恢复正常；随后将脚本里的策略组名称改为与订阅一致，问题彻底解决。',
      },
      {
        title: '在 Clash Verge Rev 里更新完 GeoSite 后客户端报错打不开任何网页',
        desc: '检查数据目录发现 geosite.dat 只有 1.2 KB（下载中断生成的残缺文件）。退出软件删除该文件，开启系统代理或通过离线包放入完整版 geosite.dat 后重启，规则分流瞬间恢复正常。',
      },
      {
        title: '旧版 Clash for Windows 换到 Clash Verge Rev 后，系统代理与端口始终混乱',
        desc: '旧软件卸载时未关闭自动配置脚本且残留了后台内核进程。彻底结束旧进程、清空系统 PAC 设置并删除旧配置残留后，重新启动 Clash Verge Rev 导入订阅，端口监听与网页访问恢复丝滑。',
      },
    ],
    relatedFaqIds: ['faq-56', 'faq-60', 'faq-55'],
    relatedArticleUrls: [
      { label: 'Clash Verge Rev 全平台安装、订阅导入与配置教程', href: '/knowledge/clients/clash-verge-rev-install/' },
      { label: '代理连接成功但网页打不开怎么办？端口与安全 DNS 冲突', href: '/knowledge/troubleshooting/connected-but-no-internet/' },
      { label: 'DNS 异常如何排查？Fake-IP、污染与 IPv6 泄漏修复', href: '/knowledge/troubleshooting/dns-error-troubleshooting/' },
      { label: '代理规则（Rule）分流与策略组写法详解', href: '/knowledge/subscribe/what-are-proxy-rules/' },
    ],
    sources: [
      'Mihomo (Clash.Meta) CLI Validation Flags (-t / -d / -f) Reference',
      'Clash Verge Rev Official Documentation & Service Mode Guide',
      'YAML 1.2.2 Specification (Indentation, Escaping & Duplicate Keys)',
      'sing-box Configuration Check (sing-box check) Manual',
    ],
  },
  {
    slug: 'abnormal-traffic-usage',
    categorySlug: 'troubleshooting',
    url: '/knowledge/troubleshooting/abnormal-traffic-usage/',
    code: 'KB-T10',
    categoryName: '故障排查',
    title: '机场流量异常消耗如何检查？高倍率节点、全局模式误开与后台同步排查',
    seoTitle: '机场流量异常消耗如何检查？高倍率节点、全局模式与后台同步排查指南 | 机场SSR',
    metaDescription:
      '机场流量一晚上暴跌几十 GB 怎么办？系统排查高倍率专线扣费、全局模式误开、TUN 接管系统更新与网盘同步、4K 预加载以及订阅链接泄露五大偷跑流量元凶。',
    subtitle:
      '明明没看多少视频、也没下载大文件，机场后台流量却一夜蒸发几十 GB？本文从倍率核算、模式误触、进程抓包与订阅泄露四条线教你精准抓出偷跑流量的真凶。',
    primaryKeyword: '机场流量异常消耗',
    secondaryKeywords: [
      '机场流量消耗太快怎么办',
      '高倍率节点流量计算',
      'Clash 查看哪个软件走流量',
      '全局模式偷跑流量',
      '订阅链接泄露重置',
    ],
    searchIntent: '流量异常定位与防偷跑止损',
    updatedAt: '2026-04-15',
    readTime: '12 分钟',
    author: '机场SSR 技术编辑部',
    popular: true,
    layoutKind: 'troubleshooting',
    entities: [
      { label: '五大流量黑洞', value: '高倍率节点叠加、全局模式误开、后台云盘/系统更新、P2P/测速、订阅泄露' },
      { label: '计费核心机制', value: '上行 + 下行双向计费 × 节点倍率（如 3x/5x 专线或家宽节点）' },
      { label: '实时抓凶面板', value: '客户端“连接（Connections）”按下载量/上传量排序 + 进程名过滤' },
      { label: '紧急止损动作', value: '切回 Rule 模式、核对节点倍率、直连大流量进程、重置机场订阅链接' },
    ],
    sections: [
      {
        id: 'traffic-accounting-reality',
        title: '一、先核对机场计费账本：为什么实际扣费常比你“感觉”的多几倍？',
        body: [
          '发现机场后台剩余流量断崖式下跌时，先不要急着怀疑服务商“偷流量”，第一步应当把“物理传输字节”与“面板结算流量”之间的换算规则搞清楚。几乎所有主流机场均采用“双向计费 × 节点倍率”的核算模型：也就是实际结算流量 =（上传流量 + 下载流量）× 节点倍率。',
          '很多用户最容易忽略两件事：第一，上传同样计费。如果你开着代理向 Google Drive、iCloud、OneDrive、GitHub 或网盘同步备份了一批 10GB 的高清照片和视频，或者开着 BT/迅雷/百度网盘客户端后台上传做种，这 10GB 上行流量会一字不差地算进你的套餐额度里；第二，高倍率节点的放大效应极其惊人。当你为了看流媒体或跑 AI 顺手切到一个标着 `3x`、`5x` 甚至 `10x` 的 IEPL 专线或原生住宅 IP 节点后忘了切回，看两小时 4K 视频（约 14GB 原始流量）乘以 5 倍倍率，后台瞬间就会扣掉 70GB！',
          '此外，不同机场的流量统计面板存在 5 分钟到 1 小时不等的异步延迟汇总机制。有时候你上午跑了几次 Speedtest 千兆测速（每次双向消耗可达 1-2GB）或下载了一个大镜像，当时看面板数字没怎么变，到了下午汇总入账时突然少了一大截，很容易让人误以为“什么都没干流量就凭空消失了”。',
        ],
        subsections: [
          {
            id: 'global-mode-and-tun-trap',
            title: '全局模式（Global）误开与 TUN 模式接管国内大流量应用',
            body: [
              '排名第一的“无感暴走”元凶，是客户端被误切到了“全局（Global）”模式，或者在开启 TUN 模式的情况下分流规则过旧，导致国内大流量软件全数绕道境外节点。在全局模式下，你刷的抖音、B站 4K、爱奇艺、下载的 Steam/WeGame 游戏更新包、微信接收的大文件、甚至 Windows Update 静默下载的系统累积补丁，全都会走一遍机场节点。',
              '哪怕你平时开的是“规则（Rule）”模式，也要特别警惕两类隐蔽绕行：一是部分国外服务（如 Steam 下载节点、Epic Games、Apple App Store / iCloud、Microsoft Store、Docker Hub）的 CDN 域名在默认规则集里被归入了代理组，只要电脑在后台静默更新了一款 30GB 的游戏或系统镜像，套餐流量当场见底；二是部分小众国内网盘、校园镜像站或新建域名尚未收录进旧版 GeoSite 规则，最终命中了兜底规则 `MATCH, 节点选择`，默默走代理把流量吃干抹净。',
            ],
          },
          {
            id: 'background-sync-and-p2p',
            title: '后台静默吞金兽：云盘同步、4K 预加载、AI/代码依赖与 BT 做种',
            body: [
              '在桌面端开启 TUN 模式后，操作系统里所有不走浏览器代理的后台进程都会被虚拟网卡全面接管。我们实测中抓到过的高频后台流量黑洞包括：① OneDrive、iCloud Drive、Dropbox、Google Drive 的全量照片与工作目录自动同步；② Windows Update（svchost.exe / Delivery Optimization）和 macOS 系统大版本静默预下载；③ 开发环境中的 Docker pull、conda/pip/npm 缓存重拉以及大型开源仓库（带 LFS 大文件）的自动拉取；④ 浏览器后台标签页里挂着的 YouTube 4K 直播、Twitch 高码率推流，以及手机端“无线局域网下自动更新 App 与自动备份相册”；⑤ qBittorrent、迅雷、BitComet 等 BT/PT 软件在 TUN 模式下经由代理节点上传下载（不仅瞬间耗光流量，还会导致机场触发审计封禁账号）。',
            ],
          },
        ],
      },
      {
        id: 'catch-the-culprit-live',
        title: '二、两分钟精准抓凶：用客户端连接面板与本地 API 锁定吞流量进程',
        body: [
          '与其凭猜测一个个关软件，不如直接看代理内核的实时账单。无论是 Clash Verge Rev、Mihomo Party 还是 v2rayN，内核都会精确记录每一条活动连接和已关闭连接的“目标域名/IP、所属进程名（Process）、命中规则、出口节点、上传字节与下载字节”。',
          '打开 Clash Verge Rev 的“连接（Connections）”页面，把排序方式切换为“按下载量降序”或“按总流量降序”，同时留意底部的“已关闭连接（Closed）”历史记录。排在前三名的连接会直接告诉你：到底是哪个进程（例如 `onedrive.exe`、`steam.exe`、`chrome.exe`、`qbittorrent.exe`）、连向哪个域名、命中了哪条分流规则（是不是误命中了 `MATCH` 兜底规则）、又走了哪个高倍率节点。',
          '如果你使用的是 Mihomo / Clash Verge Rev 且想把当前瞬时消耗流量最大的前 10 条连接导出留证，或者在无界面的软路由/Linux 服务器上排查偷跑，可以直接通过终端查询内核的外部控制 API（默认 `127.0.0.1:9097` 或 `9090`），一眼揪出流量大户。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows PowerShell 查询 Mihomo / Clash Verge Rev 实时流量消耗 Top 10 连接',
          code: `# 通过 Mihomo 外部控制接口获取当前活跃连接并按总流量（上传+下载）降序排列
# 如端口或 secret 不同，可在客户端“设置 → 外部控制”中查看对应端口与密钥
$ApiUrl = "http://127.0.0.1:9097/connections"
$Headers = @{} # 若设置了密钥则填 @{ Authorization = "Bearer 你的secret" }

$Resp = Invoke-RestMethod -Uri $ApiUrl -Headers $Headers -Method Get
$Resp.connections |
  Select-Object @{N='TotalMB';E={[math]::Round(($_.upload + $_.download)/1MB, 2)}},
                @{N='DownMB';E={[math]::Round($_.download/1MB, 2)}},
                @{N='UpMB';E={[math]::Round($_.upload/1MB, 2)}},
                @{N='Process';E={$_.metadata.process}},
                @{N='Host';E={if ($_.metadata.host) {$_.metadata.host} else {$_.metadata.destinationIP}}},
                @{N='Rule';E={"$($_.rule):$($_.rulePayload)"}},
                @{N='Chain';E={($_.chains -join ' -> ')}} |
  Sort-Object TotalMB -Descending |
  Select-Object -First 10 |
  Format-Table -AutoSize`,
        },
        callout: {
          type: 'note',
          title: '如何判断是否遭遇了“订阅链接泄露 / 被他人盗用”？',
          text: '如果电脑和手机全部关机或关闭代理一整夜，第二天机场后台流量依然暴涨几十 GB，且后台“流量明细/在线设备日志”中出现你从未主动选择过的地区节点或凌晨异常高峰，极有可能是你的订阅链接泄露（例如误使用了不安全的在线订阅转换网站、曾在公用电脑/他人设备上登录导入、或截图发帖时暴露了带 token 的订阅地址）。',
        },
      },
      {
        id: 'rule-hardening-and-prevention',
        title: '三、彻底止血配置：进程直连规则、大文件分流与高倍率隔离',
        body: [
          '抓出吞流量的真凶之后，光靠事后懊悔没用，必须从规则层和习惯层建立长期“防偷跑护栏”。在 Mihomo / Clash Verge Rev 中，最立竿见影的做法是通过全局扩展配置（Merge）或自定义前置规则，把明确不需要走代理的高带宽下载进程、P2P 客户端以及国内网盘/游戏下载域名强制指定为 `DIRECT`（直连），并把高倍率专线节点与日常默认自动选择组隔离开来。',
          '对于同时拥有多台设备（Windows 电脑、macOS 笔记本、iPhone、Android、软路由）的用户，建议将日常浏览和挂机下载全部固定在 `1x`（或低倍率 `0.5x`）的常规中转节点组；只有在真正需要解锁特定地区流媒体、进行低延迟远程办公或访问严格风控的 AI 服务时，才通过分流策略组把对应的特定域名定向分流到高倍率原生/专线节点，绝不要把全局默认出口长期停留在 `3x` 以上的高倍率节点上。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 前置防偷跑规则示例：强制大流量下载进程与系统更新走直连',
          code: `# 可粘贴到 Clash Verge Rev 的“全局扩展配置 (Merge)”或自定义前置规则中
prepend-rules:
  # 1. 强制 BT/PT 与常见下载器走直连，严防跑空流量与触发机场审计封号
  - PROCESS-NAME,qbittorrent.exe,DIRECT
  - PROCESS-NAME,qbittorrent,DIRECT
  - PROCESS-NAME,Thunder.exe,DIRECT
  - PROCESS-NAME,aria2c.exe,DIRECT
  - PROCESS-NAME,BaiduNetdisk.exe,DIRECT
  - PROCESS-NAME,AliyunDrive.exe,DIRECT

  # 2. 游戏平台大文件下载 CDN 走直连（保留商店/登录页走规则分流）
  - DOMAIN-SUFFIX,steamcontent.com,DIRECT
  - DOMAIN-SUFFIX,dl.steam.clngaa.com,DIRECT
  - DOMAIN-SUFFIX,epicgames-download1.akamaized.net,DIRECT

  # 3. Windows 系统更新与大体积补丁直连，避免 TUN 模式下静默吃光流量
  - DOMAIN-SUFFIX,windowsupdate.com,DIRECT
  - DOMAIN-SUFFIX,download.windowsupdate.com,DIRECT
  - DOMAIN-SUFFIX,update.microsoft.com,DIRECT`,
        },
      },
      {
        id: 'five-step-audit-checklist',
        title: '四、机场流量异常消耗五步应急核查与止损清单',
        body: [
          '一旦收到机场流量预警邮件，或发现套餐剩余流量明显低于预期，请立即按以下五步完成排查与止损，既能查明真相，又能防止剩余流量在接下来几小时内被继续抽干。',
        ],
        steps: [
          {
            num: '01',
            title: '核对机场后台流量明细与当前选中节点倍率',
            detail:
              '登录机场用户面板查看“流量使用明细（按天/按小时）”与当前客户端激活的节点名称，确认是否误选了 2x、3x、5x 或 10x 高倍率节点，以及是否存在短时间内集中爆发的上传/下载高峰时段。',
          },
          {
            num: '02',
            title: '检查全部设备的代理模式是否为“规则（Rule）”',
            detail:
              '逐一检查你的电脑、手机（Shadowrocket / Clash Meta for Android）与软路由，确认没有设备误停留在“全局（Global）”模式，也没有把“兜底规则（Final/Match）”绑到了高倍率节点上。',
          },
          {
            num: '03',
            title: '在客户端“连接”面板按流量排序抓取大户进程',
            detail:
              '打开客户端连接页面（或运行上文 PowerShell API 脚本），按总流量降序查看活跃与已关闭连接，核对是否存在云盘同步（OneDrive/iCloud）、游戏平台更新（Steam/Epic）、系统更新或 BT 软件正在走代理传输大文件。',
          },
          {
            num: '04',
            title: '添加前置直连规则并关闭非必要的自动测速与后台同步',
            detail:
              '将抓出的大流量进程与下载 CDN 域名加入前置 `DIRECT` 规则；将客户端的自动节点测速（health-check）间隔调大（如 600 秒以上），并检查手机端是否开启了“通过代理备份 iCloud/Google Photos”。',
          },
          {
            num: '05',
            title: '排查疑似泄露时立即重置机场订阅链接并修改密码',
            detail:
              '如果所有本地设备关掉代理后后台流量依然持续上涨，说明订阅 Token 已经泄露。立即登录机场面板点击“重置订阅信息/重置 UUID”，同时修改机场登录密码，并在各设备删除旧订阅后重新导入新链接（切勿再使用来历不明的在线订阅转换服务）。',
          },
        ],
        callout: {
          type: 'warning',
          title: '慎用第三方公共在线“订阅转换”网站',
          text: '部分非自建的公共在线订阅转换服务会在后台明文记录用户的完整机场订阅链接（包含 Token/UUID），一旦数据库泄露或站点恶意倒卖，你的订阅会被批量分发给他人白嫖，表现为半夜无人使用时流量暴涨、节点频繁提示同时在线设备超限。确需转换时请优先使用客户端原生订阅格式或本地开源转换工具。',
        },
      },
    ],
    comparisonTable: {
      caption: '机场流量异常消耗五大常见场景、核查证据与对应止损策略',
      headers: ['异常消耗特征', '客户端 / 面板核查证据', '真实元凶', '立竿见影的止损措施'],
      rows: [
        [
          '看几集剧或刷会儿视频就扣了几十 GB',
          '连接面板下载量仅 10GB，但面板扣费 30-50GB',
          '误连了 3x / 5x / 10x 高倍率专线或住宅 IP 节点',
          '日常出口切回 1x 常规节点，仅将特定流媒体/AI 域名分流至高倍率节点',
        ],
        [
          '没访问多少国外站，刷国内视频和下文件也在狂扣流量',
          '连接列表里出现大量 B站、抖音、微信、百度网盘域名',
          '误开启“全局（Global）”模式，或兜底规则匹配了未收录国内站',
          '切回“规则（Rule）”模式，更新 GeoSite 数据库并将常用国内进程设直连',
        ],
        [
          '开着电脑放一晚上没操作，醒来少了 20-80GB',
          '已关闭连接中出现 steamcontent、windowsupdate 或 OneDrive 进程',
          'TUN 模式下系统更新、游戏更新或云盘同步静默走代理',
          '在 Merge 中添加更新/网盘/游戏下载 CDN 的前置 DIRECT 规则',
        ],
        [
          '只下载了小文件，但面板显示消耗了巨大流量且账号被警告',
          '连接面板中 BT/迅雷进程存在持续高上行流量',
          'BT/PT 软件在 TUN 模式下经代理双向传输并触发双向计费',
          '强制将 BT/下载器进程加入 DIRECT，或下载时关闭 TUN 模式',
        ],
        [
          '所有设备全部断网/关代理，机场后台流量仍每小时上涨',
          '后台明细出现凌晨异常峰值，或提示在线 IP 数超限',
          '订阅链接（Token）因公共订阅转换或截图分享而泄露被盗刷',
          '立即在机场面板“重置订阅链接/UUID”并改密，各端重新导入新订阅',
        ],
      ],
    },
    prosCons: {
      pros: [
        '通过连接面板按流量降序排列并核对 Process 与 Rule 字段，可在 2 分钟内人赃并获，彻底告别盲目猜疑',
        '用前置 DIRECT 规则隔离下载器、系统更新与游戏 CDN 后，即便长期开启 TUN 模式也能把月流量消耗压低 50% 以上',
        '养成区分 1x 日常节点与高倍率专用节点的习惯，既能保住流媒体与 AI 解锁质量，又不会冤枉花钱买叠加流量包',
      ],
      cons: [
        '重置机场订阅链接后，名下所有手机、电脑、软路由设备都需要逐一更新替换旧订阅，操作略微繁琐',
        '部分闭源或精简客户端（如老旧移动端）不展示详细进程名，排查后台偷跑时需要借助桌面端或路由器日志交叉验证',
      ],
    },
    scenarios: [
      {
        title: '买了 200GB 月付套餐，才用了 4 天就被邮件提醒流量已用尽 80%',
        desc: '打开 Clash Verge Rev 连接历史发现 `steam.exe` 命中了代理组的 `MATCH` 规则，后台静默更新了一款 38GB 的大型游戏，且当前默认节点选的是 `4x` 倍率香港 IEPL 专线（38GB × 4 = 152GB）。将 `steamcontent.com` 加入前置直连规则并切回 1x 节点后，后续每月实际消耗稳定在 60GB 以内。',
      },
      {
        title: '手机连上家里的软路由后，每天晚上充电时机场流量都会暴涨 15GB',
        desc: '排查发现 iPhone 在充电且连接 Wi-Fi 时会自动触发 iCloud 照片原图备份，而软路由把 Apple iCloud 上传域名分流到了代理组，由于机场上下行双向计费，每天夜间上传同步白白吃掉了大量额度。将 iCloud 备份域名改回直连后异常立刻消失。',
      },
      {
        title: '全家人睡着且电脑关机的凌晨 3 点，机场后台每小时仍在消耗 5GB 流量',
        desc: '用户曾在一个陌生网页上粘贴过自己的订阅链接做“在线订阅转换”，导致包含 Token 的订阅地址泄露。在机场后台一键重置订阅链接并修改账号密码后，凌晨异常流量曲线瞬间归零。',
      },
    ],
    relatedFaqIds: ['faq-05', 'faq-15', 'faq-20', 'faq-22'],
    relatedArticleUrls: [
      { label: '机场流量倍率怎么算？每 GB 真实成本与防坑指南', href: '/articles/airport-pricing-multiplier-guide/' },
      { label: '代理规则（Rule）分流原理解析与常见写法', href: '/knowledge/subscribe/what-are-proxy-rules/' },
      { label: 'TUN 模式与系统代理有什么区别？何时开启最省流量', href: '/knowledge/subscribe/tun-mode-vs-system-proxy/' },
      { label: '节点速度慢如何判断原因？测速与晚高峰排查', href: '/knowledge/troubleshooting/slow-node-speed-diagnosis/' },
    ],
    sources: [
      'Mihomo (Clash.Meta) External Controller API (/connections) Specification',
      'Clash Verge Rev Rules & Process-Name Matching Documentation',
      'Airport Panel Billing Standards (Bidirectional Traffic & Node Multiplier)',
      'Apple iCloud / Steam Content CDN Domain Routing Reference',
    ],
  },
];
