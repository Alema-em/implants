import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/layout/PolicyPage";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PolicyPage
      eyebrow="Legal"
      title="Privacy policy"
      related={[
        { label: "Terms of service", to: "/terms" },
        { label: "Contact us", to: "/contact" },
      ]}
    >
      <PolicyPage.Section title="Overview">
        <PolicyPage.P>
          {BRAND.name} ({BRAND.nurseryCredit}) respects your privacy. This policy describes how we
          collect and use information when you shop with us.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Information we collect">
        <PolicyPage.P>
          Name, email, phone number, and shipping address when you place an order. Payment details
          are processed securely by Razorpay — we do not store card or UPI credentials.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="How we use it">
        <PolicyPage.P>
          To fulfil orders, send shipping updates, respond to support requests, and improve our
          products. We do not sell your personal data to third parties.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Your rights">
        <PolicyPage.P>
          You may request access to or deletion of your data by contacting{" "}
          <a href={`mailto:${BRAND.supportEmail}`} className="text-charcoal underline-offset-2 hover:underline">
            {BRAND.supportEmail}
          </a>
          .
        </PolicyPage.P>
      </PolicyPage.Section>
    </PolicyPage>
  );
}
