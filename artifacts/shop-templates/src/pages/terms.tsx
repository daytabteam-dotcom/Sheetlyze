import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-10">
          <ArrowLeft className="w-4 h-4" />
          Back to Store
        </Link>

        <h1 className="text-4xl font-bold text-foreground mb-2">Terms and Conditions</h1>
        <p className="text-sm text-muted-foreground mb-10">Effective Date: March 24, 2026</p>

        <div className="prose prose-green max-w-none text-foreground space-y-8">

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">1. Product Purchase</h2>
            <ul className="space-y-2 text-muted-foreground list-disc list-inside">
              <li>Each template is sold as a one-time payment of $30.</li>
              <li>Upon successful payment, you will receive a download link for your Google Sheet template(s).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">2. No Refund Policy</h2>
            <ul className="space-y-2 text-muted-foreground list-disc list-inside">
              <li>All purchases are final. Due to the nature of digital products, we do not offer refunds.</li>
              <li>Please review product descriptions, screenshots, and videos before purchasing.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">3. License & Usage</h2>
            <ul className="space-y-2 text-muted-foreground list-disc list-inside">
              <li>Purchased templates are for personal or business use only.</li>
              <li>You may not resell, redistribute, or claim ownership of the templates.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">4. Payment Processing</h2>
            <ul className="space-y-2 text-muted-foreground list-disc list-inside">
              <li>Payments are securely processed through Paddle.</li>
              <li>You are responsible for providing accurate payment information.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">5. Download Access</h2>
            <ul className="space-y-2 text-muted-foreground list-disc list-inside">
              <li>Download links will be provided after payment confirmation.</li>
              <li>Links may expire after a set period; please download promptly.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">6. Limitation of Liability</h2>
            <ul className="space-y-2 text-muted-foreground list-disc list-inside">
              <li>We are not liable for any indirect, incidental, or consequential damages arising from the use of our templates.</li>
              <li>Templates are provided "as-is."</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">7. Governing Law</h2>
            <p className="text-muted-foreground">These terms are governed by the laws of Turkey. By purchasing, you agree to comply with all applicable laws regarding digital products.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">8. Contact</h2>
            <p className="text-muted-foreground">For questions regarding these Terms & Conditions, contact us at:</p>
            <p className="mt-2">
              <strong className="text-foreground">Email:</strong>{" "}
              <a href="mailto:aidaramezanitr@gmail.com" className="text-primary hover:underline">aidaramezanitr@gmail.com</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
