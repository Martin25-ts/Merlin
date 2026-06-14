import type { Merchant, RankingItem } from "@/types";

export function topValueMerchants(merchants: Merchant[]): RankingItem[] {
  const lvm = merchants.filter((merchant) => merchant.isLvm);
  const maxCpa = Math.max(0, ...lvm.map((merchant) => merchant.cpa || 0));

  return lvm
    .map((merchant) => {
      const cpaScore = maxCpa ? (merchant.cpa / maxCpa) * 100 : 0;
      const ratingScore = (merchant.rating / 5) * 100;
      return { merchant, score: cpaScore * 0.8 + ratingScore * 0.2 };
    })
    .sort((a, b) => b.score - a.score || b.merchant.cpa - a.merchant.cpa || b.merchant.rating - a.merchant.rating)
    .slice(0, 10)
    .map((item, index) => ({ ...item, rank: index + 1 }));
}

export function topProspectMerchants(merchants: Merchant[]): RankingItem[] {
  const nonLvm = merchants.filter((merchant) => merchant.isNonLvm);
  const maxReviews = Math.max(0, ...nonLvm.map((merchant) => merchant.reviewCount || 0));

  return nonLvm
    .map((merchant) => {
      const ratingScore = (merchant.rating / 5) * 100;
      const reviewScore = maxReviews ? (merchant.reviewCount / maxReviews) * 100 : 0;
      return { merchant, score: ratingScore * 0.6 + reviewScore * 0.4 };
    })
    .sort((a, b) => b.score - a.score || b.merchant.reviewCount - a.merchant.reviewCount || b.merchant.rating - a.merchant.rating)
    .slice(0, 10)
    .map((item, index) => ({ ...item, rank: index + 1 }));
}
