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
        <meta name="robots" content="noindex, follow" />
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

            <article className="prose prose-lg dark:prose-invert max-w-none">
              <h1 className="font-heading text-3xl sm:text-4xl font-bold mb-8">Cookie Policy</h1>
              
              <p className="text-muted-foreground">Last updated: January 2026</p>

              <h2>What Are Cookies?</h2>
              <p>
                Cookies are small text files that are stored on your device when you visit a website. They help the 
                website remember your preferences and improve your browsing experience. Cookies can be "persistent" 
                (remaining on your device for a set period) or "session" cookies (deleted when you close your browser).
              </p>

              <h2>How I Use Cookies</h2>
              <p>This website uses cookies for the following purposes:</p>

              <h3>Essential Cookies</h3>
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

              <h2>Cookie Details</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr>
                      <th>Cookie Name</th>
                      <th>Purpose</th>
                      <th>Duration</th>
                      <th>Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>theme</td>
                      <td>Stores your theme preference</td>
                      <td>1 year</td>
                      <td>Essential</td>
                    </tr>
                    <tr>
                      <td>_ga</td>
                      <td>Google Analytics - distinguishes users</td>
                      <td>2 years</td>
                      <td>Analytics</td>
                    </tr>
                    <tr>
                      <td>_ga_*</td>
                      <td>Google Analytics - maintains session state</td>
                      <td>2 years</td>
                      <td>Analytics</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>Managing Cookies</h2>
              <p>
                You can control and manage cookies in several ways. Please note that removing or blocking cookies 
                may impact your user experience and some features may no longer be available.
              </p>

              <h3>Browser Settings</h3>
              <p>
                Most browsers allow you to refuse or accept cookies through their settings. Here are links to 
                manage cookies in popular browsers:
              </p>
              <ul>
                <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Chrome</a></li>
                <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Mozilla Firefox</a></li>
                <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Safari</a></li>
                <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Microsoft Edge</a></li>
              </ul>

              <h3>Opt-Out Options</h3>
              <p>You can opt out of Google Analytics tracking by:</p>
              <ul>
                <li>Installing the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Analytics Opt-out Browser Add-on</a></li>
                <li>Adjusting your cookie preferences through our cookie consent banner</li>
              </ul>

              <h2>Updates to This Policy</h2>
              <p>
                I may update this Cookie Policy from time to time to reflect changes in technology or legal 
                requirements. Please check this page periodically for updates.
              </p>

              <h2>Contact</h2>
              <p>
                If you have questions about this Cookie Policy, please contact me through the 
                <Link to="/#contact" className="text-primary hover:underline"> contact form</Link> on this website.
              </p>

              <h2>Related Policies</h2>
              <p>
                For more information about how I handle your data, please read my 
                <Link to="/privacy-policy" className="text-primary hover:underline"> Privacy Policy</Link>.
              </p>
            </article>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default CookiePolicy;
