import { ChevronDown } from "lucide-react";
import heroImage from "@assets/generated_images/Chalet_hero_exterior_sunset_8bb04c8e.png";

export function Hero() {
  const scrollToContent = () => {
    const gallery = document.getElementById("gallery");
    gallery?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70" />
      
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl text-primary mb-6 tracking-tight">
          شاليه آية صوفيا
        </h1>
        <p className="text-xl md:text-2xl text-white/95 font-light leading-relaxed max-w-2xl mx-auto">
          المكان المثالي للعائلات والجمعات الهادئة
        </p>
      </div>

      <button
        onClick={scrollToContent}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/80 hover:text-white transition-colors animate-bounce"
        data-testid="button-scroll-down"
        aria-label="انتقل للمحتوى"
      >
        <ChevronDown className="h-10 w-10" />
      </button>
    </section>
  );
}
