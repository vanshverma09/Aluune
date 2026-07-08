import { PageLayout } from '@/components/PageLayout';
import { PageHeader } from '@/components/PageHeader';

const Cookies = () => {
  return (
    <PageLayout>
      <PageHeader
        title="Cookie Policy"
        description="Learn how we use cookies and similar technologies to improve your experience on our website."
      />

      <section className="py-16 md:py-24">
        <div className="container max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-8">
              <strong>Last Updated:</strong> January 2024
            </p>

            <h2 className="font-serif text-2xl mb-4">1. What Are Cookies?</h2>
            <p className="text-muted-foreground mb-6">
              Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide a better user experience. Cookies allow us to recognize your device and remember your preferences, login status, and shopping cart contents.
            </p>

            <h2 className="font-serif text-2xl mb-4">2. Types of Cookies We Use</h2>

            <h3 className="font-serif text-xl mb-3 mt-6">Essential Cookies</h3>
            <p className="text-muted-foreground mb-4">
              These cookies are necessary for the website to function properly and cannot be disabled. They include:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Session Cookies:</strong> Keep you logged in during your visit</li>
              <li><strong>Cart Cookies:</strong> Remember items in your shopping cart</li>
              <li><strong>Security Cookies:</strong> Help protect your account and transactions</li>
              <li><strong>Load Balancing Cookies:</strong> Ensure website performance</li>
            </ul>

            <h3 className="font-serif text-xl mb-3">Functional Cookies</h3>
            <p className="text-muted-foreground mb-4">
              These cookies enable enhanced functionality and personalization:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Preference Cookies:</strong> Remember your language, region, and display preferences</li>
              <li><strong>Recently Viewed:</strong> Track products you've recently viewed for easy access</li>
              <li><strong>Wishlist Cookies:</strong> Save your wishlist items (for guests)</li>
            </ul>

            <h3 className="font-serif text-xl mb-3">Analytics Cookies</h3>
            <p className="text-muted-foreground mb-4">
              These cookies help us understand how visitors interact with our website:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Google Analytics:</strong> Tracks page views, session duration, and user behavior</li>
              <li><strong>Performance Monitoring:</strong> Identifies technical issues and page load times</li>
              <li><strong>A/B Testing:</strong> Helps us test and improve website features</li>
            </ul>

            <h3 className="font-serif text-xl mb-3">Marketing Cookies</h3>
            <p className="text-muted-foreground mb-4">
              These cookies are used to deliver relevant advertisements:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Retargeting Cookies:</strong> Show you relevant ads on other websites based on your visit</li>
              <li><strong>Social Media Cookies:</strong> Enable sharing features and track interactions</li>
              <li><strong>Conversion Tracking:</strong> Measure the effectiveness of our advertising campaigns</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">3. Third-Party Cookies</h2>
            <p className="text-muted-foreground mb-4">
              We may allow third parties to place cookies on your device for the following purposes:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Payment Processors:</strong> Razorpay, PayU, and other payment gateways for secure transactions</li>
              <li><strong>Analytics:</strong> Google Analytics for website performance analysis</li>
              <li><strong>Social Media:</strong> Instagram, Facebook for social sharing features</li>
              <li><strong>Customer Support:</strong> Chat widgets for customer service</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">4. Cookie Duration</h2>
            <p className="text-muted-foreground mb-4">
              Cookies can have different lifespans:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Session Cookies:</strong> Deleted when you close your browser</li>
              <li><strong>Persistent Cookies:</strong> Remain on your device for a set period (from days to years) or until you delete them</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">5. Managing Cookies</h2>
            <p className="text-muted-foreground mb-4">
              You can control and manage cookies in several ways:
            </p>

            <h3 className="font-serif text-xl mb-3 mt-6">Browser Settings</h3>
            <p className="text-muted-foreground mb-4">
              Most web browsers allow you to manage cookies through their settings. You can:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>View and delete existing cookies</li>
              <li>Block all cookies or specific types</li>
              <li>Set preferences for certain websites</li>
              <li>Enable "Do Not Track" requests</li>
            </ul>

            <h3 className="font-serif text-xl mb-3">Opt-Out Links</h3>
            <p className="text-muted-foreground mb-4">
              You can opt out of specific third-party cookies:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Google Analytics: <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Analytics Opt-Out</a></li>
              <li>Google Ads: <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Ads Settings</a></li>
              <li>Facebook: <a href="https://www.facebook.com/ads/preferences" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Facebook Ad Preferences</a></li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">6. Impact of Disabling Cookies</h2>
            <p className="text-muted-foreground mb-4">
              Please note that disabling certain cookies may affect your experience on our website:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>You may need to log in repeatedly</li>
              <li>Your shopping cart may not save items between sessions</li>
              <li>Personalized recommendations may not work</li>
              <li>Some features may not function properly</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">7. Similar Technologies</h2>
            <p className="text-muted-foreground mb-4">
              In addition to cookies, we may use similar technologies:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Local Storage:</strong> Stores data in your browser for faster performance</li>
              <li><strong>Pixel Tags:</strong> Tiny images that track email opens and website visits</li>
              <li><strong>Web Beacons:</strong> Used to understand user behavior and measure conversions</li>
            </ul>

            <h2 className="font-serif text-2xl mb-4">8. Updates to This Policy</h2>
            <p className="text-muted-foreground mb-6">
              We may update this Cookie Policy from time to time to reflect changes in technology, legislation, or our data practices. We will post any changes on this page and update the "Last Updated" date. We encourage you to review this policy periodically.
            </p>

            <h2 className="font-serif text-2xl mb-4">9. Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              If you have questions about our use of cookies, please contact us:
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

export default Cookies;
