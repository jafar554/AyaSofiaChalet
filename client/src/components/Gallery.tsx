import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import livingRoomImage from "@assets/generated_images/Living_room_with_fireplace_a680b151.png";
import bedroomImage from "@assets/generated_images/Master_bedroom_mountain_view_a4f84b9d.png";
import kitchenImage from "@assets/generated_images/Gourmet_kitchen_interior_072fd827.png";
import deckImage from "@assets/generated_images/Outdoor_deck_with_hot_tub_ad8a3ec2.png";
import bathroomImage from "@assets/generated_images/Spa_bathroom_mountain_view_21248d62.png";
import exteriorImage from "@assets/generated_images/Chalet_winter_exterior_wide_250f5fd5.png";
import diningImage from "@assets/generated_images/Dining_room_sunset_ambiance_f406fa01.png";

const galleryImages = [
  { src: livingRoomImage, alt: "غرفة المعيشة المريحة", title: "غرفة المعيشة" },
  { src: bedroomImage, alt: "غرفة النوم الرئيسية", title: "غرفة النوم" },
  { src: kitchenImage, alt: "المطبخ المجهز", title: "المطبخ" },
  { src: deckImage, alt: "المسبح الخارجي", title: "المسبح الخارجي" },
  { src: bathroomImage, alt: "دورة المياه الفاخرة", title: "الحمام" },
  { src: exteriorImage, alt: "الواجهة الخارجية للشاليه", title: "الواجهة الخارجية" },
  { src: diningImage, alt: "منطقة الطعام", title: "صالة الطعام" },
];

export function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setLightboxOpen(true);
  };

  const navigate = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      setSelectedIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
    } else {
      setSelectedIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
    }
  };

  return (
    <>
      <section id="gallery" className="py-16 md:py-24 lg:py-32 px-6 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-4xl md:text-5xl mb-4">
              معرض الصور
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              صور توضيحية مؤقتة. سنضيف صور وفيديوهات حقيقية قريباً.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <button
                key={index}
                onClick={() => openLightbox(index)}
                className="group relative overflow-hidden rounded-lg aspect-[4/3] hover-elevate active-elevate-2 shadow-md"
                data-testid={`button-gallery-image-${index}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-semibold text-lg">{image.title}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 text-white hover:bg-white/10"
            data-testid="button-close-lightbox"
          >
            <X className="h-8 w-8" />
          </Button>
          
          <Button
            size="icon"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              navigate('prev');
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10"
            data-testid="button-prev-image"
          >
            <ChevronRight className="h-8 w-8" />
          </Button>

          <Button
            size="icon"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              navigate('next');
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10"
            data-testid="button-next-image"
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>

          <div className="flex flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
            <img
              src={galleryImages[selectedIndex].src}
              alt={galleryImages[selectedIndex].alt}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <p className="text-white text-lg font-medium">
              {galleryImages[selectedIndex].title}
            </p>
            <p className="text-white/60 text-sm">
              {selectedIndex + 1} / {galleryImages.length}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
