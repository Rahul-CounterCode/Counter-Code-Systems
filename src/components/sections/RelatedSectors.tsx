import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface RelatedSector {
  title: string;
  description: string;
  href: string;
}

interface RelatedSectorsProps {
  sectors: RelatedSector[];
  currentSector: string;
}

export function RelatedSectors({ sectors, currentSector }: RelatedSectorsProps) {
  // Filter out current sector
  const filteredSectors = sectors.filter(s => s.title !== currentSector).slice(0, 3);

  return (
    <section className="py-20 lg:py-28 bg-muted/30">
      <div className="container-wide">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
            Related Energy Sectors
          </h2>
          <p className="text-muted-foreground">
            Explore other sectors we serve with specialized Salesforce solutions.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {filteredSectors.map((sector, index) => (
            <Link
              key={index}
              to={sector.href}
              className="group p-6 border border-border bg-background hover:border-primary/30 hover:shadow-md transition-all duration-300"
            >
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {sector.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {sector.description}
              </p>
              <span className="inline-flex items-center text-primary text-sm font-medium">
                Learn more
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            to="/industries/energy"
            className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors text-sm"
          >
            ← Back to Energy Overview
          </Link>
        </div>
      </div>
    </section>
  );
}
