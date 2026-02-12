import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/hooks/useLanguage";

const Footer = () => {
  const { t } = useTranslation();
  const { localePath } = useLanguage();

  return (
    <footer className="bg-card border-t-2 border-foreground/10 py-6 sm:py-8 relative overflow-hidden">
      <div className="absolute top-2 left-8 w-4 h-4 bg-primary/20 rounded-full" />
      <div className="absolute bottom-3 right-12 w-3 h-3 bg-accent/30 rotate-45" />
      <div className="absolute top-4 right-24 w-2 h-2 bg-secondary/25 rounded-full" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <ScrollReveal direction="fade" duration={500}>
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-4 sm:gap-3 text-xs text-muted-foreground">
              <Link to={localePath("/privacy-policy")} className="hover:text-primary transition-colors py-2 px-1 -my-2 min-h-[44px] flex items-center">
                {t("footer.privacyPolicy")}
              </Link>
              <span>•</span>
              <Link to={localePath("/cookie-policy")} className="hover:text-primary transition-colors py-2 px-1 -my-2 min-h-[44px] flex items-center">
                {t("footer.cookiePolicy")}
              </Link>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground flex items-center justify-center gap-1.5 font-medium">
              {t("footer.madeWith")} <Heart className="w-3.5 h-3.5 text-secondary fill-secondary animate-pulse" /> {t("footer.by")}{' '}
              <a 
                href="https://portfoliosemir.com/" 
                className="text-foreground hover:text-primary transition-colors font-bold"
              >
                Semir Kahvedžić
              </a>
              <span className="mx-1">•</span>
              © {new Date().getFullYear()}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
};

export default Footer;
