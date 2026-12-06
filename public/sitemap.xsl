<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes" />
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>XML Sitemap - 机场SSR (jichangssr.vip)</title>
        <style>
          * { box-sizing: border-box; }
          body {
            margin: 0;
            padding: 2rem 1rem 4rem;
            font-family: 'PingFang SC', 'Microsoft YaHei', -apple-system, BlinkMacSystemFont, sans-serif;
            background: #F4F5F0;
            color: #28332F;
            line-height: 1.65;
          }
          .wrap {
            max-width: 980px;
            margin: 0 auto;
            background: #FFFFFF;
            border: 1px solid rgba(74, 98, 84, 0.16);
            border-radius: 18px;
            padding: 2rem;
            box-shadow: 0 8px 30px rgba(47, 65, 53, 0.06);
          }
          .badge {
            display: inline-block;
            padding: 0.2rem 0.7rem;
            border-radius: 999px;
            background: #DCE9E0;
            color: #38594E;
            font-size: 0.78rem;
            font-weight: 600;
            margin-bottom: 0.75rem;
          }
          h1 {
            margin: 0 0 0.5rem;
            font-size: 1.6rem;
            color: #28332F;
          }
          p.desc {
            margin: 0 0 1.5rem;
            color: #66736C;
            font-size: 0.92rem;
          }
          p.desc a {
            color: #38594E;
            font-weight: 600;
            text-decoration: none;
          }
          p.desc a:hover { text-decoration: underline; }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 0.9rem;
          }
          th {
            text-align: left;
            padding: 0.75rem 0.9rem;
            background: #EBEFE8;
            color: #38594E;
            font-weight: 700;
            border-bottom: 1px solid rgba(74, 98, 84, 0.2);
          }
          td {
            padding: 0.7rem 0.9rem;
            border-bottom: 1px solid rgba(74, 98, 84, 0.12);
            word-break: break-all;
          }
          tr:hover td {
            background: #F8FAF7;
          }
          td a {
            color: #38594E;
            text-decoration: none;
          }
          td a:hover {
            text-decoration: underline;
          }
          .num {
            width: 56px;
            color: #66736C;
            font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 0.82rem;
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <span class="badge">机场SSR · jichangssr.vip</span>
          <xsl:choose>
            <xsl:when test="sitemap:sitemapindex">
              <h1>XML 网站地图索引 (Sitemap Index)</h1>
              <p class="desc">
                此索引文件共包含 <strong><xsl:value-of select="count(sitemap:sitemapindex/sitemap:sitemap)" /></strong> 个子网站地图，供 Google、Bing、百度等搜索引擎抓取。返回 <a href="https://jichangssr.vip/">机场SSR 首页</a>。
              </p>
              <table>
                <thead>
                  <tr>
                    <th class="num">#</th>
                    <th>子网站地图 URL</th>
                  </tr>
                </thead>
                <tbody>
                  <xsl:for-each select="sitemap:sitemapindex/sitemap:sitemap">
                    <tr>
                      <td class="num"><xsl:value-of select="position()" /></td>
                      <td>
                        <a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc" /></a>
                      </td>
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
            </xsl:when>
            <xsl:otherwise>
              <h1>XML 网站地图 (URL 列表)</h1>
              <p class="desc">
                当前共收录 <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)" /></strong> 个正式可索引页面。返回 <a href="https://jichangssr.vip/">机场SSR 首页</a> 或 <a href="/sitemap-index.xml">网站地图索引</a>。
              </p>
              <table>
                <thead>
                  <tr>
                    <th class="num">#</th>
                    <th>页面 URL</th>
                  </tr>
                </thead>
                <tbody>
                  <xsl:for-each select="sitemap:urlset/sitemap:url">
                    <tr>
                      <td class="num"><xsl:value-of select="position()" /></td>
                      <td>
                        <a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc" /></a>
                      </td>
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
            </xsl:otherwise>
          </xsl:choose>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
