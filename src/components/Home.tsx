import { Mail, Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon, GitLabIcon } from "./icons";
import { useTranslation } from "@/lib/i18n";
import { FaStackOverflow } from "react-icons/fa";

export function Home() {
  const { t } = useTranslation();

  return (
    <div className="min-h-full flex flex-col justify-center max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight leading-[0.95]">
        Mathieu Audibert
      </h1>

      <p className="text-lg sm:text-xl text-muted-foreground mt-4">
        {t.hero.title}
      </p>

      <div className="w-16 h-px bg-foreground/20 mt-8 mb-8" />

      <div className="space-y-4 max-w-2xl">
        <p className="text-sm text-muted-foreground leading-relaxed">{t.hero.bio1}</p>
        <p className="text-sm text-muted-foreground leading-relaxed">{t.hero.bio2}</p>
      </div>

      <div className="flex flex-wrap gap-8 mt-10">
        {t.hero.stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-2xl font-semibold tracking-tight">{stat.value}</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-10 text-sm">
        <a
          href="mailto:mathieu.audibert27@gmail.com"
          className="inline-flex items-center gap-1.5 underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground transition-colors"
        >
          <Mail className="size-3.5" />
          {t.hero.getInTouch}
        </a>
        <span className="inline-flex items-center gap-1.5 text-muted-foreground/40 cursor-not-allowed line-through">
          <Download className="size-3.5" />
          {t.hero.resume}
        </span>
        <a
          href="https://github.com/MathieuAudibert"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground transition-colors"
        >
          <GitHubIcon className="size-3.5" />
          GitHub
        </a>
        <a
          href="https://gitlab.com/MathieuAudibert"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground transition-colors"
        >
          <GitLabIcon className="size-3.5" />
          GitLab
        </a>
        <a
          href="https://stackoverflow.com/users/29716694/mathieu"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground transition-colors"
        >
          <FaStackOverflow className="size-3.5" />
          Stack Overflow
        </a>
        <a
          href="https://linkedin.com/in/mathieu-audibert"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground transition-colors"
        >
          <LinkedInIcon className="size-3.5" />
          LinkedIn
        </a>
      </div>
    </div>
  );
}
