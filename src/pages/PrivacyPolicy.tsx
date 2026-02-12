import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Semir Kahvedžić</title>
        <meta name="description" content="Privacy Policy for Semir Kahvedžić's portfolio website. Learn how we collect, use, and protect your personal information." />
        <link rel="canonical" href="https://portfoliosemir.com/privacy-policy" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Navigation />
        
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
            <Button variant="ghost" asChild className="mb-6 -ml-2">
              <Link to="/" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
            </Button>

            <article className="space-y-8">
              <header className="space-y-4">
                <h1 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">Privacy Policy for portfoliosemir.com</h1>
                <p className="text-sm text-muted-foreground">Last updated: January 2026</p>
              </header>

              <section className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground border-l-4 border-primary pl-4">Introduction</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Welcome to my portfolio website. I respect your privacy and am committed to protecting your personal data. 
                  This privacy policy explains how I collect, use, and safeguard your information when you visit my website.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground border-l-4 border-primary pl-4">Information I Collect</h2>
                <h3 className="font-heading text-lg font-semibold text-foreground">Information You Provide</h3>
                <p className="text-muted-foreground">When you contact me through the website, I may collect:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
                  <li>Your name</li>
                  <li>Email address</li>
                  <li>Any message content you send</li>
                </ul>

                <h3 className="font-heading text-lg font-semibold text-foreground pt-2">Automatically Collected Information</h3>
                <p className="text-muted-foreground">When you visit this website, I may automatically collect:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
                  <li>IP address</li>
                  <li>Browser type and version</li>
                  <li>Device information</li>
                  <li>Pages visited and time spent</li>
                  <li>Referring website</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground border-l-4 border-primary pl-4">How I Use Your Information</h2>
                <p className="text-muted-foreground">I use the collected information to:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
                  <li>Respond to your inquiries and messages</li>
                  <li>Improve the website's performance and user experience</li>
                  <li>Analyze website traffic and usage patterns</li>
                  <li>Protect against spam and malicious activity</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground border-l-4 border-primary pl-4">Cookies and Tracking</h2>
                <p className="text-muted-foreground">
                  This website uses cookies and similar tracking technologies. For detailed information about the cookies 
                  I use and how to manage them, please see my <Link to="/cookie-policy" className="text-primary hover:underline font-medium">Cookie Policy</Link>.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground border-l-4 border-primary pl-4">Third-Party Services</h2>
                <p className="text-muted-foreground">This website may use third-party services that collect information, including:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
                  <li><strong className="text-foreground">Google Analytics</strong> - for website analytics and traffic analysis</li>
                  <li><strong className="text-foreground">Cal.com</strong> - for scheduling meetings</li>
                </ul>
                <p className="text-muted-foreground">Each third-party service has its own privacy policy governing the use of your information.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground border-l-4 border-primary pl-4">Data Security</h2>
                <p className="text-muted-foreground">
                  I implement appropriate security measures to protect your personal information. However, no method of 
                  transmission over the internet is 100% secure, and I cannot guarantee absolute security.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground border-l-4 border-primary pl-4">Your Rights</h2>
                <p className="text-muted-foreground">You have the right to:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
                  <li>Access your personal data</li>
                  <li>Request correction of inaccurate data</li>
                  <li>Request deletion of your data</li>
                  <li>Object to processing of your data</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground border-l-4 border-primary pl-4">Contact</h2>
                <p className="text-muted-foreground">
                  If you have any questions about this Privacy Policy, please contact me through the 
                  <Link to="/#contact" className="text-primary hover:underline font-medium"> contact form</Link> on this website.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground border-l-4 border-primary pl-4">Changes to This Policy</h2>
                <p className="text-muted-foreground">
                  I may update this Privacy Policy from time to time. Any changes will be posted on this page with an 
                  updated revision date.
                </p>
              </section>
            </article>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default PrivacyPolicy;
