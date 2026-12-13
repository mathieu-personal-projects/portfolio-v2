import { Languages, Mail, Menu, X } from "lucide-react";
import { GitHubIcon, GitLabIcon, LinkedInIcon } from "./icons";
import { useTranslation } from "@/lib/i18n";
import { Link, useRouter } from "@/lib/router";
import { useState } from "react";
import logoSrc from "../assets/logos/ma-logo.png";

const routes = [
  { path: "/experience", key: "experience" as const },
  { path: "/projects", key: "projects" as const },
  { path: "/education", key: "education" as const },
  { path: "/achievements", key: "achievements" as const },
  { path: "/skills", key: "skills" as const },
  { path: "/contact", key: "contact" as const },
];

export function Nav() {
  const { lang, setLang, t } = useTranslation();
  const { path } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="shrink-0 border-b border-border px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between h-12">
          <Link to="/" className="hover:opacity-70 transition-opacity">
            <img src={logoSrc} alt="Mathieu Audibert" className="h-7 w-auto" />
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {routes.map((route) => (
              <Link
                key={route.path}
                to={route.path}
                className={`text-[11px] tracking-widest uppercase transition-colors ${
                  path === route.path
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.nav[route.key]}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === "en" ? "fr" : "en")}
              className="text-[11px] font-mono font-semibold text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5 cursor-pointer"
              aria-label={lang === "en" ? "Switch to French" : "Switch to English"}
            >
              <Languages className="size-3.5" />
              {lang === "en" ? "EN" : "FR"}
            </button>
            <span className="w-px h-4 bg-border" />
            <div className="hidden sm:flex items-center gap-2.5">
              <a href="mailto:mathieu.audibert27@gmail.com" aria-label="Email" className="text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="size-3.5" />
              </a>
              <a href="https://linkedin.com/in/mathieu-audibert" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-foreground transition-colors">
                <LinkedInIcon className="size-3.5" />
              </a>
              <a href="https://github.com/MathieuAudibert" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-foreground transition-colors">
                <GitHubIcon className="size-3.5" />
              </a>
              <a href="https://gitlab.com/MathieuAudibert" target="_blank" rel="noopener noreferrer" aria-label="GitLab" className="text-muted-foreground hover:text-foreground transition-colors">
                <GitLabIcon className="size-3.5" />
              </a>
            </div>
            <button
              className="lg:hidden text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-12 z-50 bg-background border-t border-border">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {routes.map((route) => (
              <Link
                key={route.path}
                to={route.path}
                className={`text-sm tracking-widest uppercase transition-colors ${
                  path === route.path
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {t.nav[route.key]}
              </Link>
            ))}
            <div className="flex items-center gap-4 mt-4 sm:hidden">
              <a href="mailto:mathieu.audibert27@gmail.com" aria-label="Email" className="text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="size-4" />
              </a>
              <a href="https://linkedin.com/in/mathieu-audibert" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-foreground transition-colors">
                <LinkedInIcon className="size-4" />
              </a>
              <a href="https://github.com/MathieuAudibert" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-foreground transition-colors">
                <GitHubIcon className="size-4" />
              </a>
              <a href="https://gitlab.com/MathieuAudibert" target="_blank" rel="noopener noreferrer" aria-label="GitLab" className="text-muted-foreground hover:text-foreground transition-colors">
                <GitLabIcon className="size-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
