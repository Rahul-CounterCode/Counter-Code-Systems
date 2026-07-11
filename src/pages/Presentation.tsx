import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Download, FileText, MonitorPlay } from "lucide-react";
import { generateCompanyDeck } from "@/lib/generatePDF";
import { useState } from "react";

const PresentationPage = () => {
  const [generating, setGenerating] = useState(false);

  const handleDownload = async () => {
    setGenerating(true);
    try {
      generateCompanyDeck();
    } finally {
      setTimeout(() => setGenerating(false), 1000);
    }
  };

  const slides = [
    { title: "Title Slide", description: "Company name, tagline, and description" },
    { title: "The Challenge", description: "Pain points your prospects face" },
    { title: "About Us", description: "Company story and core values" },
    { title: "Services", description: "Full service offering overview" },
    { title: "Industries", description: "Energy & Industrial focus areas" },
    { title: "Our Approach", description: "4-phase delivery methodology" },
    { title: "Proven Results", description: "Case studies with measurable outcomes" },
    { title: "Call to Action", description: "Contact information and next steps" },
  ];

  return (
    <Layout>
      <section className="pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-medium border border-primary/30 bg-primary/10 text-primary rounded-sm">
              <MonitorPlay className="w-3.5 h-3.5" />
              Company Deck
            </div>
            <h1 className="text-4xl sm:text-5xl font-semibold text-foreground mb-4">
              Company Overview Deck
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Download a professionally formatted PDF presentation covering our services, approach, industries, and proven results.
            </p>
            <Button
              size="lg"
              className="glow-primary group"
              onClick={handleDownload}
              disabled={generating}
            >
              {generating ? (
                "Generating..."
              ) : (
                <>
                  <Download className="mr-2 w-4 h-4" />
                  Download PDF Deck
                </>
              )}
            </Button>
          </div>

          {/* Slide preview grid */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-lg font-semibold text-foreground mb-6 text-center">
              What's Inside — {slides.length} Slides
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {slides.map((slide, i) => (
                <div
                  key={i}
                  className="group p-4 border border-border bg-card hover:border-primary/30 transition-all"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 flex items-center justify-center bg-primary/10 text-primary text-xs font-bold rounded-sm">
                      {i + 1}
                    </div>
                    <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground mb-1">{slide.title}</h3>
                  <p className="text-xs text-muted-foreground">{slide.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PresentationPage;
