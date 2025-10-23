import { useState } from "react";
import { X } from "lucide-react";
import livingRoomImage from "@assets/generated_images/Living_room_with_fireplace_a680b151.png";
import bedroomImage from "@assets/generated_images/Master_bedroom_mountain_view_a4f84b9d.png";
import kitchenImage from "@assets/generated_images/Gourmet_kitchen_interior_072fd827.png";
import deckImage from "@assets/generated_images/Outdoor_deck_with_hot_tub_ad8a3ec2.png";
import bathroomImage from "@assets/generated_images/Spa_bathroom_mountain_view_21248d62.png";
import exteriorImage from "@assets/generated_images/Chalet_winter_exterior_wide_250f5fd5.png";
import diningImage from "@assets/generated_images/Dining_room_sunset_ambiance_f406fa01.png";

const galleryImages = [
  { src: livingRoomImage, alt: "Cozy living room with stone fireplace" },
  { src: bedroomImage, alt: "Master bedroom with mountain views" },
  { src: kitchenImage, alt: "Gourmet kitchen with modern appliances" },
  { src: deckImage, alt: "Outdoor deck with hot tub" },
  { src: bathroomImage, alt: "Spa bathroom with mountain views" },
  { src: exteriorImage, alt: "Chalet exterior in winter" },
  { src: diningImage, alt: "Elegant dining room at sunset" },
];

export function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <section id="gallery" className="py-16 md:py-24 lg:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl text-center mb-12 md:mb-16">
            Gallery
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <button
                key={index}
                onClick={() => openLightbox(index)}
                className="group relative overflow-hidden rounded-lg aspect-[4/3] hover-elevate active-elevate-2"
                data-testid={`button-gallery-image-${index}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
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
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 text-white hover:text-white/70 transition-colors"
            data-testid="button-close-lightbox"
          >
            <X className="h-8 w-8" />
          </button>
          <img
            src={galleryImages[selectedIndex].src}
            alt={galleryImages[selectedIndex].alt}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
