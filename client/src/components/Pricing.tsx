import { Card } from "@/components/ui/card";
import { Calendar, Clock } from "lucide-react";

const pricing = [
  {
    period: "نهاية الأسبوع",
    days: "خميس - جمعة - سبت",
    fullDay: {
      duration: "24 ساعة",
      price: "99 دينار"
    },
    halfDay: {
      duration: "12 ساعة",
      price: "65 دينار"
    }
  },
  {
    period: "أيام الأسبوع",
    days: "أحد - اثنين - ثلاثاء - أربعاء",
    fullDay: {
      duration: "24 ساعة",
      price: "65 دينار"
    },
    halfDay: {
      duration: "12 ساعة",
      price: "50 دينار"
    }
  }
];

export function Pricing() {
  return (
    <section className="py-16 md:py-24 lg:py-32 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl text-center mb-6">
          الأسعار
        </h2>
        <p className="text-center text-muted-foreground text-lg mb-12 md:mb-16 max-w-2xl mx-auto">
          أسعار تنافسية لتناسب جميع المناسبات
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {pricing.map((item, index) => (
            <Card
              key={index}
              className="p-8 hover-elevate"
              data-testid={`pricing-${index}`}
            >
              <div className="text-center mb-6">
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
                <div className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-primary" />
                    <span className="font-medium">يوم كامل ({item.fullDay.duration})</span>
                  </div>
                  <div className="text-xl font-bold text-primary">
                    {item.fullDay.price}
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-primary" />
                    <span className="font-medium">نصف يوم ({item.halfDay.duration})</span>
                  </div>
                  <div className="text-xl font-bold text-primary">
                    {item.halfDay.price}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="p-6 max-w-3xl mx-auto bg-primary/5 border-primary/20">
            <p className="text-muted-foreground leading-relaxed">
              <strong className="text-foreground">ملاحظة:</strong> الطاقة الاستيعابية المذكورة للعرض العادي هي 15 شخص. يمكن استيعاب حتى 25 شخص، لكن الحسبة ستختلف في حال زيادة العدد.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
