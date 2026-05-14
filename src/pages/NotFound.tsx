import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <Helmet>
        <title>Page Not Found | Semir Kahvedžić</title>
        <meta name="description" content="The page you're looking for doesn't exist or has been moved. Head back to the homepage to explore Semir Kahvedžić's QA portfolio." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="min-h-screen bg-background flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="text-center relative z-10 max-w-md">
        {/* Large 404 text */}
        <h1 className="text-[10rem] md:text-[14rem] font-heading font-bold leading-none bg-gradient-to-b from-foreground to-foreground/20 bg-clip-text text-transparent select-none">
          404
        </h1>

        {/* Message */}
        <div className="space-y-4 -mt-6">
          <h2 className="text-2xl md:text-3xl font-heading font-semibold text-foreground">
            Page Not Found
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        {/* Button */}
        <div className="flex justify-center mt-10">
          <Button asChild variant="default" size="lg" className="gap-2">
            <Link to="/">
              <Home size={18} />
              Back to Home
            </Link>
          </Button>
        </div>

        {/* Attempted path */}
        <p className="mt-8 text-sm text-muted-foreground/60">
          Attempted path: <code className="bg-muted px-2 py-1 rounded text-xs">{location.pathname}</code>
        </p>
      </div>
      </div>
    </>
  );
};

export default NotFound;
