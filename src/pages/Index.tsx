import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatToggle from "@/components/ChatToggle";
import WelcomeOverlay from "@/components/WelcomeOverlay";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <WelcomeOverlay />
      <Navigation />
      <Hero />
      <Skills />
      <Experience />
      <Contact />
      <Footer />
      <ChatToggle />
    </div>
  );
};

export default Index;