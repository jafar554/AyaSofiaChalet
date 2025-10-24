import { Card } from "@/components/ui/card";
import { MapPin, Navigation, Clock } from "lucide-react";

export function Location() {
  return (
    <section id="location" className="py-16 md:py-24 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl text-center mb-12 md:mb-16">
          الموقع
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="aspect-video rounded-lg overflow-hidden bg-muted mb-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27064.445735637256!2d35.497857!3d31.698611!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDQxJzU1LjAiTiAzNcKwMjknNTIuMyJF!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="موقع الشاليه على الخريطة"
              />
            </div>
            
            <div className="flex items-start gap-3 text-muted-foreground mb-6">
              <MapPin className="h-5 w-5 mt-1 flex-shrink-0 text-primary" />
              <div>
                <p className="font-semibold text-foreground mb-1">العنوان</p>
                <p className="leading-relaxed">
                  البحر الميت - الرامة<br />
                  يبعد 30 دقيقة عن جسر ناعور<br />
                  الأردن
                </p>
              </div>
            </div>

            <a
              href="https://maps.app.goo.gl/Po3SAb3vL2FA64faA?g_st=ipc"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
              data-testid="link-google-maps"
            >
              <Navigation className="h-5 w-5" />
              افتح في خرائط جوجل
            </a>
          </div>

          <div>
            <h3 className="font-serif text-2xl md:text-3xl mb-6">
              معلومات الوصول
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              يقع شاليه آية صوفيا في منطقة البحر الميت - الرامة، على بعد 30 دقيقة فقط من جسر ناعور. موقع استراتيجي يجمع بين الهدوء والخصوصية مع سهولة الوصول.
            </p>

            <Card className="p-6" data-testid="location-access">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">مدة الوصول</h4>
                  <p className="text-muted-foreground">30 دقيقة من جسر ناعور</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                طريق سهل ومريح للوصول إلى الشاليه، مناسب لجميع أنواع السيارات
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
