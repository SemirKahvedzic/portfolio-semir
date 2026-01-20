import { Button } from "@/components/ui/button";
import { Mail, MapPin, Linkedin, Calendar, Send, Heart } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const Contact = () => {
  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "semirfsk@gmail.com",
      href: "mailto:semirfsk@gmail.com",
      emoji: "📧"
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      value: "Semir Kahvedžić",
      href: "https://linkedin.com/in/semir-kahvedžić-469482238",
      emoji: "💼"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Location",
      value: "Sarajevo, Bosnia",
      href: null,
      emoji: "📍"
    }
  ];

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-28 bg-background relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-pattern opacity-50" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold mb-3 sm:mb-4 text-foreground">
              📬 Let's Chat!
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-2">
              Looking for a QA superhero? I'm your guy! 🦸‍♂️
            </p>
          </div>
        </ScrollReveal>

        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* Contact Information */}
            <ScrollReveal delay={100} direction="up">
              <div className="relative group h-full">
                {/* Offset shadow */}
                <div className="absolute inset-0 bg-primary rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3" />
                
                {/* Card */}
                <div className="relative bg-card border-2 border-foreground/15 rounded-2xl p-5 sm:p-6 h-full transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                  <h3 className="font-heading font-bold text-foreground text-base sm:text-lg mb-4 flex items-center gap-2">
                    <span className="text-xl">📋</span> Contact Info
                  </h3>
                  <div className="space-y-4">
                    {contactInfo.map((info, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/15 rounded-xl flex items-center justify-center text-lg">
                          {info.emoji}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider font-semibold">{info.label}</p>
                          {info.href ? (
                            <a 
                              href={info.href}
                              target={info.href.startsWith('http') ? '_blank' : undefined}
                              rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                              className="text-foreground hover:text-primary transition-colors text-sm sm:text-base font-semibold truncate block"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-foreground text-sm sm:text-base font-semibold">{info.value}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Quick Actions */}
            <ScrollReveal delay={200} direction="up">
              <div className="relative group h-full">
                {/* Offset shadow */}
                <div className="absolute inset-0 bg-accent rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3" />
                
                {/* Card */}
                <div className="relative bg-card border-2 border-foreground/15 rounded-2xl p-5 sm:p-6 h-full transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                  <h3 className="font-heading font-bold text-foreground text-base sm:text-lg mb-4 flex items-center gap-2">
                    <span className="text-xl">🚀</span> Quick Actions
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                    Ready to level up your QA game? Let's connect and make awesome things happen!
                  </p>
                  
                  <div className="space-y-2 sm:space-y-3">
                    <Button className="w-full h-11 text-sm font-heading font-bold rounded-xl border-2 border-foreground/20 shadow-cartoon hover:shadow-lg hover:-translate-y-0.5 transition-all" asChild>
                      <a href="mailto:semirfsk@gmail.com?subject=Portfolio%20Inquiry">
                        <Send className="w-4 h-4" />
                        Send Email
                      </a>
                    </Button>
                    
                    <Button variant="outline" className="w-full h-11 text-sm font-heading font-bold rounded-xl border-2 border-foreground/15 bg-card shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all" asChild>
                      <a href="https://cal.com/semir-kahvedzic-kmfakz" target="_blank" rel="noopener noreferrer">
                        <Calendar className="w-4 h-4" />
                        Book a Call
                      </a>
                    </Button>
                    
                    <Button variant="outline" className="w-full h-11 text-sm font-heading font-bold rounded-xl border-2 border-foreground/15 bg-card shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all" asChild>
                      <a href="https://linkedin.com/in/semir-kahvedžić-469482238" target="_blank" rel="noopener noreferrer">
                        <Linkedin className="w-4 h-4" />
                        Connect on LinkedIn
                      </a>
                    </Button>
                  </div>

                  <div className="pt-4 mt-4 border-t-2 border-foreground/10">
                    <p className="text-[10px] sm:text-xs text-muted-foreground text-center flex items-center justify-center gap-1">
                      <Heart className="w-3 h-3 text-secondary" />
                      Available for full-time & consulting
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
