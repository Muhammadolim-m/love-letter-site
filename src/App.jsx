import { useEffect, useRef, useState } from "react";
import CustomCursor from "./components/CustomCursor";
import EnvelopeLetter from "./components/EnvelopeLetter";
import FinalSurprise from "./components/FinalSurprise";
import FloatingParticles from "./components/FloatingParticles";
import HeroScreen from "./components/HeroScreen";
import MemoriesGallery from "./components/MemoriesGallery";
import MusicPlayer from "./components/MusicPlayer";
import RomanticLoader from "./components/RomanticLoader";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isOpening, setIsOpening] = useState(false);
  const letterSectionRef = useRef(null);
  const musicPlayerRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1150);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenLetter = () => {
    setIsOpening(true);
    musicPlayerRef.current?.startIfIdle();
    setTimeout(() => {
      letterSectionRef.current?.scrollIntoView({ behavior: "smooth" });
      setIsOpening(false);
    }, 320);
  };

  return (
    <>
      <RomanticLoader isVisible={isLoading} />
      <CustomCursor />
      <FloatingParticles />
      <MusicPlayer ref={musicPlayerRef} />

      <main className="app-shell">
        <HeroScreen onOpenLetter={handleOpenLetter} isOpening={isOpening} />
        <EnvelopeLetter sectionRef={letterSectionRef} />
        <MemoriesGallery />
        <FinalSurprise />
      </main>
    </>
  );
}
