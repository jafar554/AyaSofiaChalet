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
import { Card } from "@/components/ui/card";

const amenities = [
  {
    icon: Waves,
    title: "مسبح خارجي",
    description: "مسبح بعمق مترين للسباحة والاستجمام",
    color: "text-blue-500"
  },
  {
    icon: UtensilsCrossed,
    title: "مطبخ مجهز",
    description: "مطبخ كامل بجميع المعدات اللازمة",
    color: "text-orange-500"
  },
  {
    icon: Car,
    title: "موقف سيارات",
    description: "موقف داخلي يتسع لغاية 4 سيارات",
    color: "text-gray-500"
  },
  {
    icon: Cherry,
    title: "طاولة بلياردو",
    description: "للترفيه واللعب الجماعي",
    color: "text-red-500"
  },
  {
    icon: Dumbbell,
    title: "تنس طاولة",
    description: "طاولة تنس احترافية",
    color: "text-green-500"
  },
  {
    icon: Trophy,
    title: "كرة قدم الطاولة",
    description: "متعة اللعب العائلي",
    color: "text-yellow-500"
  },
  {
    icon: Baby,
    title: "ألعاب أطفال",
    description: "جمباز وألعاب مخصصة للأطفال",
    color: "text-pink-500"
  },
  {
    icon: Snowflake,
    title: "تكييف مركزي",
    description: "الشاليه مكيف بالكامل",
    color: "text-cyan-500"
  },
  {
    icon: Flame,
    title: "منطقة الشواء",
    description: "مكان مخصص ومجهز للشواء",
    color: "text-orange-600"
  },
  {
    icon: Users,
    title: "جلسات متنوعة",
    description: "العديد من الجلسات المميزة الداخلية والخارجية",
    color: "text-purple-500"
  },
  {
    icon: Wifi,
    title: "إنترنت عالي السرعة",
    description: "واي فاي في جميع أنحاء الشاليه",
    color: "text-blue-600"
  },
  {
    icon: Wind,
    title: "إطلالات رائعة",
    description: "إطلالات جميلة على المنطقة المحيطة",
    color: "text-teal-500"
  }
];

export function Amenities() {
  return (
    <section id="amenities" className="py-16 md:py-24 lg:py-32 px-6 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-4xl md:text-5xl mb-4">
            المرافق والخدمات
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            كل ما تحتاجه لإقامة مريحة وممتعة مع العائلة والأصدقاء
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon;
            return (
              <Card
                key={index}
                className="p-6 hover-elevate transition-all duration-300"
                data-testid={`amenity-${index}`}
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className={`h-7 w-7 ${amenity.color}`} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{amenity.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {amenity.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
