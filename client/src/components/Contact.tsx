import { Card } from "@/components/ui/card";
import { Phone, MessageCircle } from "lucide-react";

export function Contact() {
  return (
    <section className="py-16 md:py-24 lg:py-32 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-4xl md:text-5xl mb-6">
          احجز الآن
        </h2>
        <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
          للحجز أو الاستفسار عن التوافر، تواصل معنا عبر الهاتف أو واتساب
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <Card className="p-8 hover-elevate" data-testid="contact-phone">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Phone className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h3 className="font-semibold text-lg mb-3">اتصل بنا</h3>
            <a
              href="tel:+962785161730"
              className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors direction-ltr inline-block"
              dir="ltr"
            >
              +962 78 516 1730
            </a>
          </Card>

          <Card className="p-8 hover-elevate" data-testid="contact-whatsapp">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <MessageCircle className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h3 className="font-semibold text-lg mb-3">واتساب</h3>
            <a
              href="https://wa.me/962785161730"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors direction-ltr inline-block"
              dir="ltr"
            >
              +962 78 516 1730
            </a>
          </Card>
        </div>

        <div className="mt-12">
          <p className="text-sm text-muted-foreground">
            نحن متواجدون للرد على استفساراتكم وحجوزاتكم في أي وقت
          </p>
        </div>
      </div>
    </section>
  );
}
