import { PageLayout } from '@/components/PageLayout';
import { PageHeader } from '@/components/PageHeader';

const Terms = () => {
  return (
    <PageLayout>
      <PageHeader
        title="Terms & Conditions"
        description="Please read these terms carefully before using our website or making a purchase."
      />

      <section className="py-16 md:py-24">
        <div className="container max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-8">
              <strong>Last Updated:</strong> January 2024
            </p>

            <h2 className="font-serif text-2xl mb-4">1. Agreement to Terms</h2>
            <p className="text-muted-foreground mb-6">
              By accessing or using the aluune website (aluune.com) and purchasing our products, you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you may not access the website or purchase our products.
            </p>

            <h2 className="font-serif text-2xl mb-4">2. Eligibility</h2>
            <p className="text-muted-foreground mb-6">
              You must be at least 18 years old or have the consent of a parent or guardian to use our website and make purchases. By using our website, you represent and warrant that you meet this eligibility requirement.
            </p>

            <h2 className="font-serif text-2xl mb-4">3. Products and Descriptions</h2>
            <p className="text-muted-foreground mb-4">
              We strive to provide accurate product descriptions, images, and pricing. However:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Product colors may vary slightly due to monitor display differences</li>
              <li>We reserve the right to correct any errors or inaccuracies in product information</li>
              <li>Product availability is subject to change without notice</li>
              <li>Results from skincare products may vary between individuals</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">4. Pricing and Payment</h2>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>All prices are listed in Indian Rupees (INR) unless otherwise specified</li>
              <li>Prices are subject to change without prior notice</li>
              <li>We accept payment via credit cards, debit cards, UPI, net banking, and other payment methods as displayed at checkout</li>
              <li>Payment must be received in full before order shipment</li>
              <li>We reserve the right to refuse or cancel orders for any reason, including pricing errors</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">5. Orders and Cancellations</h2>
            <p className="text-muted-foreground mb-4">
              When you place an order:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>You will receive an order confirmation email with your order details</li>
              <li>Orders can be cancelled within 24 hours of placement, before shipment</li>
              <li>Once an order has shipped, it cannot be cancelled (please refer to our Return Policy)</li>
              <li>We reserve the right to limit order quantities</li>
              <li>We may cancel orders due to product unavailability, pricing errors, or suspected fraud</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">6. Shipping and Delivery</h2>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>We ship to addresses within India. International shipping may be available for select locations.</li>
              <li>Estimated delivery times are provided at checkout but are not guaranteed</li>
              <li>Shipping charges are calculated based on delivery location and order value</li>
              <li>Free shipping may be offered on orders above a certain value as displayed on our website</li>
              <li>Risk of loss and title for products pass to you upon delivery to the carrier</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">7. Returns and Refunds</h2>
            <p className="text-muted-foreground mb-6">
              Please refer to our separate Refund Policy for detailed information about returns, exchanges, and refunds. By making a purchase, you agree to the terms outlined in our Refund Policy.
            </p>

            <h2 className="font-serif text-2xl mb-4">8. aluune Rewards Program</h2>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Participation in the Rewards Program is free and voluntary</li>
              <li>Points are earned on eligible purchases and have no cash value</li>
              <li>Points may expire after 12 months of account inactivity</li>
              <li>We reserve the right to modify or terminate the program at any time</li>
              <li>Points earned through fraudulent activity will be forfeited</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">9. Intellectual Property</h2>
            <p className="text-muted-foreground mb-6">
              All content on this website, including but not limited to text, graphics, logos, images, product descriptions, and software, is the property of aluune and is protected by intellectual property laws. You may not reproduce, distribute, modify, or create derivative works without our express written permission.
            </p>

            <h2 className="font-serif text-2xl mb-4">10. User Accounts</h2>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>You are responsible for maintaining the confidentiality of your account credentials</li>
              <li>You are responsible for all activities that occur under your account</li>
              <li>You must provide accurate and complete information when creating an account</li>
              <li>We reserve the right to suspend or terminate accounts that violate these terms</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">11. Prohibited Activities</h2>
            <p className="text-muted-foreground mb-4">
              You agree not to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Use the website for any unlawful purpose</li>
              <li>Attempt to gain unauthorized access to any part of the website</li>
              <li>Interfere with the proper functioning of the website</li>
              <li>Submit false or misleading information</li>
              <li>Engage in fraudulent transactions</li>
              <li>Resell our products without authorization</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">12. Disclaimer of Warranties</h2>
            <p className="text-muted-foreground mb-6">
              Our products are provided "as is" without warranties of any kind, either express or implied. While we strive for product quality, we do not guarantee that our products will meet your specific expectations or that results will be achieved. Skincare results vary by individual. Always perform a patch test before using new products.
            </p>

            <h2 className="font-serif text-2xl mb-4">13. Limitation of Liability</h2>
            <p className="text-muted-foreground mb-6">
              To the maximum extent permitted by law, aluune shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our website or products. Our total liability shall not exceed the amount you paid for the product giving rise to the claim.
            </p>

            <h2 className="font-serif text-2xl mb-4">14. Governing Law</h2>
            <p className="text-muted-foreground mb-6">
              These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Delhi, India.
            </p>

            <h2 className="font-serif text-2xl mb-4">15. Changes to Terms</h2>
            <p className="text-muted-foreground mb-6">
              We reserve the right to modify these Terms and Conditions at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website after any changes constitutes acceptance of the modified terms.
            </p>

            <h2 className="font-serif text-2xl mb-4">16. Contact Information</h2>
            <p className="text-muted-foreground mb-4">
              For questions about these Terms and Conditions, please contact us:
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

export default Terms;
