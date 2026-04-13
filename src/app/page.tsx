import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import TrustBar from "@/components/sections/TrustBar";
import CoreModules from "@/components/sections/CoreModules";
import ArchitectureExplorer from "@/components/sections/ArchitectureExplorer";
import LiveDemo from "@/components/sections/LiveDemo";
import CodeExamples from "@/components/sections/CodeExamples";
import UseCases from "@/components/sections/UseCases";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TrustBar />
        <CoreModules />
        <ArchitectureExplorer />
        <LiveDemo />
        <CodeExamples />
        <UseCases />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
