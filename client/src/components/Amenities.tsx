import { 
  Wifi, 
  Flame, 
  UtensilsCrossed, 
  Waves,
  Mountain,
  Car,
  Snowflake,
  Coffee,
  Tv,
  Wind,
  Bath,
  TreePine
} from "lucide-react";

const amenities = [
  {
    icon: Wifi,
    title: "High-Speed WiFi",
    description: "Stay connected with blazing fast internet throughout the chalet"
  },
  {
    icon: Flame,
    title: "Stone Fireplace",
    description: "Cozy up by the authentic stone fireplace in the living room"
  },
  {
    icon: UtensilsCrossed,
    title: "Gourmet Kitchen",
    description: "Fully equipped modern kitchen with premium appliances"
  },
  {
    icon: Waves,
    title: "Private Hot Tub",
    description: "Relax in the outdoor hot tub with panoramic mountain views"
  },
  {
    icon: Mountain,
    title: "Mountain Views",
    description: "Floor-to-ceiling windows offering breathtaking alpine vistas"
  },
  {
    icon: Car,
    title: "Private Parking",
    description: "Secure parking space for multiple vehicles"
  },
  {
    icon: Snowflake,
    title: "Heating & AC",
    description: "Climate control for year-round comfort"
  },
  {
    icon: Coffee,
    title: "Coffee Bar",
    description: "Premium espresso machine and coffee selection"
  },
  {
    icon: Tv,
    title: "Entertainment",
    description: "Smart TVs and premium streaming services"
  },
  {
    icon: Wind,
    title: "Fresh Mountain Air",
    description: "Large outdoor terraces and balconies"
  },
  {
    icon: Bath,
    title: "Spa Bathrooms",
    description: "Luxury bathrooms with rainfall showers and soaking tubs"
  },
  {
    icon: TreePine,
    title: "Forest Setting",
    description: "Surrounded by pristine pine forest and nature trails"
  }
];

export function Amenities() {
  return (
    <section className="py-16 md:py-24 lg:py-32 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl text-center mb-6">
          Amenities
        </h2>
        <p className="text-center text-muted-foreground text-lg mb-12 md:mb-16 max-w-2xl mx-auto">
          Every detail designed for your comfort and enjoyment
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
