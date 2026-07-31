import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/layout/PolicyPage";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/faq")({
  component: FaqPage,
});

function FaqPage() {
  return (
    <PolicyPage
      eyebrow="Support"
      title="FAQ"
      related={[
        { label: "Shipping", to: "/shipping" },
        { label: "Returns & exchanges", to: "/returns" },
        { label: "Contact us", to: "/contact" },
      ]}
    >
      <PolicyPage.Section title="Orders & payment">
        <PolicyPage.P>
          <strong className="text-charcoal">How do I place an order?</strong>
          <br />
          Add items to your bag, proceed to checkout, and pay securely via Razorpay (UPI, cards,
          netbanking). All orders are prepaid.
        </PolicyPage.P>
        <PolicyPage.P>
          <strong className="text-charcoal">Are prices inclusive of GST?</strong>
          <br />
          Yes. {BRAND.gstNote}.
        </PolicyPage.P>
        <PolicyPage.P>
          <strong className="text-charcoal">Can I track my order?</strong>
          <br />
          Yes — use our{" "}
          <a href="/track" className="text-charcoal underline-offset-2 hover:underline">
            order tracking page
          </a>{" "}
          with your order number and email or phone.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Shipping">
        <PolicyPage.P>
          <strong className="text-charcoal">Where do you ship?</strong>
          <br />
          {BRAND.shippingNote}. Flat shipping ₹149 nationwide.
        </PolicyPage.P>
        <PolicyPage.P>
          <strong className="text-charcoal">How long does delivery take?</strong>
          <br />
          Orders are packed within 1–2 business days. Delivery typically takes 3–7 business days
          depending on your city.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Products">
        <PolicyPage.P>
          <strong className="text-charcoal">Are the planters suitable for outdoor use?</strong>
          <br />
          Each product page lists placement (indoor, outdoor, or both). Follow care instructions
          for your climate.
        </PolicyPage.P>
        <PolicyPage.P>
          <strong className="text-charcoal">Do planters have drainage holes?</strong>
          <br />
          Most pieces include drainage — check the product details on each page.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Returns">
        <PolicyPage.P>
          <strong className="text-charcoal">What if my order arrives damaged?</strong>
          <br />
          Contact us within 48 hours with photos. We will arrange a replacement or refund. See our{" "}
          <a href="/returns" className="text-charcoal underline-offset-2 hover:underline">
            returns policy
          </a>
          .
        </PolicyPage.P>
      </PolicyPage.Section>
    </PolicyPage>
  );
}
