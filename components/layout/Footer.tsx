import { useTranslations } from "next-intl";
import Link from "next/link";

export function Footer() {
  const t = useTranslations();

  return (
    <footer className="border-t border-border bg-bg-secondary mt-20">
      <div className="container-base py-12">
        <div className="grid grid-2 md:grid-4 gap-8 mb-8">
          <div>
            <h4 className="font-display font-bold text-lg mb-4 text-cyan">
              {t("nav.logo")}
            </h4>
            <p className="text-text-secondary text-sm">{t("footer.tagline")}</p>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-4 uppercase tracking-wider">
              {t("nav.architecture")}
            </h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <a href="#" className="hover:text-cyan transition-colors">
                  System Design
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan transition-colors">
                  Bootstrap Flow
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan transition-colors">
                  Query Engine
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-4 uppercase tracking-wider">
              {t("nav.tools")}
            </h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <a href="#" className="hover:text-cyan transition-colors">
                  File Tools
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan transition-colors">
                  Shell Tools
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan transition-colors">
                  Agent Tools
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-4 uppercase tracking-wider">
              Resources
            </h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <a href="#" className="hover:text-cyan transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan transition-colors">
                  GitHub
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan transition-colors">
                  Issues
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="text-sm text-text-secondary">
              <p>{t("footer.source")}</p>
              <p>
                {t("nav.logo")} <span className="text-cyan">{t("footer.version")}</span>
              </p>
            </div>
            <p className="text-xs text-text-tertiary max-w-md">
              {t("footer.disclaimer")}
            </p>
            <p className="text-xs text-text-tertiary">
              {t("footer.copyright")} © {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
