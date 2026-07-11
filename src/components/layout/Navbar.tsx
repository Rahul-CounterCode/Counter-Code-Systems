import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-background/80 backdrop-blur-sm"
      )}
    >
      <nav className="container-wide">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <img
              src={logo}
              alt={siteConfig.name}
              className="h-10 lg:h-12 w-auto my-2 object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-0 xl:gap-1 flex-1 justify-center px-2">
            {siteConfig.nav.links.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {link.children ? (
                  <>
                    <button
                      className={cn(
                        "flex items-center gap-1 px-2 xl:px-3 py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors",
                        "text-muted-foreground hover:text-foreground",
                        location.pathname.startsWith(link.href) && "text-primary"
                      )}
                    >
                      {link.label}
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <div
                      className={cn(
                        "absolute top-full left-0 pt-2 transition-all duration-200",
                        activeDropdown === link.label
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-2"
                      )}
                    >
                      <div className="bg-background border border-border rounded-sm shadow-xl min-w-[260px] max-h-[70vh] overflow-y-auto">
                        {link.children.map((child) => (
                          child.isCategory ? (
                            <div
                              key={child.label}
                              className="px-4 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-default bg-muted/50"
                            >
                              {child.label.replace(/—/g, '').trim()}
                            </div>
                          ) : (
                            <Link
                              key={child.href}
                              to={child.href}
                              className={cn(
                                "block px-4 py-3 text-sm transition-colors",
                                "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                                location.pathname === child.href && "text-primary bg-primary/5"
                              )}
                            >
                              {child.label}
                            </Link>
                          )
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    to={link.href}
                    className={cn(
                      "block px-2 xl:px-3 py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors",
                      "text-muted-foreground hover:text-foreground",
                      location.pathname === link.href && "text-primary"
                    )}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Labs + CTA Button */}
          <div className="hidden lg:block">
            <Button asChild variant="default" className="glow-primary">
              <Link to="/contact">{siteConfig.cta.primary}</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300",
            isOpen ? "max-h-screen pb-6" : "max-h-0"
          )}
        >
          <div className="pt-4 space-y-1 border-t border-border">
            {siteConfig.nav.links.map((link) => (
              <div key={link.label}>
                {link.children ? (
                  <div>
                    <button
                      className={cn(
                        "flex items-center justify-between w-full px-4 py-3 text-sm font-medium",
                        "text-muted-foreground"
                      )}
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === link.label ? null : link.label
                        )
                      }
                    >
                      {link.label}
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform",
                          activeDropdown === link.label && "rotate-180"
                        )}
                      />
                    </button>
                    <div
                      className={cn(
                        "overflow-hidden transition-all duration-200",
                        activeDropdown === link.label ? "max-h-[500px]" : "max-h-0"
                      )}
                    >
                      {link.children.map((child) => (
                        child.isCategory ? (
                          <div
                            key={child.label}
                            className="pl-8 pr-4 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-default"
                          >
                            {child.label.replace(/—/g, '').trim()}
                          </div>
                        ) : (
                          <Link
                            key={child.href}
                            to={child.href}
                            className="block pl-8 pr-4 py-2 text-sm text-muted-foreground hover:text-foreground"
                          >
                            {child.label}
                          </Link>
                        )
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={link.href}
                    className={cn(
                      "block px-4 py-3 text-sm font-medium",
                      "text-muted-foreground hover:text-foreground",
                      location.pathname === link.href && "text-primary"
                    )}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-4 px-4">
              <Link
                to="/labs"
                className="flex items-center justify-center gap-2 w-full mb-3 px-3 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#FF5A1F] via-[#FF8A1F] to-[#FFE600]"
              >
                <span aria-hidden>⚡</span> Counter Code LABS
                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-black/80 text-[10px] tracking-widest text-[#32FF7E] border border-[#32FF7E]/40">NEW</span>
              </Link>
              <Button asChild variant="default" className="w-full">
                <Link to="/contact">{siteConfig.cta.primary}</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
