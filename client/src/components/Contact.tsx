import { Card } from "@/components/ui/card";
import { Phone, Mail, Clock } from "lucide-react";

export function Contact() {
  return (
    <section className="py-16 md:py-24 lg:py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-4xl md:text-5xl mb-6">
          Get in Touch
        </h2>
        <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
          Ready to experience the ultimate mountain retreat? Contact us to learn more about availability and booking details.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-8" data-testid="contact-phone">
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <Phone className="h-7 w-7 text-primary" />
              </div>
            </div>
            <h3 className="font-semibold text-lg mb-2">Phone</h3>
            <a
              href="tel:+1234567890"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              +1 (234) 567-8900
            </a>
          </Card>

          <Card className="p-8" data-testid="contact-email">
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <Mail className="h-7 w-7 text-primary" />
              </div>
            </div>
            <h3 className="font-semibold text-lg mb-2">Email</h3>
            <a
              href="mailto:info@ayasofiachalet.com"
              className="text-muted-foreground hover:text-foreground transition-colors break-all"
            >
              info@ayasofiachalet.com
            </a>
          </Card>

          <Card className="p-8" data-testid="contact-hours">
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="h-7 w-7 text-primary" />
              </div>
            </div>
            <h3 className="font-semibold text-lg mb-2">Availability</h3>
            <p className="text-muted-foreground">
              Daily: 9:00 AM - 8:00 PM<br />
              Mountain Time (MT)
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
