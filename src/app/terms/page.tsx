import { InfoPage } from "@/components/layout/InfoPage";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Terms & Conditions", description: "Terms and conditions for using the Goblintown website.", path: "/terms" });

export default function TermsPage() {
  return (
    <InfoPage eyebrow="Policies" title="Terms & Conditions" intro="Read the small print. Gribble insists." updated="December 2026 (draft — pending legal review)">
      <p>These draft terms govern use of the Goblintown website operated by {site.company}. Admission terms will be published before tickets go on sale.</p>
      <h2>Pre-opening information</h2>
      <p>
        Goblintown is in development. Attractions, characters, quests, menus, packages, prices and policies described on this website are provisional concepts and may change. Nothing on
        this website is an offer to sell admission until tickets are officially on sale.
      </p>
      <h2>Demonstration features</h2>
      <ul>
        <li>Website demonstration gold has no monetary value, cannot be exchanged or redeemed and is not connected to rewards at the physical attraction.</li>
        <li>The booking preview does not reserve tickets or take payment.</li>
        <li>Forms marked as demonstration do not transmit your information.</li>
      </ul>
      <h2>Intellectual property</h2>
      <p>Goblintown, its logo, crest, characters, stories and artwork are original creations of {site.company} and may not be reproduced without permission.</p>
      <h2>Contact</h2>
      <p>
        Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </InfoPage>
  );
}
