import type { Metadata } from "next";
import PageContainer from "@/components/Shared/PageContainer";
import PageHeader from "@/components/Shared/PageHeader";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = { title: "Terms & Conditions" };

const SECTIONS = [
  {
    title: "Accepting these terms",
    body: `By creating an account or using ${SITE.name}, you agree to these terms. If you don't agree, please don't use the platform.`,
  },
  {
    title: "Accounts",
    body: "You must give accurate information and keep your password safe. You are responsible for everything that happens under your account. We may suspend accounts that break these terms.",
  },
  {
    title: "Buying and payments",
    body: "Payments are processed by Stripe. The price you pay is the price shown on the listing, calculated on our server. An order is confirmed only after we verify your payment.",
  },
  {
    title: "Selling and listings",
    body: "Sellers must be approved by an admin before listing. Every listing is reviewed before it appears publicly, and editing an approved listing sends it back for review. Describe items honestly and accurately.",
  },
  {
    title: "Prohibited items",
    body: "You may not list stolen, counterfeit, illegal or dangerous goods, or anything that misleads buyers. We may remove such listings without notice.",
  },
  {
    title: "Delivery and refunds",
    body: "Sellers must ship confirmed orders promptly. Buyers confirm delivery once they receive the item. A buyer may request a refund while an order is confirmed or shipped, and an admin reviews each request.",
  },
  {
    title: "Reviews",
    body: "Only buyers with a delivered order can review, once per order. Reviews must be honest. We may remove abusive or fraudulent reviews.",
  },
  {
    title: "Limitation of liability",
    body: `${SITE.name} connects buyers and sellers. We are not the seller of listed items and are not liable for the condition of items beyond what these terms and the law require.`,
  },
  {
    title: "Changes to these terms",
    body: "We may update these terms from time to time. Continued use of the platform after changes means you accept them.",
  },
  {
    title: "Contact",
    body: "Questions about these terms? Reach us from the Contact page.",
  },
];

export default function TermsPage() {
  return (
    <PageContainer className="max-w-3xl space-y-8">
      <PageHeader
        title="Terms & Conditions"
        description="Last updated: 19 December 2026"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
      />
      <div className="space-y-8">
        {SECTIONS.map((s, i) => (
          <section key={s.title} className="space-y-2">
            <h2 className="font-heading text-xl font-semibold">
              {i + 1}. {s.title}
            </h2>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              {s.body}
            </p>
          </section>
        ))}
      </div>
    </PageContainer>
  );
}
