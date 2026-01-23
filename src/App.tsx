import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import QATestingSarajevo from "./pages/QATestingSarajevo";
import QAEngineerSarajevo from "./pages/QAEngineerSarajevo";
import Blog from "./pages/Blog";
import HowITestWebApps from "./pages/blog/HowITestWebApps";
import PlaywrightAutomationExample from "./pages/blog/PlaywrightAutomationExample";
import ManualTestingChecklist from "./pages/blog/ManualTestingChecklist";
import ScrollToTop from "./components/ScrollToTop";
import ChatToggle from "./components/ChatToggle";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/qa-testing-sarajevo" element={<QATestingSarajevo />} />
            <Route path="/qa-engineer-sarajevo" element={<QAEngineerSarajevo />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/how-i-test-web-apps-qa-engineer-sarajevo" element={<HowITestWebApps />} />
            <Route path="/blog/playwright-automation-testing-example" element={<PlaywrightAutomationExample />} />
            <Route path="/blog/manual-testing-checklist-web-apps" element={<ManualTestingChecklist />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <ChatToggle />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;