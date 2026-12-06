export type FaqCategorySlug =
  | 'airport-basics'
  | 'plans-pricing'
  | 'brands-reviews'
  | 'ssr-subscription'
  | 'clash-mihomo'
  | 'shadowrocket-ios'
  | 'lines-protocols'
  | 'troubleshooting';

export interface FaqCategoryMeta {
  slug: FaqCategorySlug;
  name: string;
  shortName: string;
  code: string;
  description: string;
  targetCount: number;
}

export interface FaqItem {
  id: string;
  number: number;
  categorySlug: FaqCategorySlug;
  categoryName: string;
  question: string;
  shortAnswer: string;
  details: string[];
  steps?: string[];
  pitfall?: string;
  keywords: string[];
  popular?: boolean;
  isNew?: boolean;
  updatedAt: string;
  relatedArticleUrl: string;
  relatedArticleTitle: string;
  secondaryArticleUrl?: string;
  secondaryArticleTitle?: string;
  relatedBrandSlug?: string;
  relatedBrandName?: string;
}

export const faqCategories: FaqCategoryMeta[] = [
  {
    slug: 'airport-basics',
    name: '机场基础知识',
    shortName: '机场基础',
    code: 'FAQ-A',
    description: '解释机场基本概念、与传统 VPN 的本质区别、节点与订阅机制及新手入门路径。',
    targetCount: 12,
  },
  {
    slug: 'plans-pricing',
    name: '机场购买与套餐',
    shortName: '购买与套餐',
    code: 'FAQ-B',
    description: '解答月付年付权衡、流量倍率换算、每 GB 成本核算、不限设备含义与退款政策查看方法。',
    targetCount: 15,
  },
  {
    slug: 'brands-reviews',
    name: '机场品牌与评测',
    shortName: '品牌与评测',
    code: 'FAQ-C',
    description: '基于统一品牌数据库与第三方公开资料，客观说明本站收录机场品牌的定位、价格区间与待核实字段。',
    targetCount: 10,
  },
  {
    slug: 'ssr-subscription',
    name: 'SSR 与订阅',
    shortName: 'SSR与订阅',
    code: 'FAQ-D',
    description: '覆盖 SSR 与现代订阅导入、链接失效处理、多设备共用、订阅转换风险与空节点排查。',
    targetCount: 12,
  },
  {
    slug: 'clash-mihomo',
    name: 'Clash 与 Mihomo',
    shortName: 'Clash/Mihomo',
    code: 'FAQ-E',
    description: '涵盖 Clash Verge Rev 订阅导入、Mihomo 内核特性、TUN 模式、系统代理、规则分流与启动异常。',
    targetCount: 12,
  },
  {
    slug: 'shadowrocket-ios',
    name: 'Shadowrocket 与 iOS',
    shortName: 'iOS/小火箭',
    code: 'FAQ-F',
    description: '解答 iPhone/iPad 使用 Shadowrocket 添加订阅、支持协议清单、无法连接及更新要点。',
    targetCount: 6,
  },
  {
    slug: 'lines-protocols',
    name: '线路与协议',
    shortName: '线路与协议',
    code: 'FAQ-G',
    description: '对比 IEPL 与 IPLC、CN2 GIA 与 BGP、延迟正常区间、丢包率、晚高峰降速与 VLESS/Trojan 差异。',
    targetCount: 8,
  },
  {
    slug: 'troubleshooting',
    name: '故障排查',
    shortName: '故障排查',
    code: 'FAQ-H',
    description: '针对节点连接超时、连上打不开网页、DNS 异常、订阅无法更新与突发降速提供可执行定位步骤。',
    targetCount: 5,
  },
];
