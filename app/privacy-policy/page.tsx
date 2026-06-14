import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for Metti Law Firm website contact forms, newsletter signups, and general website inquiries.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={[webPageSchema({ name: "Privacy Policy", description: "Privacy policy for Metti Law Firm website.", path: "/privacy-policy" }), breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Privacy Policy", href: "/privacy-policy" }])]} />
      <PageHero eyebrow="Privacy" title="Privacy Policy." intro="This page explains how website inquiry and newsletter information should be handled." breadcrumbs={[{ name: "Home", href: "/" }, { name: "Privacy Policy", href: "/privacy-policy" }]} />
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="prose-metti mx-auto max-w-4xl rounded-[2.5rem] bg-white p-8 shadow-soft ring-1 ring-ink/8 lg:p-10">
          <h2>Information submitted through this website</h2>
          <p>Users may choose to provide contact information through the website contact form, newsletter form, email, phone, or WhatsApp. This may include name, organization, email address, phone number, and a short description of the inquiry.</p>
          <h2>Use of information</h2>
          <p>Information submitted through this website should be used to respond to inquiries, manage consultation requests, provide requested legal updates, and support communication with the person or organization contacting the firm.</p>
          <h2>Confidentiality notice</h2>
          <p>Submitting a form, sending an email, or contacting the firm through this website does not by itself create a lawyer-client relationship. Users should avoid sending highly sensitive information until a formal engagement has been confirmed.</p>
          <h2>Newsletter</h2>
          <p>Users who subscribe to legal updates may unsubscribe at any time once newsletter functionality is connected to a production email system.</p>
          <h2>Review before launch</h2>
          <p>This privacy policy is a practical website draft and should be reviewed against the firm&#39;s final data-handling process and applicable legal requirements before publication.</p>
          <h2>Contact</h2>
          <p>For privacy-related inquiries, contact {site.name} at {site.email}.</p>
        </div>
      </section>
    </>
  );
}
