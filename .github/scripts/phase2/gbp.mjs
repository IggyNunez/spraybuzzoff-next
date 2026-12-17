/**
 * Google Business Profile data for the monthly SEO digest.
 * Uses the shared OAuth token (needs the business.manage scope) on the
 * Plain Talk Cloud project, which Google allowlisted for these APIs on 2026-12-16.
 */
import { googleFetch } from "./google-auth.mjs";

const METRICS = [
  "BUSINESS_IMPRESSIONS_DESKTOP_MAPS",
  "BUSINESS_IMPRESSIONS_MOBILE_MAPS",
  "BUSINESS_IMPRESSIONS_DESKTOP_SEARCH",
  "BUSINESS_IMPRESSIONS_MOBILE_SEARCH",
  "CALL_CLICKS",
  "BUSINESS_DIRECTION_REQUESTS",
  "WEBSITE_CLICKS",
];

const range = (iso, key) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `&dailyRange.${key}.year=${y}&dailyRange.${key}.month=${m}&dailyRange.${key}.day=${d}`;
};

export function sumMetrics(data) {
  const t = Object.fromEntries(METRICS.map((m) => [m, 0]));
  for (const series of data?.multiDailyMetricTimeSeries || []) {
    for (const metric of series.dailyMetricTimeSeries || []) {
      if (!(metric.dailyMetric in t)) continue;
      for (const point of metric.timeSeries?.datedValues || []) t[metric.dailyMetric] += Number(point.value || 0);
    }
  }
  return {
    mapViews: t.BUSINESS_IMPRESSIONS_DESKTOP_MAPS + t.BUSINESS_IMPRESSIONS_MOBILE_MAPS,
    searchViews: t.BUSINESS_IMPRESSIONS_DESKTOP_SEARCH + t.BUSINESS_IMPRESSIONS_MOBILE_SEARCH,
    calls: t.CALL_CLICKS,
    directions: t.BUSINESS_DIRECTION_REQUESTS,
    websiteClicks: t.WEBSITE_CLICKS,
  };
}

export const countSince = (reviews, sinceIso) => (reviews || []).filter((r) => (r.createTime || "") >= sinceIso).length;

async function performance(accessToken, location, start, end) {
  const url =
    `https://businessprofileperformance.googleapis.com/v1/${location}:fetchMultiDailyMetricsTimeSeries?` +
    METRICS.map((m) => `dailyMetrics=${m}`).join("&") +
    range(start, "startDate") +
    range(end, "endDate");
  return sumMetrics(await googleFetch(url, { accessToken }));
}

/** account: "accounts/123", location: "locations/456". Throws on any failure. */
export async function fetchGbp(accessToken, { account, location }, { currStart, currEnd, prevStart, prevEnd }) {
  if (!account || !location) throw new Error("Business Profile account/location not configured");
  const [curr, prev, reviews] = await Promise.all([
    performance(accessToken, location, currStart, currEnd),
    performance(accessToken, location, prevStart, prevEnd),
    // shortcut: newest 50 reviews only, so "new reviews" caps at 50 a month; page through if a client ever gets more.
    googleFetch(`https://mybusiness.googleapis.com/v4/${account}/${location}/reviews?pageSize=50&orderBy=updateTime%20desc`, { accessToken })
      // Reviews live on the older v4 API; if it fails, keep the performance numbers.
      .catch((err) => (console.error("[gbp] reviews unavailable:", String(err.message).slice(0, 300)), null)),
  ]);
  return {
    curr,
    prev,
    reviewsOk: Boolean(reviews),
    rating: reviews?.averageRating ?? null,
    totalReviews: reviews?.totalReviewCount ?? 0,
    newReviews: countSince(reviews?.reviews, currStart),
  };
}

/** Prints every account and location the token can see (business names and ids only). */
export async function listLocations(accessToken) {
  const { accounts = [] } = await googleFetch("https://mybusinessaccountmanagement.googleapis.com/v1/accounts", { accessToken });
  console.log(`[gbp] ${accounts.length} account(s)`);
  for (const a of accounts) {
    console.log(`[gbp] ${a.name} · ${a.accountName} · ${a.type}`);
    const { locations = [] } = await googleFetch(
      `https://mybusinessbusinessinformation.googleapis.com/v1/${a.name}/locations?readMask=name,title,websiteUri&pageSize=100`,
      { accessToken },
    );
    for (const l of locations) console.log(`[gbp]   ${l.name} · ${l.title} · ${l.websiteUri || "no website"}`);
  }
}
