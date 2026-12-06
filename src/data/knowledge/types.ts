export type KnowledgeCategorySlug =
  | 'airport'
  | 'protocol'
  | 'clients'
  | 'subscribe'
  | 'network'
  | 'troubleshooting';

export interface KnowledgeCategoryMeta {
  slug: KnowledgeCategorySlug;
  name: string;
  shortName: string;
  code: string;
  url: string;
  seoTitle: string;
  h1: string;
  description: string;
  intro: string;
  highlights: string[];
  targetCount: number;
}

export interface ArticleSubsection {
  id: string;
  title: string;
  body: string[];
}

export interface ArticleCallout {
  type: 'tip' | 'warning' | 'note';
  title: string;
  text: string;
}

export interface ArticleCodeBlock {
  lang: string;
  title: string;
  code: string;
}

export interface ArticleStep {
  num: string;
  title: string;
  detail: string;
}

export interface KnowledgeSection {
  id: string;
  title: string;
  body: string[];
  subsections?: ArticleSubsection[];
  callout?: ArticleCallout;
  codeBlock?: ArticleCodeBlock;
  steps?: ArticleStep[];
}

export interface ComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface KnowledgeArticle {
  slug: string;
  categorySlug: KnowledgeCategorySlug;
  /** Canonical URL path with trailing slash, e.g. /knowledge/airport/what-is-airport-service/ or /articles/stable-airport-guide/ */
  url: string;
  /** True when the article is hosted on an existing /articles/[slug]/ route */
  legacyArticleSlug?: string;
  code: string;
  categoryName: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  subtitle: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string;
  updatedAt: string;
  readTime: string;
  author: string;
  featured?: boolean;
  popular?: boolean;
  layoutKind: 'basics' | 'protocol' | 'client' | 'subscribe' | 'network' | 'troubleshooting';
  entities: { label: string; value: string }[];
  sections: KnowledgeSection[];
  comparisonTable?: ComparisonTable;
  prosCons?: { pros: string[]; cons: string[] };
  scenarios?: { title: string; desc: string }[];
  relatedFaqIds: string[];
  relatedArticleUrls: { label: string; href: string }[];
  relatedBrandSlugs?: string[];
  sources: string[];
}

export const knowledgeCategories: KnowledgeCategoryMeta[] = [
  {
    slug: 'airport',
    name: '机场基础知识',
    shortName: '机场基础',
    code: 'CAT-01',
    url: '/knowledge/airport/',
    seoTitle: '机场基础知识百科 - 机场概念、节点、订阅、倍率与套餐选购指南 | 机场SSR',
    h1: '机场基础知识：从基本概念、节点订阅到套餐倍率与选购判断',
    description:
      '系统讲解机场是什么、机场与传统VPN区别、节点与订阅机制、流量倍率计算、月付年付差异及服务商筛选标准，帮助新手快速建立完整认知。',
    intro:
      '本栏目面向刚接触跨境代理服务或正在重新评估主力方案的读者，从“机场”的基本概念出发，逐层拆解节点架构、订阅分发、流量倍率核算、周期套餐风险以及购买前必查清单，避免被营销术语误导。',
    highlights: ['机场与 VPN 架构差异', '流量倍率与每 GB 真实成本', '月付试错与防跑路原则', '服务商可靠性评估'],
    targetCount: 10,
  },
  {
    slug: 'protocol',
    name: '代理协议百科',
    shortName: '代理协议',
    code: 'CAT-02',
    url: '/knowledge/protocol/',
    seoTitle: '代理协议百科 - SSR、Shadowsocks、V2Ray、VLESS、REALITY、Trojan与Hysteria2详解 | 机场SSR',
    h1: '代理协议百科：SSR、Shadowsocks、VLESS、REALITY、Trojan 与 Hysteria2 技术解析',
    description:
      '深入解析 SSR、Shadowsocks、V2Ray、VMess、VLESS、REALITY、Trojan 与 Hysteria2 等主流代理协议的加密原理、抗识别机制与适用网络环境。',
    intro:
      '协议层决定了代理流量的加密强度、握手延迟、抗主动探测能力以及对弱网丢包的耐受度。本栏目系统梳理近十年主流代理协议的工程演进，帮助你理解机场节点列表中各种协议标签的真实含义。',
    highlights: ['Shadowsocks / SSR 演进脉络', 'VLESS + REALITY 无证书伪装', 'Trojan TLS 回落原理', 'Hysteria2 QUIC 弱网加速'],
    targetCount: 10,
  },
  {
    slug: 'clients',
    name: '第三方客户端教程',
    shortName: '客户端教程',
    code: 'CAT-03',
    url: '/knowledge/clients/',
    seoTitle: '第三方代理客户端教程 - Clash Verge Rev、Mihomo、Shadowrocket与sing-box配置指南 | 机场SSR',
    h1: '第三方客户端教程：Clash Verge Rev、Mihomo、Shadowrocket 与 sing-box 全平台指南',
    description:
      '提供 Windows、macOS、Linux 与 iOS 平台主流代理客户端的安装、界面说明、订阅导入、Mihomo 配置结构及多端兼容性操作手册。',
    intro:
      '机场本身仅提供远程节点与订阅地址，实际的网络接管、分流与 DNS 处理均由本地第三方客户端完成。本栏目覆盖桌面端 Clash Verge Rev、Mihomo 内核、sing-box 与 iOS 端 Shadowrocket 的完整实战教程。',
    highlights: ['Clash Verge Rev 安装与导入', 'Mihomo 内核与 YAML 配置', 'iOS Shadowrocket 配置要点', '跨客户端订阅兼容性'],
    targetCount: 12,
  },
  {
    slug: 'subscribe',
    name: '订阅与配置知识',
    shortName: '订阅与配置',
    code: 'CAT-04',
    url: '/knowledge/subscribe/',
    seoTitle: '机场订阅与配置知识 - 订阅链接、规则分流、订阅转换与TUN模式详解 | 机场SSR',
    h1: '订阅与配置知识：机场订阅机制、节点切换、代理规则与 TUN 模式指南',
    description:
      '详解机场订阅链接与静态配置文件区别、订阅更新机制、订阅转换隐私风险、节点导入与切换策略、代理规则语法以及 TUN 模式与系统代理差异。',
    intro:
      '掌握订阅机制与分流配置，是从“勉强连上”迈向“长期稳定、省流量、不误伤国内应用”的关键分水岭。本栏目聚焦订阅生命周期管理、策略组调度、规则匹配逻辑与系统层流量接管方式。',
    highlights: ['订阅链接与配置文件区别', '安全更新与转换风险防范', 'Rule 规则分流与策略组', 'TUN 虚拟网卡 vs 系统代理'],
    targetCount: 8,
  },
  {
    slug: 'network',
    name: '机场线路与网络技术',
    shortName: '线路与网络',
    code: 'CAT-05',
    url: '/knowledge/network/',
    seoTitle: '机场线路与网络技术 - IEPL、IPLC、CN2 GIA、BGP中转、延迟与丢包解析 | 机场SSR',
    h1: '机场线路与网络技术：IEPL、IPLC、CN2 GIA、BGP 中转与晚高峰性能原理',
    description:
      '系统科普 IEPL 与 IPLC 专线区别、CN2 GIA 骨干网、BGP 多线入口、中转架构、延迟与带宽关系、丢包率影响及晚高峰降速根因。',
    intro:
      '相同协议在不同物理线路上的体验可能天差地别。本栏目从运营商骨干网、自治系统 BGP 路由、二层专线过境以及 TCP 拥塞控制切入，带你读懂机场线路宣传背后的真实网络工程逻辑。',
    highlights: ['IEPL 与 IPLC 专线对比', 'CN2 GIA 与 BGP 中转架构', '延迟、带宽与丢包率解析', '晚高峰拥塞成因拆解'],
    targetCount: 10,
  },
  {
    slug: 'troubleshooting',
    name: '故障排查',
    shortName: '故障排查',
    code: 'CAT-06',
    url: '/knowledge/troubleshooting/',
    seoTitle: '机场故障排查指南 - 节点连接失败、订阅更新失败、DNS异常与流量异常解决 | 机场SSR',
    h1: '故障排查知识库：节点超时、连接失败、DNS 异常与客户端报错系统诊断',
    description:
      '针对机场节点连接失败、订阅更新失败、Clash Verge Rev 无法启动、连上打不开网页、DNS 异常、延迟突增与流量异常消耗提供可执行的排查步骤。',
    intro:
      '遇到断连、超时或网页卡顿时，盲目重装软件往往事倍功半。本栏目按“现象定位 → 根因分层 → 命令行/界面核验 → 精准修复”的工程排查路径，覆盖 10 类最高频使用故障。',
    highlights: ['节点连接失败与超时排查', '订阅更新失败修复路径', 'DNS 污染与浏览器冲突', '流量异常消耗核查清单'],
    targetCount: 10,
  },
];

export function getCategoryBySlug(slug: string): KnowledgeCategoryMeta | undefined {
  return knowledgeCategories.find((c) => c.slug === slug);
}
