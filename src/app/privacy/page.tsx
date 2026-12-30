import { InfoPage } from "@/components/layout/InfoPage";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy Policy", description: "How Goblintown and Kasdan Co. collect, use and protect personal information.", path: "/privacy" });

export default function PrivacyPage() {
  return (
    <InfoPage eyebrow="Policies" title="Privacy Policy" intro="Your trust matters more to us than any treasure in Gribble's vault." updated="December 2026 (draft — pending legal review)">
      <p>
        This draft policy describes how {site.company} (&ldquo;we&rdquo;) handles personal information through the Goblintown website. It is written with Canada&rsquo;s Personal Information
        Protection and Electronic Documents Act (PIPEDA) and Canada&rsquo;s Anti-Spam Legislation (CASL) in mind, and must be reviewed by qualified counsel before launch.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>Information you choose to submit through forms: name, email, phone, preferred dates and messages.</li>
        <li>Mailing-list sign-ups, with a record of your express consent.</li>
        <li>Basic technical information needed to run the website securely.</li>
      </ul>
      <h2>Children&rsquo;s privacy</h2>
      <p>
        Goblintown is for families, so our forms are addressed to parents and guardians. We do not knowingly collect personal information from children. The online Adventurer&rsquo;s Guild
        prototype stores progress only in your own browser and asks for an invented adventurer name — never an email, photo or real full name. Any future accounts will be managed by a
        parent or guardian.
      </p>
      <h2>How we use it</h2>
      <ul>
        <li>To respond to inquiries and arrange birthdays, groups and visits.</li>
        <li>To send Adventurer&rsquo;s Guild emails if you have opted in. Every email includes an unsubscribe link and our contact details.</li>
        <li>To improve the website and the attraction.</li>
      </ul>
      <p>We never sell personal information.</p>
      <h2>Payments</h2>
      <p>Card details are never entered on this website. Live payments, when enabled, are processed by our payment provider under its own security standards.</p>
      <h2>Your choices</h2>
      <p>
        You may request access to, correction of or deletion of your personal information, and withdraw consent at any time, by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </InfoPage>
  );
}
