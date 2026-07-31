import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/layout/PolicyPage";

export const Route = createFileRoute("/care")({
  component: CarePage,
});

function CarePage() {
  return (
    <PolicyPage
      eyebrow="Products"
      title="Care guide"
      related={[
        { label: "Shop planters", to: "/shop" },
        { label: "FAQ", to: "/faq" },
        { label: "Contact us", to: "/contact" },
      ]}
    >
      <PolicyPage.Section title="Daily care">
        <PolicyPage.P>
          Wipe with a soft, damp cloth. Avoid abrasive cleaners — they can dull matte and satin
          glazes over time.
        </PolicyPage.P>
        <PolicyPage.P>
          Use a saucer or tray under planters with drainage holes to protect surfaces from water and
          mineral marks.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Plants & watering">
        <PolicyPage.P>
          Do not leave standing water in the planter for extended periods. Terracotta and unglazed
          ceramics breathe — they may dry faster than plastic pots.
        </PolicyPage.P>
        <PolicyPage.P>
          For indoor plants, lift the inner pot to check moisture rather than watering on a fixed
          schedule.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Outdoor use">
        <PolicyPage.P>
          Pieces marked outdoor or both can be used outside in mild climates. In heavy monsoon or
          frost, bring planters indoors or under cover to prevent cracking.
        </PolicyPage.P>
      </PolicyPage.Section>

      <PolicyPage.Section title="Handling">
        <PolicyPage.P>
          Ceramics chip if knocked. Lift from the base, not the rim. When repotting, pad the work
          surface and avoid tapping tools against the glaze.
        </PolicyPage.P>
      </PolicyPage.Section>
    </PolicyPage>
  );
}
