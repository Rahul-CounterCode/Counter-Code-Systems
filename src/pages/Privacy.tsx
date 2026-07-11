import { Layout } from "@/components/layout/Layout";

const Privacy = () => {
  return (
    <Layout>
      <section className="pt-32 pb-20 lg:pb-28">
        <div className="container-narrow">
          <h1 className="text-4xl lg:text-5xl mb-4">Privacy Policy</h1>

          <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground mb-12 border-b border-border pb-6">
            <span><strong className="text-foreground">Effective Date:</strong> February 14, 2026</span>
            <span><strong className="text-foreground">Last Updated:</strong> February 14, 2026</span>
          </div>

          <div className="prose prose-neutral max-w-none space-y-8 text-muted-foreground [&_h2]:text-foreground [&_h3]:text-foreground [&_strong]:text-foreground">
            <p>
              Counter Code LLC ("Counter Code," "we," "our," or "us") respects your privacy and is committed to protecting your information. This Privacy Policy describes how we collect, use, disclose, and safeguard information when you visit our website and use our services.
            </p>
            <p>By using this website, you agree to the practices described in this Privacy Policy.</p>

            <h2 className="text-2xl lg:text-3xl mt-12">1. Information We Collect</h2>
            <p>We may collect the following types of information:</p>

            <h3 className="text-xl lg:text-2xl">Information You Provide to Us</h3>
            <p>We collect information you voluntarily provide, including when you:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Fill out contact forms</li>
              <li>Request information or proposals</li>
              <li>Subscribe to newsletters or updates</li>
              <li>Register for events or webinars</li>
              <li>Communicate with us by email or phone</li>
            </ul>
            <p>This information may include:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Name</li>
              <li>Company name</li>
              <li>Job title</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Project details or inquiry content</li>
              <li>Any other information you choose to provide</li>
            </ul>

            <h3 className="text-xl lg:text-2xl">Information Collected Automatically</h3>
            <p>When you visit our website, we may automatically collect certain information, such as:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>IP address</li>
              <li>Browser type and version</li>
              <li>Device type</li>
              <li>Operating system</li>
              <li>Pages viewed</li>
              <li>Time and date of visits</li>
              <li>Referring URLs</li>
              <li>Interaction data</li>
            </ul>
            <p>We may collect this information using cookies and similar tracking technologies.</p>

            <h2 className="text-2xl lg:text-3xl mt-12">2. How We Use Information</h2>
            <p>We use collected information to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Respond to inquiries and requests</li>
              <li>Provide consulting and technology services</li>
              <li>Deliver proposals and project communications</li>
              <li>Improve our website and services</li>
              <li>Analyze usage trends</li>
              <li>Send relevant updates and marketing communications (where permitted)</li>
              <li>Maintain security and prevent fraud</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="text-2xl lg:text-3xl mt-12">3. Cookies and Tracking Technologies</h2>
            <p>We may use cookies, pixels, and similar technologies to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Operate and secure the website</li>
              <li>Remember user preferences</li>
              <li>Measure website performance</li>
              <li>Analyze traffic and usage patterns</li>
              <li>Support marketing and outreach efforts</li>
            </ul>
            <p>You can control cookies through your browser settings. Disabling cookies may affect site functionality.</p>

            <h2 className="text-2xl lg:text-3xl mt-12">4. How We Share Information</h2>
            <p>We do not sell personal information.</p>
            <p>We may share information with:</p>

            <h3 className="text-xl lg:text-2xl">Service Providers</h3>
            <p>Trusted third parties who help us operate our business, such as:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Hosting providers</li>
              <li>Analytics providers</li>
              <li>CRM and marketing platforms</li>
              <li>Email and communication tools</li>
              <li>Cloud infrastructure providers</li>
            </ul>
            <p>These providers are authorized to use information only as necessary to perform services for us.</p>

            <h3 className="text-xl lg:text-2xl">Legal and Compliance Reasons</h3>
            <p>We may disclose information if required to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Comply with laws or regulations</li>
              <li>Respond to lawful requests</li>
              <li>Protect our rights or property</li>
              <li>Enforce agreements</li>
              <li>Prevent fraud or security threats</li>
            </ul>

            <h3 className="text-xl lg:text-2xl">Business Transfers</h3>
            <p>If Counter Code is involved in a merger, acquisition, or asset sale, information may be transferred as part of that transaction.</p>

            <h2 className="text-2xl lg:text-3xl mt-12">5. Data Security</h2>
            <p>We implement reasonable administrative, technical, and organizational safeguards designed to protect information. However, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.</p>

            <h2 className="text-2xl lg:text-3xl mt-12">6. Data Retention</h2>
            <p>We retain personal information only as long as necessary to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Fulfill the purposes described in this policy</li>
              <li>Provide services</li>
              <li>Meet legal, accounting, or reporting requirements</li>
              <li>Resolve disputes and enforce agreements</li>
            </ul>

            <h2 className="text-2xl lg:text-3xl mt-12">7. Your Choices and Rights</h2>
            <p>Depending on your location, you may have the right to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Request access to your information</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to certain processing</li>
              <li>Withdraw consent where processing is based on consent</li>
            </ul>
            <p>You may also opt out of marketing emails at any time by using the unsubscribe link.</p>
            <p>To make a request, contact us using the details below.</p>

            <h2 className="text-2xl lg:text-3xl mt-12">8. Third-Party Links</h2>
            <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those sites. We encourage you to review their privacy policies.</p>

            <h2 className="text-2xl lg:text-3xl mt-12">9. Children's Privacy</h2>
            <p>Our website and services are not directed to children under 13. We do not knowingly collect personal information from children.</p>

            <h2 className="text-2xl lg:text-3xl mt-12">10. International Data Transfers</h2>
            <p>If you access our website from outside the United States, your information may be transferred to and processed in the United States or other jurisdictions where our service providers operate.</p>

            <h2 className="text-2xl lg:text-3xl mt-12">11. Changes to This Privacy Policy</h2>
            <p>We may update this Privacy Policy from time to time. Updates will be posted on this page with a revised effective date. Continued use of the site after changes indicates acceptance of the updated policy.</p>

            <h2 className="text-2xl lg:text-3xl mt-12">12. Contact Us</h2>
            <p>If you have questions about this Privacy Policy or our data practices, contact:</p>
            <div className="border border-border bg-card p-6 mt-4">
              <p className="font-semibold text-foreground mb-2">Counter Code LLC</p>
              <p>Email: <a href="mailto:privacy@countercode.io" className="text-primary hover:underline">privacy@countercode.io</a></p>
              <p>Website: <a href="https://countercode.io" className="text-primary hover:underline">https://countercode.io</a></p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
