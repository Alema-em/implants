import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/layout/PolicyPage";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
});

function TermsPage() {
  return (
    <PolicyPage
      eyebrow="Legal"
      title="Terms of service"
      related={[
        { label: "Privacy policy", to: "/privacy" },
        { label: "Returns & exchanges", to: "/returns" },
        { label: "Contact", to: "/contact" },
      ]}
    >
      <PolicyPage.Section title="Agreement">
        <PolicyPage.P>
          By using {BRAND.name} ({BRAND.nurseryCredit}) and placing an order, you agree to these
          terms. We sell ceramic planters and home objects to customers in India.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Orders">
        <PolicyPage.P>
          All orders are subject to availability. We reserve the right to cancel orders in case of
          pricing errors, stock issues, or suspected fraud. Payment must be completed at checkout via
          our payment partner Razorpay.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Pricing">
        <PolicyPage.P>
          Prices are listed in INR and {BRAND.gstNote.toLowerCase()}. Shipping is charged as shown
          at checkout. We may update prices without notice; confirmed orders are honoured at the
          price paid.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Intellectual property">
        <PolicyPage.P>
          All content on this website — including images, text, and branding — is owned by{" "}
          {BRAND.name} or used under licence. You may not reproduce it without permission.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Limitation of liability">
        <PolicyPage.P>
          Ceramics are fragile. We pack every order with care, but we are not liable for indirect
          damages. Our liability is limited to the value of the product purchased.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Governing law">
        <PolicyPage.P>
          These terms are governed by the laws of India. Disputes are subject to the jurisdiction of
          courts in {BRAND.state}.
        </PolicyPage.P>
      </PolicyPage.Section>
    </PolicyPage>
  );
}
