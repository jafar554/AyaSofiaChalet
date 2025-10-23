import { Card } from "@/components/ui/card";
import { Users, BedDouble, Bath, Maximize } from "lucide-react";

const details = [
  {
    icon: Users,
    label: "Capacity",
    value: "8-10 Guests"
  },
  {
    icon: BedDouble,
    label: "Bedrooms",
    value: "4 Bedrooms"
  },
  {
    icon: Bath,
    label: "Bathrooms",
    value: "3.5 Bathrooms"
  },
  {
    icon: Maximize,
    label: "Size",
    value: "3,500 sq ft"
  }
];

const rooms = [
  {
    name: "Master Suite",
    description: "King bed, en-suite bathroom with soaking tub, private balcony with mountain views"
  },
  {
    name: "Second Bedroom",
    description: "Queen bed, en-suite bathroom, large windows overlooking the forest"
  },
  {
    name: "Third Bedroom",
    description: "Two twin beds (can be converted to king), shared bathroom access"
  },
  {
    name: "Fourth Bedroom",
    description: "Queen bed, shared bathroom, cozy reading nook"
  }
];

export function RoomDetails() {
  return (
    <section className="py-16 md:py-24 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl text-center mb-12 md:mb-16">
          Accommodations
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

        <div className="max-w-4xl mx-auto">
          <h3 className="font-serif text-2xl md:text-3xl mb-8 text-center">
            Room Configuration
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
      </div>
    </section>
  );
}
