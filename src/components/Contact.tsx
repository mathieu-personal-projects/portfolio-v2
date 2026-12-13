import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, GitLabIcon } from "./icons";
import { useTranslation } from "@/lib/i18n";
import { FaStackOverflow } from "react-icons/fa";

const links = [
  { label: "GitHub", href: "https://github.com/MathieuAudibert", icon: GitHubIcon },
  { label: "GitLab", href: "https://gitlab.com/MathieuAudibert", icon: GitLabIcon },
  { label: "Stack Overflow", href: "https://stackoverflow.com/users/29716694/mathieu", icon: FaStackOverflow },
  { label: "LinkedIn", href: "https://linkedin.com/in/mathieu-audibert", icon: LinkedInIcon },
];

export function Contact() {
  const { t } = useTranslation();

  return (
    <div className="min-h-full flex flex-col justify-center max-w-3xl mx-auto px-6 py-16">
      <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight">
        {t.footer.title}
      </h2>

      <p className="text-sm text-muted-foreground mt-4 max-w-lg leading-relaxed">
        {t.footer.subtitle}
      </p>

      <div className="w-16 h-px bg-foreground/20 mt-8 mb-8" />

      <a
        href="mailto:mathieu.audibert27@gmail.com"
        className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground transition-colors w-fit"
      >
        <Mail className="size-4" />
        {t.footer.getInTouch}
      </a>

      <div className="flex flex-wrap gap-5 mt-10">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith("mailto") ? undefined : "_blank"}
            rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <link.icon className="size-4" />
            {link.label}
          </a>
        ))}
      </div>

      <div className="mt-auto pt-16">
        <div className="h-px bg-border mb-6" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">Mathieu Audibert — {t.hero.title}</p>
          <p className="text-xs text-muted-foreground font-mono">France</p>
        </div>
      </div>
    </div>
  );
}
