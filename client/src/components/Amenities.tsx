import { 
  Wifi, 
  Flame, 
  UtensilsCrossed, 
  Waves,
  Car,
  Snowflake,
  Wind,
  Users,
  Cherry,
  Trophy,
  Dumbbell,
  Baby
} from "lucide-react";

const amenities = [
  {
    icon: Waves,
    title: "مسبح خارجي",
    description: "مسبح بعمق مترين للسباحة والاستجمام"
  },
  {
    icon: UtensilsCrossed,
    title: "مطبخ مجهز",
    description: "مطبخ كامل بجميع المعدات اللازمة"
  },
  {
    icon: Car,
    title: "موقف سيارات",
    description: "يتسع لغاية 4 سيارات"
  },
  {
    icon: Cherry,
    title: "طاولة بلياردو",
    description: "للترفيه واللعب الجماعي"
  },
  {
    icon: Dumbbell,
    title: "تنس طاولة",
    description: "طاولة تنس احترافية"
  },
  {
    icon: Trophy,
    title: "كرة قدم الطاولة",
    description: "متعة اللعب العائلي"
  },
  {
    icon: Baby,
    title: "ألعاب أطفال",
    description: "جمباز وألعاب مخصصة للأطفال"
  },
  {
    icon: Snowflake,
    title: "تكييف مركزي",
    description: "الشاليه مكيف بالكامل"
  },
  {
    icon: Flame,
    title: "منطقة الشواء",
    description: "مكان مخصص ومجهز للشواء"
  },
  {
    icon: Users,
    title: "جلسات متنوعة",
    description: "العديد من الجلسات المميزة الداخلية والخارجية"
  },
  {
    icon: Wifi,
    title: "إنترنت عالي السرعة",
    description: "واي فاي في جميع أنحاء الشاليه"
  },
  {
    icon: Wind,
    title: "إطلالات رائعة",
    description: "إطلالات جميلة على المنطقة المحيطة"
  }
];

export function Amenities() {
  return (
    <section className="py-16 md:py-24 lg:py-32 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl text-center mb-6">
          المرافق والخدمات
        </h2>
        <p className="text-center text-muted-foreground text-lg mb-12 md:mb-16 max-w-2xl mx-auto">
          كل ما تحتاجه لإقامة مريحة وممتعة
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon;
            return (
              <div
                key={index}
                className="flex gap-4"
                data-testid={`amenity-${index}`}
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{amenity.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {amenity.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
