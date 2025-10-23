import { Card } from "@/components/ui/card";
import { Users, BedDouble, Bath, Home } from "lucide-react";

const details = [
  {
    icon: Users,
    label: "الطاقة الاستيعابية",
    value: "15 شخص"
  },
  {
    icon: BedDouble,
    label: "عدد الغرف",
    value: "3 غرف نوم"
  },
  {
    icon: Bath,
    label: "دورات المياه",
    value: "2 حمام"
  },
  {
    icon: Home,
    label: "شاليهين متلاصقين",
    value: "حسب الطلب"
  }
];

const rooms = [
  {
    name: "الغرفة الأولى",
    description: "تحتوي على سريرين مفردين"
  },
  {
    name: "الغرفة الثانية",
    description: "تحتوي على سريرين مفردين"
  },
  {
    name: "الغرفة الثالثة",
    description: "تحتوي على سرير مزدوج"
  }
];

export function RoomDetails() {
  return (
    <section className="py-16 md:py-24 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl text-center mb-12 md:mb-16">
          تفاصيل الإقامة
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {details.map((detail, index) => {
            const Icon = detail.icon;
            return (
              <Card
                key={index}
                className="p-6 text-center"
                data-testid={`detail-${index}`}
              >
                <div className="flex justify-center mb-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                </div>
                <div className="text-sm text-muted-foreground mb-1">
                  {detail.label}
                </div>
                <div className="text-xl font-semibold">
                  {detail.value}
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
                className="p-6"
                data-testid={`room-${index}`}
              >
                <h4 className="font-semibold text-lg mb-3">
                  {room.name}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {room.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        <Card className="p-8 bg-primary/5 border-primary/20">
          <h3 className="font-serif text-2xl mb-4 text-center">
            خيار الشاليهين المتلاصقين
          </h3>
          <p className="text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
            في حال كانت الأعداد كبيرة أو كنت ترغب في فصل مكان للرجال وآخر للنساء، يمكن فتح الشاليه الثاني على الأول. كلا الشاليهين متلاصقين ببعض وبنفس التفاصيل والمرافق بالضبط. الحجز متاح حسب الرغبة.
          </p>
        </Card>
      </div>
    </section>
  );
}
