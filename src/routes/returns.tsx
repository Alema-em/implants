import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/layout/PolicyPage";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/returns")({
  component: ReturnsPage,
});

function ReturnsPage() {
  return (
    <PolicyPage
      eyebrow="Support"
      title="Returns & exchanges"
      related={[
        { label: "Contact us", to: "/contact" },
        { label: "Shipping", to: "/shipping" },
        { label: "FAQ", to: "/faq" },
      ]}
    >
      <PolicyPage.Section title="Our promise">
        <PolicyPage.P>
          We want every piece to arrive as intended. Because ceramics are fragile, please inspect
          your order upon delivery and contact us if anything is wrong.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Damaged in transit">
        <PolicyPage.P>
          Contact us within <strong className="text-charcoal">48 hours</strong> at{" "}
          <a href={`mailto:${BRAND.supportEmail}`} className="text-charcoal underline-offset-2 hover:underline">
            {BRAND.supportEmail}
          </a>{" "}
          with photos of the outer packaging, inner packaging, and the product. We will arrange a
          replacement or full refund — your choice.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Change of mind">
        <PolicyPage.P>
          Unopened, undamaged items in original packaging may be returned within{" "}
          <strong className="text-charcoal">7 days</strong> of delivery. Return shipping is at the
          customer&apos;s cost. Items must be securely re-packed to prevent breakage in transit.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Exchanges">
        <PolicyPage.P>
          Need a different size or piece? Contact us within 7 days. Exchanges are subject to stock
          availability. If the replacement costs more, you pay the difference; if less, we refund
          the balance.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Non-returnable">
        <PolicyPage.P>
          We cannot accept returns on items that have been planted, used outdoors, or damaged after
          delivery due to mishandling.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Refunds">
        <PolicyPage.P>
          Refunds are processed within 5–7 business days to your original payment method after we
          receive and inspect the return. Prepaid orders only — no COD.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="How to start a return">
        <PolicyPage.P>
          Email{" "}
          <a href={`mailto:${BRAND.supportEmail}`} className="text-charcoal underline-offset-2 hover:underline">
            {BRAND.supportEmail}
          </a>{" "}
          with your order number (IMP-000001), reason, and photos. We will send return instructions
          within one business day.
        </PolicyPage.P>
      </PolicyPage.Section>
    </PolicyPage>
  );
}
