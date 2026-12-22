import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/Contact/ContactForm";
import FaqSection from "@/components/Contact/FaqSection";
import ContactArt from "@/components/illustrations/ContactArt";
import { RevealGroup, RevealItem } from "@/components/Motion/Reveal";
import PageContainer from "@/components/Shared/PageContainer";
import PageHeader from "@/components/Shared/PageHeader";
import { Card } from "@/components/ui/card";
import { CONTACT } from "@/lib/constants";

export const metadata: Metadata = { title: "Contact us" };

const INFO = [
  {
    icon: Mail,
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: CONTACT.phone,
    href: `tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`,
  },
  { icon: MapPin, label: "Address", value: CONTACT.address },
  { icon: Clock, label: "Support hours", value: CONTACT.hours },
];

export default function ContactPage() {
  return (
    <PageContainer className="space-y-10">
      <PageHeader
        variant="band"
        title="Contact us"
        description="Questions about an order, a listing or becoming a seller? We're happy to help."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        art={<ContactArt />}
      />

      <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {INFO.map(({ icon: Icon, label, value, href }) => (
          <RevealItem key={label} className="h-full">
            <Card className="h-full flex-row items-center gap-4 p-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                <Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{label}</p>
                {href ? (
                  <a
                    href={href}
                    className="block truncate text-sm font-semibold hover:text-primary"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="text-sm font-semibold">{value}</p>
                )}
              </div>
            </Card>
          </RevealItem>
        ))}
      </RevealGroup>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <ContactForm />
        <FaqSection />
      </div>
    </PageContainer>
  );
}
