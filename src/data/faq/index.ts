import { faqCategories, type FaqCategorySlug, type FaqItem } from './types';
import { faqItemsPart1 } from './faqPart1';
import { faqItemsPart2 } from './faqPart2';

export { faqCategories, type FaqCategorySlug, type FaqItem };

export const allFaqs: FaqItem[] = [...faqItemsPart1, ...faqItemsPart2].sort(
  (a, b) => a.number - b.number
);

export function getFaqsByCategory(slug: FaqCategorySlug): FaqItem[] {
  return allFaqs.filter((item) => item.categorySlug === slug);
}

export function getFaqsByIds(ids: string[]): FaqItem[] {
  const idSet = new Set(ids);
  return allFaqs.filter((item) => idSet.has(item.id));
}

export function getFaqsForArticleUrl(articleUrl: string): FaqItem[] {
  return allFaqs.filter(
    (item) =>
      item.relatedArticleUrl === articleUrl || item.secondaryArticleUrl === articleUrl
  );
}
