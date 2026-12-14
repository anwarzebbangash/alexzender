// src/app/terms/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Disclaimer",
  description: "Terms of use and disclaimer for AlexxTech (alexxtech.com).",
};

export default function TermsPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 prose dark:prose-invert">
      <h1>Terms and Disclaimer</h1>
      <p>Last updated: December 14, 2026</p>

      <p>
        By using <strong>AlexxTech</strong> (
        <a href="https://www.alexxtech.com">https://www.alexxtech.com</a>), you
        agree to these terms.
      </p>

      <h2>Educational Content</h2>
      <p>
        The tutorials on AlexxTech are for learning purposes only. We work to
        keep the information accurate, but we do not guarantee that every code
        example will work in every situation. Always test code in a safe
        environment before using it in production.
      </p>

      <h2>Disclaimer</h2>
      <p>
        AlexxTech is not responsible for any loss or damage caused by using the
        information on this site. Links to other websites are provided for
        convenience; we do not control those websites and are not responsible
        for their content.
      </p>

      <h2>Copyright</h2>
      <p>
        All content on AlexxTech belongs to AlexxTech unless stated otherwise.
        You may share links to our articles, but please do not copy full
        articles without permission.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Contact us at{" "}
        <a href="mailto:iam777khan@gmail.com">iam777khan@gmail.com</a>.
      </p>
    </main>
  );
}
