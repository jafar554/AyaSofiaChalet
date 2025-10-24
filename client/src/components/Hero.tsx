import { ChevronDown, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Chalet_hero_exterior_sunset_8bb04c8e.png";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="top" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70" />
      
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="inline-block px-4 py-2 bg-primary/20 backdrop-blur-sm rounded-full mb-6">
          <p className="text-primary font-medium text-sm">مرحباً بكم في</p>
        </div>
        
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 tracking-tight">
          آية صوفيا شاليه
        </h1>
        
        <p className="text-xl md:text-2xl text-white/95 font-light leading-relaxed max-w-2xl mx-auto mb-4">
          المكان المثالي للعائلات والجمعات الهادئة
        </p>
        
        <div className="flex items-center justify-center gap-2 text-white/80 mb-10">
          <MapPin className="h-5 w-5" />
          <span className="text-lg">البحر الميت - الرامة • يبعد 30 دقيقة عن جسر ناعور</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={() => scrollToSection("contact")}
            className="text-lg px-8 shadow-xl"
            data-testid="button-book-hero"
          >
            <Phone className="h-5 w-5 ml-2" />
            احجز الآن
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("gallery")}
            className="text-lg px-8 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
            data-testid="button-gallery-hero"
          >
            استكشف الشاليه
          </Button>
        </div>
      </div>

      <button
        onClick={() => scrollToSection("gallery")}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/80 hover:text-white transition-colors animate-bounce"
        data-testid="button-scroll-down"
        aria-label="انتقل للمحتوى"
      >
        <ChevronDown className="h-10 w-10" />
      </button>
    </section>
  );
}
