import { articles, brands } from '../data/archiveData';
import { nativeKnowledgeArticles } from '../data/knowledge/index';

export function GET() {
  const site = 'https://jichangssr.vip';

  const items = [
    ...articles.map((a) => ({
      title: a.title,
      link: `${site}/articles/${a.slug}/`,
      description: a.subtitle,
      pubDate: new Date(a.updatedAt).toUTCString(),
    })),
    ...nativeKnowledgeArticles.map((k) => ({
      title: k.title,
      link: `${site}${k.url}`,
      description: k.metaDescription,
      pubDate: new Date(k.updatedAt).toUTCString(),
    })),
    ...brands.map((b) => ({
      title: `${b.name} (${b.englishName}) 深度评测`,
      link: `${site}/airports/${b.slug}/`,
      description: b.brandDescription,
      pubDate: new Date(b.lastVerified).toUTCString(),
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>机场SSR｜jichangssr.vip</title>
    <link>${site}</link>
    <description>机场SSR是一个专注于机场推荐、机场品牌评测、套餐资料整理与网络技术知识的中文内容平台。</description>
    <language>zh-CN</language>
    ${items
      .map(
        (item) => `
    <item>
      <title><![CDATA[${item.title}]]></title>
      <link>${item.link}</link>
      <guid>${item.link}</guid>
      <description><![CDATA[${item.description}]]></description>
      <pubDate>${item.pubDate}</pubDate>
    </item>`
      )
      .join('')}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
