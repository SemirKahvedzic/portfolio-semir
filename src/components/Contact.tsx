import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Linkedin, Calendar } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const Contact = () => {
  const contactInfo = [
    {
      icon: <Mail className="w-4 h-4 sm:w-5 sm:h-5" />,
      label: "Email",
      value: "semirfsk@gmail.com",
      href: "mailto:semirfsk@gmail.com"
    },
    {
      icon: <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />,
      label: "LinkedIn",
      value: "Semir Kahvedžić",
      href: "https://linkedin.com/in/semir-kahvedžić-469482238"
    },
    {
      icon: <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />,
      label: "Location",
      value: "Sarajevo, Bosnia",
      href: null
    }
  ];

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold mb-3 sm:mb-4 text-foreground">
              Get In Touch
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-2">
              Looking for a skilled QA Engineer for penetration testing, security assessment, or test automation? Let's connect.
            </p>
          </div>
        </ScrollReveal>

        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* Contact Information */}
            <ScrollReveal delay={100} direction="up">
              <Card className="card-professional bg-card h-full">
                <CardHeader className="pb-2 sm:pb-4">
                  <CardTitle className="text-base sm:text-lg text-foreground">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 sm:space-y-5">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center gap-3 sm:gap-4">
                      <div className="p-2 sm:p-2.5 bg-primary/10 rounded-lg text-primary">
                        {info.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">{info.label}</p>
                        {info.href ? (
                          <a 
                            href={info.href}
                            target={info.href.startsWith('http') ? '_blank' : undefined}
                            rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="text-foreground hover:text-primary transition-colors text-sm sm:text-base font-medium truncate block"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-foreground text-sm sm:text-base font-medium">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </ScrollReveal>

            {/* Quick Actions */}
            <ScrollReveal delay={200} direction="up">
              <Card className="card-professional bg-card h-full">
                <CardHeader className="pb-2 sm:pb-4">
                  <CardTitle className="text-base sm:text-lg text-foreground">Let's Connect</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 sm:space-y-4">
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    As a QA professional with expertise in security testing and automation, I'm always interested in new opportunities.
                  </p>
                  
                  <div className="space-y-2 sm:space-y-3 pt-1 sm:pt-2">
                    <Button variant="default" className="w-full h-10 sm:h-11 text-sm" asChild>
                      <a href="mailto:semirfsk@gmail.com?subject=Portfolio%20Inquiry">
                        <Mail className="w-4 h-4" />
                        Send Email
                      </a>
                    </Button>
                    
                    <Button variant="outline" className="w-full h-10 sm:h-11 text-sm" asChild>
                      <a href="https://cal.com/semir-kahvedzic-kmfakz" target="_blank" rel="noopener noreferrer">
                        <Calendar className="w-4 h-4" />
                        Book a Call
                      </a>
                    </Button>
                    
                    <Button variant="outline" className="w-full h-10 sm:h-11 text-sm" asChild>
                      <a href="https://linkedin.com/in/semir-kahvedžić-469482238" target="_blank" rel="noopener noreferrer">
                        <Linkedin className="w-4 h-4" />
                        Connect on LinkedIn
                      </a>
                    </Button>
                  </div>

                  <div className="pt-3 sm:pt-4 border-t border-border">
                    <p className="text-[10px] sm:text-xs text-muted-foreground text-center">
                      Available for full-time positions and consulting
                    </p>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;