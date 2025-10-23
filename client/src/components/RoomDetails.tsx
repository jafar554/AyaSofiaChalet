import { Card } from "@/components/ui/card";
import { Users, BedDouble, Bath, Home, Info } from "lucide-react";

const details = [
  {
    icon: Users,
    label: "الطاقة الاستيعابية",
    value: "15 شخص",
    subtext: "حتى 25 شخص متاح"
  },
  {
    icon: BedDouble,
    label: "عدد الغرف",
    value: "3 غرف نوم",
    subtext: "مريحة وواسعة"
  },
  {
    icon: Bath,
    label: "دورات المياه",
    value: "2 حمام",
    subtext: "عصرية ونظيفة"
  },
  {
    icon: Home,
    label: "خيارات الإقامة",
    value: "شاليهين",
    subtext: "متلاصقين أو منفصلين"
  }
];

const rooms = [
  {
    name: "الغرفة الأولى",
    beds: "سريران مفردان",
    description: "مثالية للأطفال أو الضيوف"
  },
  {
    name: "الغرفة الثانية",
    beds: "سريران مفردان",
    description: "واسعة ومريحة"
  },
  {
    name: "الغرفة الرئيسية",
    beds: "سرير مزدوج كبير",
    description: "مناسبة للعائلة"
  }
];

export function RoomDetails() {
  return (
    <section id="rooms" className="py-16 md:py-24 lg:py-32 px-6 bg-gradient-to-b from-muted/30 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-4xl md:text-5xl mb-4">
            تفاصيل الإقامة
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            مساحات واسعة ومريحة لاستقبال العائلة والأصدقاء
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {details.map((detail, index) => {
            const Icon = detail.icon;
            return (
              <Card
                key={index}
                className="p-6 text-center hover-elevate transition-all duration-300"
                data-testid={`detail-${index}`}
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <div className="text-sm text-muted-foreground mb-2">
                  {detail.label}
                </div>
                <div className="text-2xl font-bold mb-1">
                  {detail.value}
                </div>
                <div className="text-xs text-muted-foreground">
                  {detail.subtext}
                </div>
              </Card>
            );
          })}
        </div>

        <div className="max-w-4xl mx-auto mb-12">
          <h3 className="font-serif text-2xl md:text-3xl mb-8 text-center">
            توزيع الغرف
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {rooms.map((room, index) => (
              <Card
                key={index}
                className="p-6 hover-elevate transition-all duration-300"
                data-testid={`room-${index}`}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <BedDouble className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold text-lg mb-2">
                  {room.name}
                </h4>
                <p className="text-primary font-medium mb-2">
                  {room.beds}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {room.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        <Card className="p-8 bg-primary/5 border-primary/20 hover-elevate transition-all duration-300">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Info className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-serif text-2xl mb-3">
                خيار الشاليهين المتلاصقين
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                في حال كانت الأعداد كبيرة أو كنت ترغب في فصل مكان للرجال وآخر للنساء، يمكن فتح الشاليه الثاني على الأول. كلا الشاليهين متلاصقين ببعض وبنفس التفاصيل والمرافق بالضبط. الحجز متاح حسب الرغبة لتلبية احتياجات المجموعات الكبيرة والمناسبات العائلية.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
