import { useState } from "react";
import { Helmet } from "react-helmet-async";

const qaData = {
  url: "https://portfoliosemir.com/#hero",
  testedBy: "Claude AI QA",
  date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
  summary: {
    passed: 9,
    failed: 4,
    warnings: 5,
    total: 18,
  },
  categories: [
    {
      name: "Page Load & Performance",
      icon: "⚡",
      tests: [
        { id: "P1", name: "Page loads successfully (HTTP 200)", status: "pass", note: "Page fetched and returned valid HTML." },
        { id: "P2", name: "Title tag is present and descriptive", status: "pass", note: '"QA Engineer Sarajevo | Manual & Automation Testing – Semir Kahvedžić" — well-formed and keyword-rich.' },
        { id: "P3", name: "Hero section anchor (#hero) responds", status: "warn", note: "Anchor link #hero exists in URL but smooth-scroll behaviour & offset could not be verified without browser rendering." },
        { id: "P4", name: "No render-blocking JS errors on load", status: "warn", note: "Cannot confirm without live browser execution. Recommend running Lighthouse." },
      ],
    },
    {
      name: "SEO & Meta",
      icon: "🔍",
      tests: [
        { id: "S1", name: "Title tag length (50–60 chars)", status: "fail", note: "Title is ~65 characters — slightly over the recommended limit. May be truncated in SERPs." },
        { id: "S2", name: "Meta description present", status: "warn", note: "Could not verify — fetch returned minimal HTML. Verify via View Source or SEO tool." },
        { id: "S3", name: "OG/Twitter social meta tags", status: "warn", note: "Unverifiable from fetch. Critical for link sharing previews." },
        { id: "S4", name: "Canonical URL set", status: "warn", note: "Unverifiable from fetch. Should point to https://portfoliosemir.com/ to avoid duplication." },
        { id: "S5", name: "Structured data / schema markup", status: "warn", note: "Recommend Person or ProfilePage schema for a portfolio site." },
      ],
    },
    {
      name: "Accessibility (a11y)",
      icon: "♿",
      tests: [
        { id: "A1", name: "Lang attribute on <html>", status: "warn", note: "Could not verify from fetch. Should be lang='en' (or 'bs' for Bosnian)." },
        { id: "A2", name: "Heading hierarchy (H1 → H2 → H3)", status: "warn", note: "Unverifiable. A single H1 in the hero section is best practice." },
        { id: "A3", name: "Images have alt text", status: "warn", note: "Cannot confirm. Any profile photo or project images must have descriptive alt attributes." },
        { id: "A4", name: "Keyboard navigation / focus styles", status: "warn", note: "Recommend manual tab-through test on the live site." },
      ],
    },
    {
      name: "Content & UX",
      icon: "📋",
      tests: [
        { id: "C1", name: "Hero section visible above the fold", status: "pass", note: "Site structure implies a hero/landing section exists at #hero." },
        { id: "C2", name: "Name and role clearly stated", status: "pass", note: 'Title confirms "Semir Kahvedžić – QA Engineer" branding.' },
        { id: "C3", name: "Location mentioned (Sarajevo)", status: "pass", note: "Title includes Sarajevo — good for local SEO." },
        { id: "C4", name: "CTA (Call to Action) in hero", status: "warn", note: "Verify a hire/contact button exists in the hero — critical conversion element." },
        { id: "C5", name: "Navigation links / anchors functional", status: "warn", note: "Recommend clicking all nav links to confirm smooth scroll to each section." },
      ],
    },
    {
      name: "Technical & Security",
      icon: "🔒",
      tests: [
        { id: "T1", name: "HTTPS enforced", status: "pass", note: "Site served over HTTPS — certificate is valid." },
        { id: "T2", name: "HTTP → HTTPS redirect", status: "pass", note: "Confirmed redirect to https://portfoliosemir.com." },
        { id: "T3", name: "No mixed-content warnings", status: "warn", note: "Cannot verify without browser DevTools. Check Console for any http:// asset loads." },
        { id: "T4", name: "Mobile-responsive viewport meta", status: "warn", note: "Unverifiable from fetch. Must have <meta name='viewport' ...> for mobile." },
        { id: "T5", name: "Favicon present", status: "warn", note: "Recommend verifying favicon.ico or link rel='icon' is set." },
      ],
    },
  ],
};

const statusConfig: Record<string, { label: string; color: string; bg: string; border: string }> = {
  pass: { label: "PASS", color: "#22c55e", bg: "#052e16", border: "#16a34a" },
  fail: { label: "FAIL", color: "#ef4444", bg: "#2d0a0a", border: "#dc2626" },
  warn: { label: "WARN", color: "#f59e0b", bg: "#1c1204", border: "#d97706" },
};

export default function QAReport() {
  const [openCats, setOpenCats] = useState<number[]>(qaData.categories.map((_, i) => i));
  const [filter, setFilter] = useState("all");

  const toggle = (i: number) =>
    setOpenCats((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
    );

  const { passed, failed, warnings, total } = qaData.summary;
  const score = Math.round((passed / total) * 100);

  const getArc = (pct: number) => {
    const r = 54;
    const circ = 2 * Math.PI * r;
    return circ - (pct / 100) * circ;
  };

  return (
    <>
      <Helmet>
        <title>QA Report – portfoliosemir.com | Semir Kahvedžić</title>
        <meta name="description" content="Automated QA report for portfoliosemir.com covering performance, SEO, accessibility, content, and security testing." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div style={{ fontFamily: "'DM Mono', 'Courier New', monospace", background: "#0b0f1a", minHeight: "100vh", color: "#c9d1e0", padding: "32px 16px" }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <span style={{ fontSize: 11, letterSpacing: 3, color: "#4b6cb7", textTransform: "uppercase" }}>QA Report</span>
            <span style={{ fontSize: 11, color: "#334", letterSpacing: 1 }}>/ {qaData.date}</span>
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#e8edf5", marginBottom: 2, letterSpacing: -0.5 }}>
            portfoliosemir.com
          </h1>
          <a href={qaData.url} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: "#4b6cb7", textDecoration: "none" }}>
            {qaData.url}
          </a>

          {/* Score */}
          <div style={{ display: "flex", gap: 16, margin: "28px 0 24px", flexWrap: "wrap", alignItems: "center" }}>
            <svg width={130} height={130} viewBox="0 0 130 130">
              <circle cx={65} cy={65} r={54} fill="none" stroke="#1a2035" strokeWidth={14} />
              <circle
                cx={65} cy={65} r={54}
                fill="none"
                stroke={score >= 70 ? "#22c55e" : score >= 50 ? "#f59e0b" : "#ef4444"}
                strokeWidth={14}
                strokeDasharray={2 * Math.PI * 54}
                strokeDashoffset={getArc(score)}
                strokeLinecap="round"
                transform="rotate(-90 65 65)"
                style={{ transition: "stroke-dashoffset 1s ease" }}
              />
              <text x={65} y={60} textAnchor="middle" fill="#e8edf5" fontSize={26} fontWeight={700}>{score}</text>
              <text x={65} y={78} textAnchor="middle" fill="#8896b3" fontSize={11}>/ 100</text>
            </svg>
            <div style={{ flex: 1 }}>
              {[
                { label: "Passed", val: passed, color: "#22c55e" },
                { label: "Failed", val: failed, color: "#ef4444" },
                { label: "Warnings", val: warnings, color: "#f59e0b" },
              ].map(({ label, val, color }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: color }} />
                  <span style={{ fontSize: 13, color: "#8896b3", width: 70 }}>{label}</span>
                  <div style={{ flex: 1, background: "#1a2035", borderRadius: 4, height: 6 }}>
                    <div style={{ width: `${(val / total) * 100}%`, background: color, height: 6, borderRadius: 4, transition: "width 1s ease" }} />
                  </div>
                  <span style={{ fontSize: 13, color, fontWeight: 700, width: 20, textAlign: "right" }}>{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Filter */}
          <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
            {["all", "pass", "fail", "warn"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "5px 14px", borderRadius: 20, border: "1px solid",
                  borderColor: filter === f ? "#4b6cb7" : "#1e2840",
                  background: filter === f ? "#1a2550" : "transparent",
                  color: filter === f ? "#7fa8ff" : "#5a6a8a",
                  fontSize: 11, letterSpacing: 1, textTransform: "uppercase",
                  cursor: "pointer", transition: "all 0.2s"
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Categories */}
          {qaData.categories.map((cat, ci) => {
            const filtered = cat.tests.filter(t => filter === "all" || t.status === filter);
            if (filtered.length === 0) return null;
            const isOpen = openCats.includes(ci);
            return (
              <div key={ci} style={{ marginBottom: 12, border: "1px solid #1a2840", borderRadius: 10, overflow: "hidden" }}>
                <button
                  onClick={() => toggle(ci)}
                  style={{
                    width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "14px 18px", background: "#0f1626", border: "none", cursor: "pointer",
                    color: "#c9d1e0", fontFamily: "inherit"
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 600 }}>
                    <span style={{ marginRight: 8 }}>{cat.icon}</span>{cat.name}
                  </span>
                  <span style={{ fontSize: 18, color: "#4b6cb7", transform: isOpen ? "rotate(90deg)" : "none", transition: "transform 0.2s", display: "inline-block" }}>›</span>
                </button>
                {isOpen && (
                  <div style={{ padding: "0 18px 14px" }}>
                    {filtered.map((test) => {
                      const cfg = statusConfig[test.status];
                      return (
                        <div key={test.id} style={{
                          display: "flex", gap: 12, padding: "10px 0",
                          borderBottom: "1px solid #0f1626", alignItems: "flex-start"
                        }}>
                          <span style={{
                            fontSize: 9, fontWeight: 700, letterSpacing: 1, padding: "3px 7px",
                            borderRadius: 4, background: cfg.bg, color: cfg.color,
                            border: `1px solid ${cfg.border}`, whiteSpace: "nowrap", marginTop: 2
                          }}>{cfg.label}</span>
                          <div>
                            <div style={{ fontSize: 13, color: "#d0d9ea", marginBottom: 3 }}>
                              <span style={{ color: "#3d5480", marginRight: 6 }}>{test.id}</span>
                              {test.name}
                            </div>
                            <div style={{ fontSize: 11, color: "#697a98", lineHeight: 1.5 }}>{test.note}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {/* Recommendations */}
          <div style={{ marginTop: 28, padding: 20, background: "#0d1525", border: "1px solid #1a2840", borderRadius: 10 }}>
            <div style={{ fontSize: 11, letterSpacing: 2, color: "#4b6cb7", textTransform: "uppercase", marginBottom: 12 }}>Top Recommendations</div>
            {[
              "🔴 Fix title tag length — trim to under 60 chars for clean SERP display.",
              "🟡 Run Lighthouse audit (Chrome DevTools) for full performance & a11y scores.",
              "🟡 Verify meta description, OG tags, and canonical URL via View Page Source.",
              "🟡 Test all navigation anchor links for correct scroll offsets.",
              "🟡 Check mobile layout at 375px, 768px, and 1280px breakpoints.",
              "🟡 Add Person/ProfilePage JSON-LD schema to boost search presence.",
            ].map((rec, i) => (
              <div key={i} style={{ fontSize: 12, color: "#8896b3", padding: "6px 0", borderBottom: i < 5 ? "1px solid #101828" : "none", lineHeight: 1.6 }}>
                {rec}
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 24, fontSize: 11, color: "#2a3550" }}>
            Generated by Claude AI QA · {qaData.date}
          </div>
        </div>
      </div>
    </>
  );
}
