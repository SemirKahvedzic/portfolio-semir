import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>QA Engineer Sarajevo | Testing Services - Semir K.</title>
        <meta name="description" content="QA Engineer in Sarajevo with 4+ years in manual testing, Playwright automation, security & API testing. Available for freelance and full-time roles." />
        <link rel="canonical" href="https://portfoliosemir.com/" />
        <meta property="og:title" content="QA Engineer Sarajevo | Manual & Automation Testing" />
        <meta property="og:description" content="QA Engineer in Sarajevo with 4+ years in manual testing, Playwright automation, security & API testing. Available for freelance and full-time roles." />
        <meta name="twitter:title" content="QA Engineer Sarajevo | Manual & Automation Testing" />
        <meta name="twitter:description" content="QA Engineer in Sarajevo with 4+ years in manual testing, Playwright automation, security & API testing." />
      </Helmet>
      <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
      </main>
    </>
  );
};

export default Index;