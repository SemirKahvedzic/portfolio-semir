import { Suspense, lazy, useState } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

// Lazy load non-critical components to improve Speed Index
const Skills = lazy(() => import("@/components/Skills"));
const Experience = lazy(() => import("@/components/Experience"));
const Contact = lazy(() => import("@/components/Contact"));
const AnimatedBackground = lazy(() => import("@/components/AnimatedBackground"));
const FloatingElements = lazy(() => import("@/components/FloatingElements"));
const SnowEffect = lazy(() => import("@/components/SnowEffect"));
const ChristmasTree = lazy(() => import("@/components/ChristmasTree"));

const Index = () => {
  const [christmasEnabled, setChristmasEnabled] = useState(() => {
    const saved = localStorage.getItem('christmasEnabled');
    return saved !== null ? saved === 'true' : true;
  });

  const toggleChristmas = (enabled: boolean) => {
    setChristmasEnabled(enabled);
    localStorage.setItem('christmasEnabled', String(enabled));
  };

  return (
    <div className="min-h-screen bg-background relative">
      <Suspense fallback={null}>
        <AnimatedBackground />
        <FloatingElements />
        {christmasEnabled && <SnowEffect />}
        {christmasEnabled && <ChristmasTree />}
      </Suspense>
      <div className="relative z-10">
        <Navigation christmasEnabled={christmasEnabled} onToggleChristmas={toggleChristmas} />
        <Hero christmasEnabled={christmasEnabled} />
        <Suspense fallback={<div className="h-screen" />}>
          <Skills christmasEnabled={christmasEnabled} />
          <Experience christmasEnabled={christmasEnabled} />
          <Contact christmasEnabled={christmasEnabled} />
        </Suspense>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
