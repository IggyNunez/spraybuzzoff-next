import type { Metadata } from "next";
import { TOTAL_REVIEW_COUNT } from "@/lib/reviews";

export const metadata: Metadata = {
  title: "Reviews | Buzz Off Plant-Based Pest Control",
  description:
    `Read ${TOTAL_REVIEW_COUNT} real 5-star reviews from families across the Inland Empire and San Gabriel Valley. See why homeowners trust Buzz Off for 100% plant-based pest control.`,
  alternates: { canonical: "https://www.spraybuzzoff.com/reviews" },
  openGraph: {
    title: "Reviews | Buzz Off Plant-Based Pest Control",
    description:
      `Read ${TOTAL_REVIEW_COUNT} real 5-star reviews from families across the Inland Empire and San Gabriel Valley.`,
    url: "https://www.spraybuzzoff.com/reviews",
  },
};

export default function ReviewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
