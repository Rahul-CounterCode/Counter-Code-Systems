import { Layout } from "@/components/layout/Layout";
import { siteConfig } from "@/config/siteConfig";
import { CheckCircle2, Mail } from "lucide-react";
import { notifySubmission } from "@/lib/notifySubmission";

const Contact = () => {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    await notifySubmission({
      source: "Contact form (Book a Fit Call)",
      fields: [
        { label: "First Name", value: String(data.get("first_name") || "") },
        { label: "Last Name", value: String(data.get("last_name") || "") },
        { label: "Email", value: String(data.get("email") || "") },
        { label: "Company", value: String(data.get("company") || "") },
        { label: "Description", value: String(data.get("description") || "") },
      ],
    });
    form.submit();
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 lg:pt-40 pb-16 lg:pb-24">
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 blur-[100px] rounded-full" />

        <div className="container-wide relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl lg:text-5xl font-semibold text-foreground mb-4 animate-fade-in-up">
              Book a Fit Call
            </h1>
            <p className="text-lg text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Let's discuss your Salesforce and operational challenges. We'll explore whether Counter Code is the right fit for your organization.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 lg:py-20">
        <div className="container-wide">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
            {/* Salesforce Web-to-Lead Form */}
            <div className="lg:col-span-3">
              <form
                action="https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8&orgId=00DHs000000OPlF"
                method="POST"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <input type="hidden" name="oid" value="00DHs000000OPlF" />
                <input type="hidden" name="retURL" value="https://www.countercode.io/thank-you" />
                <input type="hidden" name="lead_source" value="Web" />

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="first_name" className="text-sm font-medium text-foreground">
                      First Name *
                    </label>
                    <input
                      id="first_name"
                      name="first_name"
                      type="text"
                      maxLength={40}
                      required
                      placeholder="First name"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="last_name" className="text-sm font-medium text-foreground">
                      Last Name *
                    </label>
                    <input
                      id="last_name"
                      name="last_name"
                      type="text"
                      maxLength={80}
                      required
                      placeholder="Last name"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      maxLength={80}
                      required
                      placeholder="you@company.com"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="company" className="text-sm font-medium text-foreground">
                      Company *
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      maxLength={40}
                      required
                      placeholder="Your company"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="description" className="text-sm font-medium text-foreground">
                    Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={5}
                    placeholder="What Salesforce or operational challenges are you facing? What would success look like?"
                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center w-full sm:w-auto rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors glow-primary"
                >
                  Submit
                </button>
              </form>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-8">
              <div className="p-6 border border-border bg-card/30">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  What to Expect
                </h3>
                <ul className="space-y-4">
                  {[
                    "20-minute focused conversation",
                    "Discussion of your current challenges",
                    "High-level assessment of fit",
                    "No obligation or sales pressure",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 border border-border bg-card/30">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Direct Contact
                </h3>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-3 text-primary hover:text-primary/80 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  {siteConfig.contact.email}
                </a>
              </div>

              <div className="p-6 border border-primary/20 bg-primary/5">
                <p className="text-sm text-muted-foreground">
                  "Counter Code understood our energy operations from day one. No ramp-up time, no generic solutions—just practical systems that work."
                </p>
                <p className="text-sm text-foreground mt-3 font-medium">
                  — VP of Operations, Energy Services Company
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
