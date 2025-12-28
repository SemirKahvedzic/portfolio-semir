import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Linkedin, Calendar } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const Contact = () => {
  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "semirfsk@gmail.com",
      href: "mailto:semirfsk@gmail.com"
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      value: "Semir Kahvedžić",
      href: "https://linkedin.com/in/semir-kahvedžić-469482238"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Location",
      value: "Aerodromska 23, 71000 Sarajevo",
      href: null
    }
  ];

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4 text-foreground">
              Get In Touch
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Looking for a skilled QA Engineer for penetration testing, security assessment, or test automation? Let's discuss how I can help ensure your software's quality.
            </p>
          </div>
        </ScrollReveal>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Information */}
            <ScrollReveal delay={100} direction="left">
              <Card className="card-professional bg-card h-full">
                <CardHeader>
                  <CardTitle className="text-foreground">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                        {info.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">{info.label}</p>
                        {info.href ? (
                          <a 
                            href={info.href}
                            target={info.href.startsWith('http') ? '_blank' : undefined}
                            rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="text-foreground hover:text-primary transition-colors text-sm font-medium truncate block"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-foreground text-sm font-medium">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </ScrollReveal>

            {/* Quick Actions */}
            <ScrollReveal delay={200} direction="right">
              <Card className="card-professional bg-card h-full">
                <CardHeader>
                  <CardTitle className="text-foreground">Let's Connect</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    As a Quality Assurance professional with expertise in security testing and automation, I'm always interested in discussing new opportunities and challenges.
                  </p>
                  
                  <div className="space-y-3 pt-2">
                    <Button variant="default" className="w-full" asChild>
                      <a href="mailto:semirfsk@gmail.com?subject=Portfolio%20Inquiry">
                        <Mail className="w-4 h-4" />
                        Send Email
                      </a>
                    </Button>
                    
                    <Button variant="outline" className="w-full" asChild>
                      <a href="https://cal.com/semir-kahvedzic-kmfakz" target="_blank" rel="noopener noreferrer">
                        <Calendar className="w-4 h-4" />
                        Book a Call
                      </a>
                    </Button>
                    
                    <Button variant="outline" className="w-full" asChild>
                      <a href="https://linkedin.com/in/semir-kahvedžić-469482238" target="_blank" rel="noopener noreferrer">
                        <Linkedin className="w-4 h-4" />
                        Connect on LinkedIn
                      </a>
                    </Button>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground text-center">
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