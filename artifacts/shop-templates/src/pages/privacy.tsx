import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-10">
          <ArrowLeft className="w-4 h-4" />
          Back to Store
        </Link>

        <h1 className="text-4xl font-bold text-foreground mb-2">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mb-10">Effective Date: March 24, 2026</p>

        <div className="prose prose-green max-w-none text-foreground space-y-8">
          <p className="text-muted-foreground text-lg leading-relaxed">
            Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your information when you purchase digital products from our website.
          </p>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">1. Information We Collect</h2>
            <ul className="space-y-2 text-muted-foreground">
              <li><strong className="text-foreground">Payment Information:</strong> All payments are processed securely through Paddle. We do not store your credit card details.</li>
              <li><strong className="text-foreground">Email Address:</strong> If you provide your email to receive your download link, we will only use it to send the purchased product and related purchase information.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">2. How We Use Your Information</h2>
            <ul className="space-y-2 text-muted-foreground list-disc list-inside">
              <li>To process your payment and deliver your Google Sheet templates.</li>
              <li>To send purchase confirmation emails if an email is provided.</li>
              <li>We do not sell, share, or trade your personal information, except for payment processing through Paddle.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">3. Cookies and Tracking</h2>
            <p className="text-muted-foreground">We may use basic cookies to improve website functionality, but we do not track personal data for marketing purposes.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">4. Data Security</h2>
            <p className="text-muted-foreground">We implement industry-standard security measures, including encryption, to protect sensitive payment information.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">5. Children's Privacy</h2>
            <p className="text-muted-foreground">Our website is not intended for children under 13, and we do not knowingly collect data from them.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">6. Contact Us</h2>
            <p className="text-muted-foreground">If you have questions about this Privacy Policy, you can contact us at:</p>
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
