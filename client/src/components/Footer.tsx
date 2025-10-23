import { Home } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t py-12 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="flex items-center gap-3">
            <Home className="h-7 w-7 text-primary" />
            <span className="font-serif text-2xl">شاليه آية صوفيا</span>
          </div>
          
          <p className="text-sm text-muted-foreground text-center max-w-md">
            المكان المثالي للعائلات والجمعات الهادئة على البحر الميت
          </p>

          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground justify-center">
            <a href="tel:+962785161730" className="hover:text-foreground transition-colors" dir="ltr">
              +962 78 516 1730
            </a>
            <span className="text-border">•</span>
            <a href="https://maps.app.goo.gl/Po3SAb3vL2FA64faA?g_st=ipc" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              البحر الميت - الرامة
            </a>
          </div>

          <div className="text-sm text-muted-foreground pt-6 border-t w-full text-center">
            © {currentYear} شاليه آية صوفيا. جميع الحقوق محفوظة.
          </div>
        </div>
      </div>
    </footer>
  );
}
