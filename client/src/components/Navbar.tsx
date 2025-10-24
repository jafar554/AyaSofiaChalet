import { useState, useEffect } from "react";
import { Home, Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  const menuItems = [
    { id: "gallery", label: "الصور" },
    { id: "amenities", label: "المرافق" },
    { id: "rooms", label: "الغرف" },
    { id: "pricing", label: "الأسعار" },
    { id: "location", label: "الموقع" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => scrollToSection("top")}
            className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-lg px-3 py-2 -mx-3"
            data-testid="button-home"
          >
            <Home className="h-6 w-6 text-primary" />
            <span className={`font-serif text-xl ${isScrolled ? "text-foreground" : "text-white"}`}>
              آية صوفيا شاليه
            </span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isScrolled ? "text-foreground/80" : "text-white/90"
                }`}
                data-testid={`link-${item.id}`}
              >
                {item.label}
              </button>
            ))}
            <Button
              size="default"
              onClick={() => scrollToSection("contact")}
              data-testid="button-book-nav"
            >
              <Phone className="h-4 w-4 ml-2" />
              احجز الآن
            </Button>
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-right px-4 py-3 hover-elevate active-elevate-2 rounded-lg text-foreground"
                  data-testid={`link-mobile-${item.id}`}
                >
                  {item.label}
                </button>
              ))}
              <Button
                className="mt-2"
                onClick={() => scrollToSection("contact")}
                data-testid="button-book-mobile"
              >
                <Phone className="h-4 w-4 ml-2" />
                احجز الآن
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
