import { Layout } from "@/components/layout/Layout";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const ThankYou = () => {
  return (
    <Layout>
      <section className="min-h-[80vh] flex items-center justify-center pt-20">
        <div className="container-wide text-center">
          <div className="w-20 h-20 mx-auto mb-8 flex items-center justify-center bg-primary/10 text-primary rounded-full">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h1 className="text-3xl lg:text-4xl font-semibold text-foreground mb-4">
            Thanks for reaching out!
          </h1>
          <p className="text-lg text-muted-foreground max-w-md mx-auto mb-8">
            We'll review your message and get back to you within 24 hours to schedule a fit call.
          </p>
          <Button asChild variant="outline" size="lg">
            <a href="/">Return to Home</a>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default ThankYou;
