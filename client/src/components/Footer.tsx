import { Mountain } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <Mountain className="h-6 w-6 text-primary" />
            <span className="font-serif text-2xl">Aya Sofia Chalet</span>
          </div>
          
          <p className="text-sm text-muted-foreground text-center max-w-md">
            A luxury mountain retreat offering unparalleled comfort and breathtaking alpine views.
          </p>

          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground justify-center">
            <a href="tel:+1234567890" className="hover:text-foreground transition-colors">
              +1 (234) 567-8900
            </a>
            <span className="text-border">•</span>
            <a href="mailto:info@ayasofiachalet.com" className="hover:text-foreground transition-colors">
              info@ayasofiachalet.com
            </a>
          </div>

          <div className="text-sm text-muted-foreground pt-6 border-t w-full text-center">
            © {currentYear} Aya Sofia Chalet. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
