import { loadFeatured } from "@/lib/home-data";
import { getSellerReviews } from "@/services/reviews";
import type { Testimonial } from "@/types/review";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import TestimonialsCarousel from "./TestimonialsCarousel";

export default async function Testimonials() {
  let featured;
  try {
    featured = await loadFeatured(8);
  } catch {
    return null;
  }

  const sellers = new Map<string, string>();
  featured.forEach((l) =>
    sellers.set(l.sellerId._id, l.sellerId.businessName || l.sellerId.name),
  );
  const ids = [...sellers.keys()].slice(0, 6);
  if (ids.length === 0) return null;

  const results = await Promise.allSettled(
    ids.map((id) => getSellerReviews(id)),
  );

  const seen = new Set<string>();
  const items: Testimonial[] = [];
  results.forEach((r, i) => {
    if (r.status !== "fulfilled") return;
    for (const rev of r.value.reviews) {
      const comment = rev.comment?.trim() ?? "";
      if (rev.rating < 4 || comment.length < 20 || seen.has(rev._id)) continue;
      seen.add(rev._id);
      const who =
        rev.reviewer ??
        (typeof rev.reviewerId === "object" ? rev.reviewerId : undefined);
      items.push({
        id: rev._id,
        rating: rev.rating,
        comment,
        name: who?.name ?? "Verified buyer",
        image: who?.profileImage ?? null,
        seller: sellers.get(ids[i]) ?? "a seller",
      });
    }
  });

  const top = items.slice(0, 9);
  if (top.length === 0) return null; // nothing to show: hide the section

  return (
    <Section>
      <SectionHeading
        center
        eyebrow="Community voices"
        title="What our buyers say"
      />
      <TestimonialsCarousel items={top} />
    </Section>
  );
}
