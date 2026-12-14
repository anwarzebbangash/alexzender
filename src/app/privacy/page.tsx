// src/app/privacy/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for AlexxTech (alexxtech.com).",
};

export default function PrivacyPolicy() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 prose dark:prose-invert">
      <h1>Privacy Policy</h1>
      <p>Last updated: December 14, 2026</p>

      <p>
        At <strong>AlexxTech</strong> (
        <a href="https://www.alexxtech.com">https://www.alexxtech.com</a>), one
        of our main priorities is the privacy of our visitors. This Privacy
        Policy explains what information we collect and how we use it.
      </p>

      <h2>Information We Collect</h2>
      <p>
        When you contact us through our contact form or email, we may receive
        your name, email address, and the contents of your message. Like most
        websites, we may also collect basic technical information such as your
        browser type, device, and pages visited, to understand how the site is
        used and to improve it.
      </p>

      <h2>Cookies and Google AdSense</h2>
      <p>
        AlexxTech uses cookies to improve your experience. Google, as a
        third-party vendor, uses cookies to serve ads on AlexxTech.
        Google&apos;s use of advertising cookies enables it and its partners to
        serve ads based on your visits to this and other websites.
      </p>
      <p>
        You may opt out of personalized advertising by visiting{" "}
        <a
          href="https://adssettings.google.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Ads Settings
        </a>
        .
      </p>
      <p>
        You can also disable cookies in your browser settings. Some parts of
        the site may not work correctly if cookies are disabled.
      </p>

      <h2>Third-Party Links</h2>
      <p>
        Our articles may link to other websites. We are not responsible for the
        privacy practices of those websites.
      </p>

      <h2>Children&apos;s Information</h2>
      <p>
        AlexxTech does not knowingly collect personal information from children
        under 13. If you believe your child has provided such information on
        our website, please contact us and we will remove it promptly.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Changes will be
        posted on this page with a new &quot;Last updated&quot; date.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you have questions about this Privacy Policy, contact us at{" "}
        <a href="mailto:iam777khan@gmail.com">iam777khan@gmail.com</a> or
        through our <Link href="/contact">Contact page</Link>.
      </p>
    </main>
  );
}
