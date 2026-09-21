import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ScrollToTop from "./components/ScrollToTop";
import ScrollProgress from "./components/ScrollProgress";
import AuroraBackground from "./components/AuroraBackground";

// Global handler for unhandled promise rejections (prevents DOM crashes from GTM/external scripts)
const useGlobalErrorHandler = () => {
  useEffect(() => {
    const handleRejection = (event: PromiseRejectionEvent) => {
      // Suppress removeChild errors caused by external scripts (GTM, cookie banner, etc.)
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
// Lazy load pages for code splitting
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
const WhySeoMatters = lazy(() => import("./pages/blog/WhySeoMatters"));
const PerformanceTestingGuide = lazy(() => import("./pages/blog/PerformanceTestingGuide"));
const ConsentModeV2Guide = lazy(() => import("./pages/blog/ConsentModeV2Guide"));
const AiTestingQaGuide = lazy(() => import("./pages/blog/AiTestingQaGuide"));
const MobileAppTestingGuide = lazy(() => import("./pages/blog/MobileAppTestingGuide"));
const K6LoadTestingGuide = lazy(() => import("./pages/blog/K6LoadTestingGuide"));
const BuildingCodeElevenStudio = lazy(() => import("./pages/blog/BuildingCodeElevenStudio"));
const QaCareerPathGuide = lazy(() => import("./pages/blog/QaCareerPathGuide"));
const QaGameTestingGuide = lazy(() => import("./pages/blog/QaGameTestingGuide"));
const QaPositionsGuide = lazy(() => import("./pages/blog/QaPositionsGuide"));
const HumanSkillsTechPost = lazy(() => import("./pages/blog/HumanSkillsTechPost"));
const VibeCodingImpact = lazy(() => import("./pages/blog/VibeCodingImpact"));
const ClaudeCodeMcpWorkflow = lazy(() => import("./pages/blog/ClaudeCodeMcpWorkflow"));
const QaBackgroundBuildingApps = lazy(() => import("./pages/blog/QaBackgroundBuildingApps"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));

const queryClient = new QueryClient();

const App = () => {
  useGlobalErrorHandler();

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <AuroraBackground />
          <ScrollProgress />
          <BrowserRouter>
            <ScrollToTop />
            <Suspense fallback={<div className="min-h-screen bg-background" />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/qa-testing-sarajevo" element={<QATestingSarajevo />} />
                <Route path="/qa-engineer-sarajevo" element={<QAEngineerSarajevo />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/how-i-test-web-apps-qa-engineer-sarajevo" element={<HowITestWebApps />} />
                <Route path="/blog/playwright-automation-testing-example" element={<PlaywrightAutomationExample />} />
                <Route path="/blog/manual-testing-checklist-web-apps" element={<ManualTestingChecklist />} />
                <Route path="/blog/zap-pentesting-guide-qa-engineers" element={<ZapPentestingGuide />} />
                <Route path="/blog/sonarqube-code-quality-testing-guide" element={<SonarQubeCodeTesting />} />
                <Route path="/blog/why-seo-matters-for-your-website" element={<WhySeoMatters />} />
                <Route path="/blog/performance-testing-guide-tools-workflow" element={<PerformanceTestingGuide />} />
                <Route path="/blog/consent-mode-v2-gtm-analytics-guide" element={<ConsentModeV2Guide />} />
                <Route path="/blog/ai-testing-qa-engineer-guide-2026" element={<AiTestingQaGuide />} />
                <Route path="/blog/mobile-app-testing-guide" element={<MobileAppTestingGuide />} />
                <Route path="/blog/k6-load-testing-guide" element={<K6LoadTestingGuide />} />
                <Route path="/blog/building-code-eleven-studio" element={<BuildingCodeElevenStudio />} />
                <Route path="/blog/qa-engineer-career-path-salary-guide-2026" element={<QaCareerPathGuide />} />
                <Route path="/blog/qa-game-testing-guide" element={<QaGameTestingGuide />} />
                <Route path="/blog/qa-positions-explained-complete-guide" element={<QaPositionsGuide />} />
                <Route path="/blog/human-skills-are-the-new-tech-skills" element={<HumanSkillsTechPost />} />
                <Route path="/blog/how-vibe-coding-affects-developers-and-qa" element={<VibeCodingImpact />} />
                <Route path="/blog/claude-code-jira-slack-mcp-workflow" element={<ClaudeCodeMcpWorkflow />} />
                <Route path="/blog/how-qa-background-helps-build-applications-from-scratch" element={<QaBackgroundBuildingApps />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/cookie-policy" element={<CookiePolicy />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
};

export default App;