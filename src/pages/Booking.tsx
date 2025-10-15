import { useEffect } from "react";
import Navigation from "@/components/Navigation";

const Booking = () => {
  useEffect(() => {
    // Load Cal.com widget script
    const script = document.createElement("script");
    script.src = "https://app.cal.com/embed/embed.js";
    script.async = true;
    
    script.onload = () => {
      // Initialize Cal after script loads
      if ((window as any).Cal) {
        (window as any).Cal("init", { origin: "https://app.cal.com" });
      }
    };
    
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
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

          <div className="bg-card rounded-lg shadow-lg p-6 overflow-hidden">
            {/* Cal.com inline widget */}
            <button
              data-cal-link="semir-kahvedzic-kmfakz"
              data-cal-config='{"theme":"dark"}'
              className="w-full min-h-[700px] border-0 p-0 bg-transparent"
            >
              Click to Schedule
            </button>
          </div>

          <div className="mt-8 p-6 bg-muted/50 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Setup Instructions:</h2>
            <ol className="space-y-3 text-muted-foreground">
              <li>
                <strong>1. Create a Cal.com account:</strong> Go to{" "}
                <a
                  href="https://cal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  cal.com
                </a>{" "}
                and sign up with semirfsk@gmail.com
              </li>
              <li>
                <strong>2. Connect Google Calendar:</strong> In Cal.com settings, connect your Gmail calendar to sync availability and receive notifications
              </li>
              <li>
                <strong>3. Create an event type:</strong> Set up your meeting type (e.g., "30 Min Meeting") and customize the duration and settings
              </li>
              <li>
                <strong>4. Get your username:</strong> Your Cal.com username will be visible in your dashboard
              </li>
              <li>
                <strong>5. Update this page:</strong> Replace "your-username" in the code with your actual Cal.com username and "30min" with your event type slug
              </li>
            </ol>
            <p className="mt-4 text-sm text-muted-foreground">
              💡 Cal.com is open-source and free to use. You can customize colors, add your branding, and integrate with your Google Calendar for automatic notifications.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Booking;
