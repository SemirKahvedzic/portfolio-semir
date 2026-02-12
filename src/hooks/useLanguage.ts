import { useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const SUPPORTED_LANGS = ["en", "bs"] as const;
export type Lang = (typeof SUPPORTED_LANGS)[number];

export function useLanguage() {
  const { i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const lang: Lang = useMemo(() => {
    return location.pathname.startsWith("/bs") ? "bs" : "en";
  }, [location.pathname]);

  // Sync i18n language with URL
  useEffect(() => {
    if (i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
  }, [lang, i18n]);

  // Get path without language prefix
  const getBasePath = (path: string): string => {
    if (path.startsWith("/bs/")) return path.slice(3) || "/";
    if (path === "/bs") return "/";
    return path;
  };

  // Build a localized path
  const localePath = (path: string, targetLang?: Lang): string => {
    const l = targetLang ?? lang;
    const base = getBasePath(path);
    if (l === "en") return base;
    return base === "/" ? "/bs" : `/bs${base}`;
  };

  // Switch language and navigate
  const switchLanguage = (targetLang: Lang) => {
    const basePath = getBasePath(location.pathname);
    const hash = location.hash;
    const newPath = targetLang === "en" ? basePath : (basePath === "/" ? "/bs" : `/bs${basePath}`);
    navigate(newPath + hash);
  };

  return { lang, localePath, switchLanguage, getBasePath };
}
