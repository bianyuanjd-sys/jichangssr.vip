import { knowledgeCategories, type KnowledgeArticle, type KnowledgeCategorySlug } from './types';
import { catAirportArticles } from './catAirport';
import { catProtocolArticles } from './catProtocol';
import { catClientsArticlesA } from './catClientsA';
import { catClientsArticlesB } from './catClientsB';
import { catSubscribeArticles } from './catSubscribe';
import { catNetworkArticles } from './catNetwork';
import { catTroubleshootingArticlesA } from './catTroubleshootingA';
import { catTroubleshootingArticlesB } from './catTroubleshootingB';

export { knowledgeCategories, type KnowledgeArticle, type KnowledgeCategorySlug };

/**
 * 6 existing /articles/[slug]/ longform articles mapped into the 60-article Knowledge Base
 * so there is ZERO duplicate URL creation and 100% URL preservation.
 */
export const legacyMappedKnowledgeArticles: KnowledgeArticle[] = [
  {
    slug: 'airport-pricing-multiplier-guide',
    categorySlug: 'airport',
    url: '/articles/airport-pricing-multiplier-guide/',
    legacyArticleSlug: 'airport-pricing-multiplier-guide',
    code: 'KB-A05',
    categoryName: '机场基础知识',
    title: '机场套餐怎么选？月付年付区别、流量倍率与每GB成本计算指南',
    seoTitle: '机场流量倍率是什么意思？月付年付区别与每GB成本计算指南 | 机场SSR',
    metaDescription:
      '拆解机场流量倍率计算公式、月付/年付/不限时套餐适用边界、每GB真实成本核算方法以及购买前避坑清单。',
    subtitle: '拆解机场定价逻辑、月付/年付/不限时套餐的适用边界、流量倍率真实换算方法以及购买前避坑清单。',
    primaryKeyword: '机场流量倍率是什么意思',
    secondaryKeywords: ['机场套餐怎么选', '每GB成本计算', '流量倍率换算', '月付年付区别'],
    searchIntent: '价格决策 / 概念解析',
    updatedAt: '2026-12-06',
    readTime: '13 MIN READ',
    author: '机场SSR 编辑部',
    featured: false,
    popular: true,
    layoutKind: 'basics',
    entities: [],
    sections: [],
    relatedFaqIds: ['faq-05', 'faq-14', 'faq-20', 'faq-21', 'faq-26'],
    relatedArticleUrls: [],
    sources: ['机场SSR 编辑部工程测算与统一品牌数据库公开套餐样本（2026-12-06）'],
  },
  {
    slug: 'stable-airport-guide',
    categorySlug: 'airport',
    url: '/articles/stable-airport-guide/',
    legacyArticleSlug: 'stable-airport-guide',
    code: 'KB-A09',
    categoryName: '机场基础知识',
    title: '稳定机场推荐：如何判断线路质量与服务可靠性',
    seoTitle: '机场服务商应该如何判断？线路质量、晚高峰稳定与可靠性评估 | 机场SSR',
    metaDescription:
      '从跨境专线架构、晚高峰丢包模型、入口冗余、倍率透明度到月付试错策略，系统拆解判断机场服务商可靠性的工程标准。',
    subtitle: '从跨境专线架构、晚高峰丢包模型、入口冗余到月付试错策略，系统拆解稳定靠谱机场的工程评估标准。',
    primaryKeyword: '机场服务商如何判断',
    secondaryKeywords: ['稳定机场推荐', '靠谱机场标准', '晚高峰稳定性', '月付试错'],
    searchIntent: '商业调研 / 选购决策',
    updatedAt: '2026-12-06',
    readTime: '14 MIN READ',
    author: '机场SSR 编辑部',
    featured: true,
    popular: true,
    layoutKind: 'basics',
    entities: [],
    sections: [],
    relatedFaqIds: ['faq-10', 'faq-17', 'faq-71'],
    relatedArticleUrls: [],
    sources: ['机场SSR 编辑部路由工程方法论与第三方公开资料（2026-12-06）'],
  },
  {
    slug: 'airport-buying-guide',
    categorySlug: 'airport',
    url: '/articles/airport-buying-guide/',
    legacyArticleSlug: 'airport-buying-guide',
    code: 'KB-A10',
    categoryName: '机场基础知识',
    title: '机场怎么选？2026 稳定机场判断标准、倍率规则与购买前检查清单',
    seoTitle: '机场购买前需要检查什么？2026 稳定机场判断标准与避坑清单 | 机场SSR',
    metaDescription:
      '从线路架构核验、流量倍率检查、客户端兼容性确认、付款周期风控到购买前必查十项清单，提供系统机场选购方法论。',
    subtitle: '从线路架构、月付试错、流量倍率到防跑路评估，写给新手与进阶用户的系统机场选购方法论。',
    primaryKeyword: '机场购买前需要检查什么',
    secondaryKeywords: ['机场怎么选', '机场选购指南', '机场避坑清单', '新手买机场'],
    searchIntent: '选购决策 / 操作清单',
    updatedAt: '2026-12-06',
    readTime: '15 MIN READ',
    author: '机场SSR 编辑部',
    featured: false,
    popular: true,
    layoutKind: 'basics',
    entities: [],
    sections: [],
    relatedFaqIds: ['faq-12', 'faq-17', 'faq-27'],
    relatedArticleUrls: [],
    sources: ['机场SSR 编辑部消费者决策核验清单（2026-12-06）'],
  },
  {
    slug: 'proxy-protocol-evolution',
    categorySlug: 'protocol',
    url: '/articles/proxy-protocol-evolution/',
    legacyArticleSlug: 'proxy-protocol-evolution',
    code: 'KB-P09',
    categoryName: '代理协议百科',
    title: '不同代理协议有什么区别？从 Shadowsocks 到 REALITY 与 Hysteria2 演进对比',
    seoTitle: '不同代理协议有什么区别？Shadowsocks、VMess、Trojan、VLESS、REALITY与Hysteria2对比 | 机场SSR',
    metaDescription:
      '系统对比 Shadowsocks、SSR、VMess、Trojan、VLESS、REALITY 与 Hysteria2 在加密方式、握手延迟、抗探测与弱网吞吐上的核心差异。',
    subtitle: '全面梳理十年代理协议攻防迭代，横向对比七大主流协议的加密、伪装、握手性能与客户端生态。',
    primaryKeyword: '不同代理协议有什么区别',
    secondaryKeywords: ['代理协议对比', 'VLESS和Trojan区别', 'REALITY和Hysteria2', 'Shadowsocks演进'],
    searchIntent: '技术对比 / 知识科普',
    updatedAt: '2026-12-06',
    readTime: '14 MIN READ',
    author: 'JICHANGSSR LAB',
    featured: true,
    popular: true,
    layoutKind: 'protocol',
    entities: [],
    sections: [],
    relatedFaqIds: ['faq-75', 'faq-63', 'faq-39'],
    relatedArticleUrls: [],
    sources: ['Xray-core / sing-box / Mihomo / Hysteria2 官方协议文档（2026-12-06）'],
  },
  {
    slug: 'ssr-subscription-guide',
    categorySlug: 'subscribe',
    url: '/articles/ssr-subscription-guide/',
    legacyArticleSlug: 'ssr-subscription-guide',
    code: 'KB-S01',
    categoryName: '订阅与配置知识',
    title: 'SSR订阅使用教程：订阅获取、导入与常见问题',
    seoTitle: '机场订阅链接是什么？SSR与Clash订阅获取、导入与安全使用教程 | 机场SSR',
    metaDescription:
      '全面讲解 SSR、Shadowsocks、Clash 与 Shadowrocket 订阅链接的本质、获取方式、多平台导入步骤与更新失败排查。',
    subtitle: '全面讲解 SSR、Shadowsocks、Clash 与 Shadowrocket 订阅链接的本质、获取方式、多平台导入步骤与更新失败排查。',
    primaryKeyword: '机场订阅链接是什么',
    secondaryKeywords: ['SSR订阅教程', '订阅获取导入', 'Clash订阅', 'Shadowrocket订阅'],
    searchIntent: '操作教程 / 订阅导入',
    updatedAt: '2026-12-06',
    readTime: '14 MIN READ',
    author: '机场SSR 编辑部',
    featured: true,
    popular: true,
    layoutKind: 'subscribe',
    entities: [],
    sections: [],
    relatedFaqIds: ['faq-38', 'faq-40', 'faq-43', 'faq-44'],
    relatedArticleUrls: [],
    sources: ['Clash Verge Rev / Shadowrocket / Mihomo 官方使用说明（2026-12-06）'],
  },
  {
    slug: 'iepl-iplc-routing-analysis',
    categorySlug: 'network',
    url: '/articles/iepl-iplc-routing-analysis/',
    legacyArticleSlug: 'iepl-iplc-routing-analysis',
    code: 'KB-N05',
    categoryName: '机场线路与网络技术',
    title: 'IEPL和IPLC有什么区别？IEPL、IPLC 与 CN2 GIA 跨境路由架构深度解析',
    seoTitle: 'IEPL和IPLC有什么区别？IEPL、IPLC与CN2 GIA跨境路由架构解析 | 机场SSR',
    metaDescription:
      '从物理层 SDH/OTN、二层以太网交换、三层公网 AS4809 骨干网与晚高峰拥塞模型，彻底讲清 IEPL、IPLC 与 CN2 GIA 的区别。',
    subtitle: '从物理层传输、BGP AS 路径到晚高峰拥塞模型，拆解机场高速节点的底层网络工程。',
    primaryKeyword: 'IEPL和IPLC有什么区别',
    secondaryKeywords: ['IEPL与IPLC对比', 'CN2 GIA区别', '跨境专线架构', '晚高峰丢包'],
    searchIntent: '技术对比 / 线路原理',
    updatedAt: '2026-12-06',
    readTime: '14 MIN READ',
    author: 'JICHANGSSR LAB',
    featured: true,
    popular: true,
    layoutKind: 'network',
    entities: [],
    sections: [],
    relatedFaqIds: ['faq-68', 'faq-69', 'faq-71'],
    relatedArticleUrls: [],
    sources: ['运营商专线产品白皮书与 BGP/MPLS 路由工程资料（2026-12-06）'],
  },
];

/** 54 native /knowledge/[category]/[slug]/ articles */
export const nativeKnowledgeArticles: KnowledgeArticle[] = [
  ...catAirportArticles,
  ...catProtocolArticles,
  ...catClientsArticlesA,
  ...catClientsArticlesB,
  ...catSubscribeArticles,
  ...catNetworkArticles,
  ...catTroubleshootingArticlesA,
  ...catTroubleshootingArticlesB,
];

/** Complete 60-article Knowledge Base index (54 native + 6 mapped legacy /articles/) */
export const allKnowledgeArticles: KnowledgeArticle[] = [
  ...nativeKnowledgeArticles,
  ...legacyMappedKnowledgeArticles,
].sort((a, b) => a.code.localeCompare(b.code));

export function getArticlesByCategory(slug: KnowledgeCategorySlug): KnowledgeArticle[] {
  return allKnowledgeArticles.filter((a) => a.categorySlug === slug);
}

export function getFeaturedKnowledgeArticles(): KnowledgeArticle[] {
  return allKnowledgeArticles.filter((a) => a.featured);
}

export function getPopularKnowledgeArticles(): KnowledgeArticle[] {
  return allKnowledgeArticles.filter((a) => a.popular);
}

export function getLatestKnowledgeArticles(): KnowledgeArticle[] {
  return [...allKnowledgeArticles].sort((a, b) => {
    if (b.updatedAt !== a.updatedAt) return b.updatedAt.localeCompare(a.updatedAt);
    return b.code.localeCompare(a.code);
  });
}
