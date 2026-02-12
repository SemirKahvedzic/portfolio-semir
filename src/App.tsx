import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ScrollToTop from "./components/ScrollToTop";
import ChatToggle from "./components/ChatToggle";

const useGlobalErrorHandler = () => {
  useEffect(() => {
    const handleRejection = (event: PromiseRejectionEvent) => {
      if (event.reason?.message?.includes('removeChild')) {
        console.warn('Suppressed external script DOM error:', event.reason);
        event.preventDefault();
        return;
      }
    };
    window.addEventListener("unhandledrejection", handleRejection);
    return () => window.removeEventListener("unhandledrejection", handleRejection);
  }, []);
};

const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));
const QATestingSarajevo = lazy(() => import("./pages/QATestingSarajevo"));
const QAEngineerSarajevo = lazy(() => import("./pages/QAEngineerSarajevo"));
const Blog = lazy(() => import("./pages/Blog"));
const HowITestWebApps = lazy(() => import("./pages/blog/HowITestWebApps"));
const PlaywrightAutomationExample = lazy(() => import("./pages/blog/PlaywrightAutomationExample"));
const ManualTestingChecklist = lazy(() => import("./pages/blog/ManualTestingChecklist"));
const ZapPentestingGuide = lazy(() => import("./pages/blog/ZapPentestingGuide"));
const SonarQubeCodeTesting = lazy(() => import("./pages/blog/SonarQubeCodeTesting"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));

const queryClient = new QueryClient();

// Route definitions shared between EN and BS
const routeDefinitions = [
  { path: "", element: <Index /> },
  { path: "qa-testing-sarajevo", element: <QATestingSarajevo /> },
  { path: "qa-engineer-sarajevo", element: <QAEngineerSarajevo /> },
  { path: "blog", element: <Blog /> },
  { path: "blog/how-i-test-web-apps-qa-engineer-sarajevo", element: <HowITestWebApps /> },
  { path: "blog/playwright-automation-testing-example", element: <PlaywrightAutomationExample /> },
  { path: "blog/manual-testing-checklist-web-apps", element: <ManualTestingChecklist /> },
  { path: "blog/zap-pentesting-guide-qa-engineers", element: <ZapPentestingGuide /> },
  { path: "blog/sonarqube-code-quality-testing-guide", element: <SonarQubeCodeTesting /> },
  { path: "privacy-policy", element: <PrivacyPolicy /> },
  { path: "cookie-policy", element: <CookiePolicy /> },
];

const App = () => {
  useGlobalErrorHandler();

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Suspense fallback={<div className="min-h-screen bg-background" />}>
              <Routes>
                {/* English routes */}
                {routeDefinitions.map((r) => (
                  <Route key={`en-${r.path}`} path={`/${r.path}`} element={r.element} />
                ))}
                {/* Bosnian routes with /bs prefix */}
                {routeDefinitions.map((r) => (
                  <Route key={`bs-${r.path}`} path={`/bs/${r.path}`} element={r.element} />
                ))}
                <Route path="/bs" element={<Index />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            <ChatToggle />
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
};

export default App;
