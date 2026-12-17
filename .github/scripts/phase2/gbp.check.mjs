// Self-check for gbp.mjs parsing: node .github/scripts/phase2/gbp.check.mjs
import assert from "node:assert/strict";
import { sumMetrics, countSince } from "./gbp.mjs";

const pts = (...v) => ({ timeSeries: { datedValues: v.map((value) => (value == null ? {} : { value: String(value) })) } });
const data = {
  multiDailyMetricTimeSeries: [
    {
      dailyMetricTimeSeries: [
        { dailyMetric: "BUSINESS_IMPRESSIONS_MOBILE_MAPS", ...pts(10, 5) },
        { dailyMetric: "BUSINESS_IMPRESSIONS_DESKTOP_MAPS", ...pts(1) },
        { dailyMetric: "BUSINESS_IMPRESSIONS_MOBILE_SEARCH", ...pts(7, null) },
        { dailyMetric: "CALL_CLICKS", ...pts(2, 3) },
        { dailyMetric: "UNKNOWN_METRIC", ...pts(99) },
      ],
    },
  ],
};
assert.deepEqual(sumMetrics(data), { mapViews: 16, searchViews: 7, calls: 5, directions: 0, websiteClicks: 0 });
assert.deepEqual(sumMetrics(null), { mapViews: 0, searchViews: 0, calls: 0, directions: 0, websiteClicks: 0 });
assert.equal(countSince([{ createTime: "2026-12-02T10:00:00Z" }, { createTime: "2026-11-01T00:00:00Z" }, {}], "2026-11-17"), 1);
console.log("gbp self-check ok");
