import { createFileRoute, Link } from "@tanstack/react-router";
import { PolicyPage } from "@/components/layout/PolicyPage";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  const whatsappDigits = BRAND.whatsapp || BRAND.supportPhone.replace(/\D/g, "");

  return (
    <PolicyPage
      eyebrow="Support"
      title="Customer service"
      related={[
        { label: "Track your order", to: "/track" },
        { label: "Returns & exchanges", to: "/returns" },
        { label: "FAQ", to: "/faq" },
      ]}
    >
      <PolicyPage.Section title="We're here to help">
        <PolicyPage.P>
          Questions about your order, a product, or delivery? Reach our team at Implants Nursery,
          Bareilly. We typically respond within one business day.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Contact">
        <PolicyPage.P>
          <strong className="text-charcoal">Email:</strong>{" "}
          <a href={`mailto:${BRAND.supportEmail}`} className="text-charcoal underline-offset-2 hover:underline">
            {BRAND.supportEmail}
          </a>
        </PolicyPage.P>
        <PolicyPage.P>
          <strong className="text-charcoal">Phone:</strong>{" "}
          <a href={`tel:${BRAND.supportPhone.replace(/\s/g, "")}`} className="text-charcoal underline-offset-2 hover:underline">
            {BRAND.supportPhone}
          </a>
        </PolicyPage.P>
        <PolicyPage.P>
          <strong className="text-charcoal">Hours:</strong> {BRAND.supportHours}
        </PolicyPage.P>
        {whatsappDigits && (
          <PolicyPage.P>
            <strong className="text-charcoal">WhatsApp:</strong>{" "}
            <a
              href={`https://wa.me/${whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
              className="text-charcoal underline-offset-2 hover:underline"
            >
              Message us
            </a>
          </PolicyPage.P>
        )}
      </PolicyPage.Section>

      <PolicyPage.Section title="Studio address">
        <PolicyPage.P>
          Implants Nursery
          <br />
          {BRAND.fullLocation}
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Quick links">
        <PolicyPage.P>
          <Link to="/track" className="text-charcoal underline-offset-2 hover:underline">
            Track an order
          </Link>
          {" · "}
          <Link to="/feedback" className="text-charcoal underline-offset-2 hover:underline">
            Leave feedback
          </Link>
          {" · "}
          <Link to="/returns" className="text-charcoal underline-offset-2 hover:underline">
            Returns policy
          </Link>
        </PolicyPage.P>
      </PolicyPage.Section>
    </PolicyPage>
  );
}
