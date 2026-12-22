import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";

const FAQS = [
  {
    q: "How do I buy an item?",
    a: "Open a listing, press Buy Now, confirm your shipping details and pay securely through Stripe. The seller is notified as soon as your payment is verified.",
  },
  {
    q: "How do I become a seller?",
    a: "Register as a seller or apply from your dashboard with your business details and an ID document. An admin reviews it, and once approved you can create listings.",
  },
  {
    q: "Why is my listing not visible?",
    a: "Every new or edited listing is reviewed by an admin first. You'll get a notification when it is approved or rejected, with a reason.",
  },
  {
    q: "Can I get a refund?",
    a: "Yes. You can request a refund while an order is confirmed or shipped. An admin reviews the request, and approved refunds go back to your original payment method.",
  },
  {
    q: "When can I leave a review?",
    a: "After you mark the order as delivered. You can leave one review per order.",
  },
  {
    q: "What if I leave checkout half-way?",
    a: "Your order stays open and unpaid. You can come back and pay from your order page, or cancel it any time before paying.",
  },
];

export default function FaqSection() {
  return (
    <Card className="gap-2 p-6 sm:p-8">
      <h2 className="font-heading text-2xl font-bold">
        Frequently asked questions
      </h2>
      <Accordion type="single" collapsible className="mt-2">
        {FAQS.map((f, i) => (
          <AccordionItem key={f.q} value={`faq-${i}`}>
            <AccordionTrigger>{f.q}</AccordionTrigger>
            <AccordionContent>{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Card>
  );
}
