import Link from "next/link";
import { InfoPage } from "@/components/layout/InfoPage";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Accessibility", description: "Goblintown's commitment to welcoming every adventurer — at the attraction and on this website.", path: "/accessibility" });

export default function AccessibilityPage() {
  return (
    <InfoPage eyebrow="Every adventurer welcome" title="Accessibility" intro="A kingdom is only magical if everyone can enter it.">
      <h2>At the attraction</h2>
      <p>Goblintown is being designed with accessibility in mind from the beginning. Our intentions include:</p>
      <ul>
        <li>Step-free routes and wheelchair-accessible pathways where the space allows.</li>
        <li>Sensory-friendly sessions with softened lighting and sound (planned).</li>
        <li>Quests that can be enjoyed in many ways — looking, listening, touching and talking.</li>
        <li>Clear wayfinding and team members ready to help.</li>
      </ul>
      <p>Final accessibility features will be confirmed with our location. If you have specific needs, please tell us — it helps us design better.</p>
      <h2>On this website</h2>
      <ul>
        <li>We aim to meet WCAG 2.1 AA and the Accessibility for Ontarians with Disabilities Act (AODA).</li>
        <li>Interactive features work with a keyboard and screen readers, including the realm map, calculator and booking preview.</li>
        <li>Animations respect your device&rsquo;s reduced-motion setting; video never autoplays with sound.</li>
      </ul>
      <h2>Tell us</h2>
      <p>
        Found a barrier? Email <a href={`mailto:${site.email}`}>{site.email}</a> or use our <Link href="/contact">contact form</Link>.
      </p>
    </InfoPage>
  );
}
