import { PageLayout } from '@/components/PageLayout';
import { PageHeader } from '@/components/PageHeader';

const Privacy = () => {
  return (
    <PageLayout>
      <PageHeader
        title="Privacy Policy"
        description="Your privacy matters to us. Learn how we collect, use, and protect your personal information."
      />

      <section className="py-16 md:py-24">
        <div className="container max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-8">
              <strong>Last Updated:</strong> January 2024
            </p>

            <h2 className="font-serif text-2xl mb-4">1. Introduction</h2>
            <p className="text-muted-foreground mb-6">
              Welcome to aluune ("Company", "we", "our", "us"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website aluune.com and make purchases from us.
            </p>

            <h2 className="font-serif text-2xl mb-4">2. Information We Collect</h2>
            <p className="text-muted-foreground mb-4">
              We collect information that you provide directly to us, including:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Personal Information:</strong> Name, email address, phone number, shipping address, billing address</li>
              <li><strong>Payment Information:</strong> Credit card details, UPI IDs, payment gateway tokens (processed securely through our payment partners)</li>
              <li><strong>Account Information:</strong> Username, password, purchase history, wishlist items</li>
              <li><strong>Communication Data:</strong> Messages you send us, customer service inquiries, product reviews</li>
              <li><strong>Rewards Program Data:</strong> Points balance, redemption history, tier status</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">3. Automatically Collected Information</h2>
            <p className="text-muted-foreground mb-4">
              When you visit our website, we automatically collect certain information:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Device Information:</strong> IP address, browser type, operating system, device identifiers</li>
              <li><strong>Usage Data:</strong> Pages visited, time spent on pages, click patterns, referring URLs</li>
              <li><strong>Location Data:</strong> General geographic location based on IP address</li>
              <li><strong>Cookies and Tracking:</strong> We use cookies and similar technologies as described in our Cookie Policy</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">4. How We Use Your Information</h2>
            <p className="text-muted-foreground mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Process and fulfill your orders, including shipping and delivery</li>
              <li>Send order confirmations, shipping updates, and delivery notifications</li>
              <li>Manage your account and provide customer support</li>
              <li>Administer the aluune Rewards Program</li>
              <li>Send promotional communications (with your consent)</li>
              <li>Personalize your shopping experience and product recommendations</li>
              <li>Improve our website, products, and services</li>
              <li>Detect and prevent fraud and unauthorized transactions</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">5. Information Sharing</h2>
            <p className="text-muted-foreground mb-4">
              We may share your information with:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Service Providers:</strong> Shipping carriers, payment processors, email service providers, analytics providers</li>
              <li><strong>Business Partners:</strong> For joint marketing initiatives (with your consent)</li>
              <li><strong>Legal Requirements:</strong> When required by law, court order, or government authority</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
            </ul>
            <p className="text-muted-foreground mb-6">
              We do not sell, rent, or trade your personal information to third parties for their marketing purposes.
            </p>

            <h2 className="font-serif text-2xl mb-4">6. Data Security</h2>
            <p className="text-muted-foreground mb-6">
              We implement appropriate technical and organizational security measures to protect your personal information, including SSL encryption, secure payment processing, regular security audits, and access controls. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2 className="font-serif text-2xl mb-4">7. Your Rights</h2>
            <p className="text-muted-foreground mb-4">
              You have the right to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Access and receive a copy of your personal data</li>
              <li>Correct inaccurate or incomplete data</li>
              <li>Request deletion of your personal data</li>
              <li>Opt-out of marketing communications</li>
              <li>Withdraw consent where processing is based on consent</li>
              <li>Lodge a complaint with a supervisory authority</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">8. Data Retention</h2>
            <p className="text-muted-foreground mb-6">
              We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required by law. Order and transaction data is typically retained for 7 years for accounting and legal purposes.
            </p>

            <h2 className="font-serif text-2xl mb-4">9. Children's Privacy</h2>
            <p className="text-muted-foreground mb-6">
              Our website is not intended for children under 18 years of age. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.
            </p>

            <h2 className="font-serif text-2xl mb-4">10. Changes to This Policy</h2>
            <p className="text-muted-foreground mb-6">
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. We encourage you to review this Privacy Policy periodically.
            </p>

            <h2 className="font-serif text-2xl mb-4">11. Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="bg-muted/50 p-6 rounded-lg text-muted-foreground">
              <p><strong>aluune Skincare</strong></p>
              <p>Email: info@aluune.com</p>
              <p>Phone: +91 95186 23489</p>
              <p>Address: Delhi, India</p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Privacy;
