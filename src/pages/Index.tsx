import { lazy, Suspense } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

// Lazy load animated components to reduce initial bundle size
const AnimatedBackground = lazy(() => import("@/components/AnimatedBackground"));
const FloatingElements = lazy(() => import("@/components/FloatingElements"));

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <Suspense fallback={null}>
        <AnimatedBackground />
        <FloatingElements />
      </Suspense>
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <Skills />
        <Experience />
        <Contact />
      </div>
    </div>
  );
};

export default Index;
