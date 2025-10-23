import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Mail } from "lucide-react";
import { SiInstagram, SiFacebook } from "react-icons/si";

export function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 px-6 bg-gradient-to-b from-background to-primary/5">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <h2 className="font-serif text-4xl md:text-5xl mb-4">
            احجز الآن
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            للحجز أو الاستفسار عن التوافر، تواصل معنا مباشرة عبر الهاتف أو واتساب
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12">
          <Card className="p-8 hover-elevate transition-all duration-300 border-primary/20" data-testid="contact-phone">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Phone className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h3 className="font-semibold text-lg mb-4">اتصل بنا مباشرة</h3>
            <a
              href="tel:+962785161730"
              className="block mb-4"
            >
              <Button
                size="lg"
                className="w-full text-lg"
                data-testid="button-call"
              >
                <Phone className="h-5 w-5 ml-2" />
                <span dir="ltr">+962 78 516 1730</span>
              </Button>
            </a>
            <p className="text-sm text-muted-foreground">
              متاحون للرد على مكالماتك
            </p>
          </Card>

          <Card className="p-8 hover-elevate transition-all duration-300 border-primary/20" data-testid="contact-whatsapp">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <MessageCircle className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h3 className="font-semibold text-lg mb-4">راسلنا على واتساب</h3>
            <a
              href="https://wa.me/962785161730?text=مرحباً، أود الاستفسار عن حجز شاليه آية صوفيا"
              target="_blank"
              rel="noopener noreferrer"
              className="block mb-4"
            >
              <Button
                size="lg"
                variant="outline"
                className="w-full text-lg border-primary/30"
                data-testid="button-whatsapp"
              >
                <MessageCircle className="h-5 w-5 ml-2" />
                <span dir="ltr">+962 78 516 1730</span>
              </Button>
            </a>
            <p className="text-sm text-muted-foreground">
              التواصل السريع والمباشر
            </p>
          </Card>
        </div>

        <Card className="p-8 bg-muted/30 max-w-2xl mx-auto mb-8">
          <div className="flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
              <Mail className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">نحن في خدمتكم</h3>
              <p className="text-muted-foreground">
                نرحب بجميع استفساراتكم وحجوزاتكم في أي وقت. فريقنا جاهز لمساعدتكم في اختيار الوقت المناسب لزيارتكم.
              </p>
            </div>
          </div>
        </Card>

        <div className="flex flex-col items-center gap-4">
          <p className="text-muted-foreground font-medium">تابعونا على</p>
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/aya.sofia.chalet/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary/10 hover-elevate active-elevate-2 transition-all duration-300"
              data-testid="link-instagram"
            >
              <SiInstagram className="h-6 w-6 text-primary" />
              <span className="font-medium">Instagram</span>
            </a>
            <a
              href="https://www.facebook.com/AyaSofiaChalet"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary/10 hover-elevate active-elevate-2 transition-all duration-300"
              data-testid="link-facebook"
            >
              <SiFacebook className="h-6 w-6 text-primary" />
              <span className="font-medium">Facebook</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
