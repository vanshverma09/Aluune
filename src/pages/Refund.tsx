import { PageLayout } from '@/components/PageLayout';
import { PageHeader } from '@/components/PageHeader';

const Refund = () => {
  return (
    <PageLayout>
      <PageHeader
        title="Refund Policy"
        description="We want you to be completely satisfied with your purchase. Here's our hassle-free return and refund policy."
      />

      <section className="py-16 md:py-24">
        <div className="container max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-8">
              <strong>Last Updated:</strong> January 2024
            </p>

            <div className="bg-sage/20 p-6 rounded-lg mb-8">
              <p className="text-foreground font-medium mb-2">Our Promise</p>
              <p className="text-muted-foreground">
                At aluune, your satisfaction is our priority. If you're not completely happy with your purchase, we're here to help. We offer a 7-day return policy for most products.
              </p>
            </div>

            <h2 className="font-serif text-2xl mb-4">1. Return Eligibility</h2>
            <p className="text-muted-foreground mb-4">
              To be eligible for a return or refund, your item must meet the following criteria:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>The return request must be initiated within <strong>7 days</strong> of delivery</li>
              <li>The product must be unused and unopened, in its original packaging</li>
              <li>All tags, seals, and protective packaging must be intact</li>
              <li>You must have proof of purchase (order confirmation email or invoice)</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">2. Non-Returnable Items</h2>
            <p className="text-muted-foreground mb-4">
              The following items cannot be returned:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Products that have been opened or used</li>
              <li>Products without original packaging or with damaged packaging (due to customer handling)</li>
              <li>Gift cards and promotional items</li>
              <li>Free samples or gifts with purchase</li>
              <li>Items purchased during final sale or clearance promotions (unless defective)</li>
              <li>Products that show signs of tampering</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">3. Damaged or Defective Products</h2>
            <p className="text-muted-foreground mb-6">
              If you receive a damaged, defective, or incorrect product, please contact us within <strong>48 hours</strong> of delivery with:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Your order number</li>
              <li>Clear photos of the damaged/defective product</li>
              <li>Photos of the packaging showing any damage</li>
              <li>Description of the issue</li>
            </ul>
            <p className="text-muted-foreground mb-6">
              We will arrange a free pickup and provide a full refund or replacement at no extra cost.
            </p>

            <h2 className="font-serif text-2xl mb-4">4. How to Initiate a Return</h2>
            <p className="text-muted-foreground mb-4">
              To start a return:
            </p>
            <ol className="list-decimal pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Email us at <strong>info@aluune.com</strong> with your order number and reason for return</li>
              <li>Our team will review your request within 24-48 hours</li>
              <li>Once approved, you'll receive return instructions and a prepaid shipping label (for eligible returns)</li>
              <li>Pack the item securely in its original packaging</li>
              <li>Drop off the package at the designated courier location or schedule a pickup</li>
            </ol>

            <h2 className="font-serif text-2xl mb-4">5. Return Shipping</h2>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Damaged/Defective Products:</strong> Free return shipping provided by aluune</li>
              <li><strong>Change of Mind Returns:</strong> Return shipping costs will be deducted from your refund (₹99 for most locations)</li>
              <li><strong>Free Shipping Orders:</strong> If you received free shipping on your order and return all items, the original shipping cost (₹99) will be deducted from your refund</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">6. Refund Process</h2>
            <p className="text-muted-foreground mb-4">
              Once we receive and inspect your return:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>We will notify you via email about the status of your refund</li>
              <li>Approved refunds will be processed within <strong>5-7 business days</strong></li>
              <li>Refunds will be credited to your original payment method</li>
              <li>Bank processing times may vary (credit cards: 5-10 days, UPI/Net Banking: 3-5 days)</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">7. Partial Refunds</h2>
            <p className="text-muted-foreground mb-4">
              Partial refunds may be granted in certain situations:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Products with minor defects that don't affect functionality</li>
              <li>Products returned after 7 days but within 14 days (subject to approval)</li>
              <li>Products with slight packaging damage but product intact</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">8. Exchanges</h2>
            <p className="text-muted-foreground mb-6">
              We currently do not offer direct exchanges. If you'd like a different product, please return the original item for a refund and place a new order for the desired product. This ensures faster processing and helps you get your new product sooner.
            </p>

            <h2 className="font-serif text-2xl mb-4">9. Rewards Points on Returns</h2>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>If you earned aluune Rewards points on a purchase that is later returned, the points will be deducted from your account</li>
              <li>If points were redeemed for a discount on the order, the refund will be adjusted accordingly</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">10. Sale Items</h2>
            <p className="text-muted-foreground mb-6">
              Products purchased during promotional sales or with discount codes are eligible for returns under the same policy, but refunds will be for the discounted amount paid, not the original price.
            </p>

            <h2 className="font-serif text-2xl mb-4">11. Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              For any questions about returns or refunds, please reach out:
            </p>
            <div className="bg-muted/50 p-6 rounded-lg text-muted-foreground">
              <p><strong>aluune Customer Care</strong></p>
              <p>Email: info@aluune.com</p>
              <p>Phone: +91 95186 23489</p>
              <p>Hours: Monday - Saturday, 10 AM - 6 PM IST</p>
              <p>Address: Delhi, India</p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Refund;
