import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Linkedin, Calendar } from "lucide-react";

const Contact = ({ christmasEnabled }: { christmasEnabled: boolean }) => {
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
      value: "LinkedIn",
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
    <section id="contact" className={`py-20 relative ${christmasEnabled ? 'bg-gradient-to-b from-blue-950/5 via-blue-950/10 to-background' : 'bg-background'}`}>
      <div className="container mx-auto px-6">
        {christmasEnabled && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-400/5 to-cyan-400/5"></div>
          </div>
        )}
        <div className="text-center mb-16 relative">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ready to collaborate on your next project? Let's discuss how my QA expertise can help ensure your software's quality and security.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Information */}
            <Card className={`backdrop-blur-glass ${
              christmasEnabled 
                ? 'bg-blue-950/20 border-blue-400/30 shadow-[0_0_20px_rgba(59,130,246,0.1)]' 
                : 'bg-glass border-glass'
            }`}>
              <CardHeader>
                <CardTitle className="text-foreground">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary">
                      {info.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      {info.href ? (
                        <a 
                          href={info.href}
                          target={info.href.startsWith('http') ? '_blank' : undefined}
                          rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-foreground hover:text-primary transition-smooth break-all"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-foreground">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className={`backdrop-blur-glass ${
              christmasEnabled 
                ? 'bg-blue-950/20 border-blue-400/30 shadow-[0_0_20px_rgba(59,130,246,0.1)]' 
                : 'bg-glass border-glass'
            }`}>
              <CardHeader>
                <CardTitle className="text-foreground">Let's Connect</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground mb-6">
                  As a Quality Assurance professional with expertise in security testing, automation, and comprehensive software testing methodologies, I'm always interested in discussing new opportunities and challenges.
                </p>
                
                <div className="space-y-3">
                  <Button 
                    variant="outline" 
                    className="w-full"
                    asChild
                  >
                    <a href="mailto:semirfsk@gmail.com?subject=Portfolio%20Inquiry&body=Hello%20Semir,%0A%0AI%20found%20your%20portfolio%20and%20would%20like%20to%20discuss...">
                      <Mail className="w-4 h-4" />
                      Send Email
                    </a>
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full"
                    asChild
                  >
                    <a href="https://cal.com/semir-kahvedzic-kmfakz" target="_blank" rel="noopener noreferrer">
                      <Calendar className="w-4 h-4" />
                      Book Meeting
                    </a>
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full"
                    asChild
                  >
                    <a href="https://linkedin.com/in/semir-kahvedžić-469482238" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-4 h-4" />
                      Connect on LinkedIn
                    </a>
                  </Button>
                </div>

                <div className="pt-4 border-t border-glass">
                  <p className="text-xs text-muted-foreground text-center">
                    Available for full-time positions and consulting opportunities
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Professional Summary */}
          <Card className="mt-8 bg-gradient-secondary border-glass backdrop-blur-glass">
            <CardContent className="pt-6">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  Ready to Ensure Your Software Quality
                </h3>
                <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  With extensive experience in penetration testing, security assessment, and comprehensive QA methodologies, 
                  I specialize in identifying vulnerabilities and ensuring robust software performance. My expertise spans from 
                  traditional web applications to cutting-edge 3D environments and blockchain technologies.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;