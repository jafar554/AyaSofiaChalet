import { Hero } from "@/components/Hero";
import { Gallery } from "@/components/Gallery";
import { Amenities } from "@/components/Amenities";
import { RoomDetails } from "@/components/RoomDetails";
import { Pricing } from "@/components/Pricing";
import { Location } from "@/components/Location";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="fixed top-6 left-6 z-40">
        <ThemeToggle />
      </div>
      
      <Hero />
      <Gallery />
      <Amenities />
      <RoomDetails />
      <Pricing />
      <Location />
      <Contact />
      <Footer />
    </div>
  );
}
