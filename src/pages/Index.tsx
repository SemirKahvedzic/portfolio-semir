import { Suspense, lazy, useState } from "react";
import { Helmet } from "react-helmet-async";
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

// JSON-LD Structured Data for SEO
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Semir Kahvedzic",
  "jobTitle": "Software Quality Assurance Engineer",
  "description": "Expert QA Engineer specializing in penetration testing, security assessment, test automation with Playwright & Python, and comprehensive software quality assurance.",
  "url": "https://portfoliosemir.com",
  "image": "https://portfoliosemir.com/profile-hero-optimized.webp",
  "email": "semirfsk@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Sarajevo",
    "addressCountry": "Bosnia and Herzegovina"
  },
  "sameAs": [
    "https://linkedin.com/in/semir-kahvedžić-469482238"
  ],
  "knowsAbout": [
    "Software Quality Assurance",
    "Penetration Testing",
    "Security Testing",
    "OWASP ZAP",
    "Test Automation",
    "Playwright",
    "Python",
    "Azure DevOps",
    "API Testing",
    "Load Testing",
    "3D Application Testing",
    "Digital Twins"
  ],
  "hasCredential": [
    {
      "@type": "EducationalOccupationalCredential",
      "name": "Google Cybersecurity Professional Certificate",
      "credentialCategory": "Professional Certificate"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "name": "Web Application Pentesting Learning Path",
      "credentialCategory": "Professional Certificate"
    }
  ]
};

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
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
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
            <Skills />
            <Experience />
            <Contact />
          </Suspense>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Index;
