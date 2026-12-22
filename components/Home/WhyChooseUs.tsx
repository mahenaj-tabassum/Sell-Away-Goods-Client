import { BadgeCheck, ListChecks, Lock, Sparkles, Star } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/Motion/Reveal";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

const BENEFITS = [
  { icon: BadgeCheck, title: "Verified sellers", text: "Every seller submits ID documents and is approved by an admin before listing." },
  { icon: ListChecks, title: "Moderated listings", text: "Each listing is reviewed before it goes live, so you see real, accurate items." },
  { icon: Lock, title: "Secure payments", text: "Pay through Stripe. Amounts come from our database, never from the browser." },
  { icon: Star, title: "Community reviews", text: "Only buyers who received their order can review, so ratings stay honest." },
  { icon: Sparkles, title: "AI shopping assistant", text: "Describe what you need and get matches from real listings, with no made-up results." },
];

export default function WhyChooseUs() {
  return (
    <Section tone="soft">
      <SectionHeading center eyebrow="Built on trust" title="Why choose Sell Away Goods?" description="A safer, tidier alternative to buy-and-sell groups." />
      <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {BENEFITS.map(({ icon: Icon, title, text }, i) => (
          <RevealItem key={title} className={cn("h-full", i < 3 ? "lg:col-span-2" : "lg:col-span-3")}>
            <Card className="h-full flex-row items-start gap-4 p-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                <Icon className="size-6" />
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </Card>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}