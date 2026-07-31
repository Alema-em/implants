import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/layout/PolicyPage";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/shipping")({
  component: ShippingPage,
});

function ShippingPage() {
  return (
    <PolicyPage
      eyebrow="Support"
      title="Shipping"
      related={[
        { label: "Track your order", to: "/track" },
        { label: "Returns & exchanges", to: "/returns" },
        { label: "FAQ", to: "/faq" },
      ]}
    >
      <PolicyPage.Section title="Delivery">
        <PolicyPage.P>
          All orders ship from our studio in {BRAND.fullLocation}. We deliver across India via
          trusted courier partners. Flat shipping <strong className="text-charcoal">₹149</strong>{" "}
          nationwide.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Processing time">
        <PolicyPage.P>
          Orders are packed within <strong className="text-charcoal">1–2 business days</strong>.
          You will receive tracking details by email and SMS once shipped.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Delivery time">
        <PolicyPage.P>
          Typically <strong className="text-charcoal">3–7 business days</strong> after dispatch,
          depending on your city. Remote and north-east areas may take longer.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Fragile goods">
        <PolicyPage.P>
          Ceramics are double-boxed with protective padding. If your order arrives damaged, contact us
          within 48 hours with photos — see our{" "}
          <a href="/returns" className="text-charcoal underline-offset-2 hover:underline">
            returns policy
          </a>
          .
        </PolicyPage.P>
      </PolicyPage.Section>
    </PolicyPage>
  );
}
