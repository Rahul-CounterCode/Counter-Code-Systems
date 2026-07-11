import { Link } from "react-router-dom";
import { siteConfig } from "@/config/siteConfig";
import logo from "@/assets/logo.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container-wide py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center mb-4">
              <img
                src={logo}
                alt={siteConfig.name}
                className="h-12 w-auto my-2 object-contain"
              />
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              {siteConfig.description}
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-2">
              {siteConfig.services.items.slice(0, 5).map((service) => (
                <li key={service.title}>
                  <Link
                    to="/services"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Industries</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/industries/energy"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Energy
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/industrial"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Industrial & Manufacturing
                </Link>
              </li>
            </ul>

            <h4 className="font-semibold text-foreground mb-4 mt-6">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/approach"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Approach
                </Link>
              </li>
              <li>
                <Link
                  to="/case-studies"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Outcomes
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Get in Touch</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-primary hover:text-primary/80 transition-colors"
                >
                  {siteConfig.cta.primary} →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
