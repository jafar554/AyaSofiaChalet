import { Home } from "lucide-react";
import { SiInstagram, SiFacebook } from "react-icons/si";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t py-12 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="flex items-center gap-3">
            <Home className="h-7 w-7 text-primary" />
            <span className="font-serif text-2xl">آية صوفيا شاليه</span>
          </div>
          
          <p className="text-sm text-muted-foreground text-center max-w-md">
            المكان المثالي للعائلات والجمعات الهادئة على البحر الميت
          </p>

          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground justify-center items-center">
            <a href="tel:+962785161730" className="hover:text-foreground transition-colors" dir="ltr">
              +962 78 516 1730
            </a>
            <span className="text-border">•</span>
            <a href="https://maps.app.goo.gl/Po3SAb3vL2FA64faA?g_st=ipc" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              البحر الميت - الرامة
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/aya.sofia.chalet/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover-elevate active-elevate-2 transition-all duration-300"
              aria-label="Instagram"
              data-testid="link-instagram-footer"
            >
              <SiInstagram className="h-5 w-5 text-primary" />
            </a>
            <a
              href="https://www.facebook.com/AyaSofiaChalet"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover-elevate active-elevate-2 transition-all duration-300"
              aria-label="Facebook"
              data-testid="link-facebook-footer"
            >
              <SiFacebook className="h-5 w-5 text-primary" />
            </a>
          </div>

          <div className="text-sm text-muted-foreground pt-6 border-t w-full text-center">
            © {currentYear} آية صوفيا شاليه. جميع الحقوق محفوظة.
          </div>
        </div>
      </div>
    </footer>
  );
}
