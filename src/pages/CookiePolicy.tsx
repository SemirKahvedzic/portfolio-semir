import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const CookiePolicy = () => {
  return (
    <>
      <Helmet>
        <title>Cookie Policy | Semir Kahvedžić</title>
        <meta name="description" content="Cookie Policy for Semir Kahvedžić's portfolio website. Learn about the cookies we use and how to manage your preferences." />
        <link rel="canonical" href="https://portfoliosemir.com/cookie-policy" />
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
                <h1 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">Cookie Policy for portfoliosemir.com</h1>
                <p className="text-sm text-muted-foreground">Last updated: January 2026</p>
              </header>

              <section className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground border-l-4 border-primary pl-4">What Are Cookies?</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Cookies are small text files that are stored on your device when you visit a website. They help the 
                  website remember your preferences and improve your browsing experience. Cookies can be "persistent" 
                  (remaining on your device for a set period) or "session" cookies (deleted when you close your browser).
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground border-l-4 border-primary pl-4">How I Use Cookies</h2>
                <p className="text-muted-foreground">This website uses cookies for the following purposes:</p>

                <h3 className="font-heading text-lg font-semibold text-foreground">Essential Cookies</h3>
                <p className="text-muted-foreground">
                  These cookies are necessary for the website to function properly. They enable basic features like 
                  page navigation and cannot be disabled.
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
                  <li><strong className="text-foreground">Theme preference</strong> - Remembers your light/dark mode selection</li>
                </ul>

                <h3 className="font-heading text-lg font-semibold text-foreground pt-2">Analytics Cookies</h3>
                <p className="text-muted-foreground">
                  These cookies help me understand how visitors interact with the website by collecting and reporting 
                  information anonymously.
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
                  <li><strong className="text-foreground">Google Analytics</strong> - Tracks page views, session duration, and user behavior</li>
                </ul>

                <h3 className="font-heading text-lg font-semibold text-foreground pt-2">Third-Party Cookies</h3>
                <p className="text-muted-foreground">Some third-party services used on this website may set their own cookies:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
                  <li><strong className="text-foreground">Cal.com</strong> - Used for the booking calendar functionality</li>
                </ul>
              </section>
              <p>
                These cookies are necessary for the website to function properly. They enable basic features like 
                page navigation and cannot be disabled.
              </p>
              <ul>
                <li><strong>Theme preference</strong> - Remembers your light/dark mode selection</li>
              </ul>

              <h3>Analytics Cookies</h3>
              <p>
                These cookies help me understand how visitors interact with the website by collecting and reporting 
                information anonymously.
              </p>
              <ul>
                <li><strong>Google Analytics</strong> - Tracks page views, session duration, and user behavior</li>
              </ul>

              <h3>Third-Party Cookies</h3>
              <p>Some third-party services used on this website may set their own cookies:</p>
              <ul>
                <li><strong>Cal.com</strong> - Used for the booking calendar functionality</li>
              </ul>

              <section className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground border-l-4 border-primary pl-4">Cookie Details</h2>
                <div className="overflow-x-auto rounded-lg border border-border">
                  <table className="min-w-full text-sm">
                    <thead className="bg-muted">
                      <tr>
                        <th className="px-4 py-3 text-left font-heading font-semibold text-foreground">Cookie Name</th>
                        <th className="px-4 py-3 text-left font-heading font-semibold text-foreground">Purpose</th>
                        <th className="px-4 py-3 text-left font-heading font-semibold text-foreground">Duration</th>
                        <th className="px-4 py-3 text-left font-heading font-semibold text-foreground">Type</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      <tr>
                        <td className="px-4 py-3 text-muted-foreground">theme</td>
                        <td className="px-4 py-3 text-muted-foreground">Stores your theme preference</td>
                        <td className="px-4 py-3 text-muted-foreground">1 year</td>
                        <td className="px-4 py-3 text-muted-foreground">Essential</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-muted-foreground">_ga</td>
                        <td className="px-4 py-3 text-muted-foreground">Google Analytics - distinguishes users</td>
                        <td className="px-4 py-3 text-muted-foreground">2 years</td>
                        <td className="px-4 py-3 text-muted-foreground">Analytics</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-muted-foreground">_ga_*</td>
                        <td className="px-4 py-3 text-muted-foreground">Google Analytics - maintains session state</td>
                        <td className="px-4 py-3 text-muted-foreground">2 years</td>
                        <td className="px-4 py-3 text-muted-foreground">Analytics</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground border-l-4 border-primary pl-4">Managing Cookies</h2>
                <p className="text-muted-foreground">
                  You can control and manage cookies in several ways. Please note that removing or blocking cookies 
                  may impact your user experience and some features may no longer be available.
                </p>

                <h3 className="font-heading text-lg font-semibold text-foreground">Browser Settings</h3>
                <p className="text-muted-foreground">
                  Most browsers allow you to refuse or accept cookies through their settings. Here are links to 
                  manage cookies in popular browsers:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
                  <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">Google Chrome</a></li>
                  <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">Mozilla Firefox</a></li>
                  <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">Safari</a></li>
                  <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">Microsoft Edge</a></li>
                </ul>

                <h3 className="font-heading text-lg font-semibold text-foreground pt-2">Opt-Out Options</h3>
                <p className="text-muted-foreground">You can opt out of Google Analytics tracking by:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
                  <li>Installing the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">Google Analytics Opt-out Browser Add-on</a></li>
                  <li>Adjusting your cookie preferences through our cookie consent banner</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground border-l-4 border-primary pl-4">Updates to This Policy</h2>
                <p className="text-muted-foreground">
                  I may update this Cookie Policy from time to time to reflect changes in technology or legal 
                  requirements. Please check this page periodically for updates.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground border-l-4 border-primary pl-4">Contact</h2>
                <p className="text-muted-foreground">
                  If you have questions about this Cookie Policy, please contact me through the 
                  <Link to="/#contact" className="text-primary hover:underline font-medium"> contact form</Link> on this website.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground border-l-4 border-primary pl-4">Related Policies</h2>
                <p className="text-muted-foreground">
                  For more information about how I handle your data, please read my 
                  <Link to="/privacy-policy" className="text-primary hover:underline font-medium"> Privacy Policy</Link>.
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

export default CookiePolicy;
