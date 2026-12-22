import { Suspense } from "react";
import CtaSection from "@/components/Home/CtaSection";
import FeaturedListings, {
  FeaturedFallback,
} from "@/components/Home/FeaturedListings";
import HeroSection from "@/components/Home/HeroSection";
import HowItWorks from "@/components/Home/HowItWorks";
import PopularCategories, {
  CategoriesFallback,
} from "@/components/Home/PopularCategories";
import Testimonials from "@/components/Home/Testimonials";
import WhyChooseUs from "@/components/Home/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Suspense fallback={<FeaturedFallback />}>
        <FeaturedListings />
      </Suspense>
      <HowItWorks />
      <Suspense fallback={<CategoriesFallback />}>
        <PopularCategories />
      </Suspense>
      <WhyChooseUs />
      <Suspense fallback={null}>
        <Testimonials />
      </Suspense>
      <CtaSection />
    </>
  );
}
