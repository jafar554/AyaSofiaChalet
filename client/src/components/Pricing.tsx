import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Phone, Info } from "lucide-react";

type PricingOption = {
  duration: string;
  price: string;
  oldPrice?: string;
  icon: typeof Clock;
  note?: string;
};

const pricing: Array<{
  period: string;
  days: string;
  highlight: boolean;
  options: PricingOption[];
}> = [
  {
    period: "نهاية الأسبوع",
    days: "خميس - جمعة - سبت",
    highlight: true,
    options: [
      {
        duration: "يوم كامل (24 ساعة)",
        price: "99",
        oldPrice: "150",
        icon: Clock,
        note: "الأكثر طلباً"
      },
      {
        duration: "نصف يوم (12 ساعة)",
        price: "65",
        oldPrice: "150",
        icon: Clock
      }
    ]
  },
  {
    period: "أيام الأسبوع",
    days: "أحد - اثنين - ثلاثاء - أربعاء",
    highlight: false,
    options: [
      {
        duration: "يوم كامل (24 ساعة)",
        price: "65",
        oldPrice: "100",
        icon: Clock
      },
      {
        duration: "نصف يوم (12 ساعة)",
        price: "50",
        oldPrice: "100",
        icon: Clock
      }
    ]
  }
];

export function Pricing() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="py-16 md:py-24 lg:py-32 px-6 bg-gradient-to-b from-muted/30 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-4xl md:text-5xl mb-4">الأسعار</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            أسعار تنافسية ومرونة في الحجز لتناسب جميع المناسبات
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {pricing.map((item, index) => (
            <Card
              key={index}
              className={`p-8 hover-elevate transition-all duration-300 ${
                item.highlight ? "border-primary/50 shadow-lg" : ""
              }`}
              data-testid={`pricing-${index}`}
            >
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Calendar className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl md:text-3xl mb-2">
                  {item.period}
                </h3>
                <p className="text-muted-foreground">
                  {item.days}
                </p>
              </div>

              <div className="space-y-4">
                {item.options.map((option, optIndex) => (
                  <div
                    key={optIndex}
                    className="flex items-center justify-between p-5 bg-muted/30 rounded-lg hover-elevate"
                  >
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="font-medium">{option.duration}</span>
                      {option.note && (
                        <Badge className="mr-2" variant="secondary">{option.note}</Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      {option.oldPrice && (
                        <div className="text-sm text-muted-foreground line-through">
                          {option.oldPrice} <span>دينار</span>
                        </div>
                      )}
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-primary">{option.price}</span>
                        <span className="text-muted-foreground">دينار</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          <Card className="p-6 bg-primary/5 border-primary/20">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">ملاحظة:</strong> الطاقة الاستيعابية المذكورة للعرض العادي هي 15 شخص. يمكن استيعاب حتى 25 شخص، لكن الحسبة ستختلف في حال زيادة العدد.
              </p>
            </div>
          </Card>

          <div className="text-center pt-6">
            <Button
              size="lg"
              onClick={scrollToContact}
              className="text-lg px-8"
              data-testid="button-book-pricing"
            >
              <Phone className="h-5 w-5 ml-2" />
              احجز الآن واستفسر عن العروض
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
