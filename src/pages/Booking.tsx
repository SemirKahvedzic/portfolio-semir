import { useEffect } from "react";
import Navigation from "@/components/Navigation";

const Booking = () => {
  useEffect(() => {
    // Load Calendly widget script
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Schedule a Meeting
            </h1>
            <p className="text-lg text-muted-foreground">
              Book a 1-on-1 consultation with me. Select a time that works best for you.
            </p>
          </div>

          <div className="bg-card rounded-lg shadow-lg p-6">
            {/* Calendly inline widget */}
            <div
              className="calendly-inline-widget"
              data-url="https://calendly.com/your-username?hide_gdpr_banner=1&background_color=1a1a1a&text_color=ffffff&primary_color=9b87f5"
              style={{ minWidth: "320px", height: "700px" }}
            ></div>
          </div>

          <div className="mt-8 p-6 bg-muted/50 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Setup Instructions:</h2>
            <ol className="space-y-3 text-muted-foreground">
              <li>
                <strong>1. Create a Calendly account:</strong> Go to{" "}
                <a
                  href="https://calendly.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  calendly.com
                </a>{" "}
                and sign up with semirfsk@gmail.com
              </li>
              <li>
                <strong>2. Connect Google Calendar:</strong> In Calendly settings, connect your Gmail calendar to sync availability and receive notifications
              </li>
              <li>
                <strong>3. Create an event type:</strong> Set up your meeting type (e.g., "30 Min Consultation")
              </li>
              <li>
                <strong>4. Get your link:</strong> Copy your Calendly username from your dashboard
              </li>
              <li>
                <strong>5. Update this page:</strong> Replace "your-username" in the code with your actual Calendly username
              </li>
            </ol>
            <p className="mt-4 text-sm text-muted-foreground">
              💡 Alternative: You can use{" "}
              <a
                href="https://cal.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Cal.com
              </a>{" "}
              which is open-source and offers similar features.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Booking;
