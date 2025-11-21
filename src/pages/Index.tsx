import { Suspense, lazy } from "react";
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
  return (
    <div className="min-h-screen bg-background relative">
      <Suspense fallback={null}>
        <AnimatedBackground />
        <FloatingElements />
        <SnowEffect />
        <ChristmasTree />
      </Suspense>
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <Suspense fallback={<div className="h-screen" />}>
          <Skills />
          <Experience />
          <Contact />
        </Suspense>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
