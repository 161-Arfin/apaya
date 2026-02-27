import HeroSection from "@/components/HeroSection";
import LoveCounter from "@/components/LoveCounter";
import PhotoSection from "@/components/PhotoSection";
import LoveLetter from "@/components/LoveLetter";
import Footer from "@/components/Footer";
import MusicPlayer from "@/components/MusicPlayer";
import FloatingHearts from "@/components/FloatingHearts";
import LoveGame from "@/components/LoveGame";

export default function Home() {
  return (
    <main>
      <FloatingHearts />
      <HeroSection />
      <LoveCounter />
      <PhotoSection />
      <LoveLetter />
      <LoveGame />
      <Footer />
      <MusicPlayer />
    </main>
  );
}

