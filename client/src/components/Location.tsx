import { Card } from "@/components/ui/card";
import { MapPin, Navigation, Clock } from "lucide-react";

const nearby = [
  {
    name: "Ski Resort",
    distance: "2.5 miles",
    time: "8 min drive"
  },
  {
    name: "Village Center",
    distance: "1.8 miles",
    time: "5 min drive"
  },
  {
    name: "Hiking Trails",
    distance: "0.3 miles",
    time: "5 min walk"
  },
  {
    name: "Lake & Marina",
    distance: "4 miles",
    time: "12 min drive"
  }
];

export function Location() {
  return (
    <section className="py-16 md:py-24 lg:py-32 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl text-center mb-12 md:mb-16">
          Location
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="aspect-video rounded-lg overflow-hidden bg-muted mb-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2822.7806761080233!2d-93.29138368446431!3d44.96844997909819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x52b333909377bbbd%3A0x939fc9842f7aee07!2sMinneapolis%2C%20MN%2C%20USA!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Chalet Location Map"
              />
            </div>
            
            <div className="flex items-start gap-3 text-muted-foreground">
              <MapPin className="h-5 w-5 mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-foreground mb-1">Address</p>
                <p className="leading-relaxed">
                  Mountain Ridge Road<br />
                  Alpine Valley, CO 81234<br />
                  United States
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-2xl md:text-3xl mb-6">
              Nearby Attractions
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Nestled in the heart of the mountains, Aya Sofia Chalet offers the perfect blend of seclusion and accessibility. Enjoy easy access to world-class skiing, hiking trails, and local amenities.
            </p>

            <div className="space-y-4">
              {nearby.map((location, index) => (
                <Card
                  key={index}
                  className="p-4"
                  data-testid={`location-${index}`}
                >
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="font-semibold">
                      {location.name}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Navigation className="h-4 w-4" />
                        {location.distance}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {location.time}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
