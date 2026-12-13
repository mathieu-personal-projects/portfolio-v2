import { ExternalLink } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

export function Achievements() {
  const { t } = useTranslation();

  return (
    <div className="min-h-full max-w-3xl mx-auto px-6 py-16">
      <div className="mb-10">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em]">{t.achievements.title}</h2>
        <div className="w-full h-px bg-foreground/15 mt-3 mb-2" />
        <p className="text-xs text-muted-foreground">{t.achievements.subtitle}</p>
      </div>

      <div className="space-y-0">
        {/* Paper */}
        <div className="py-7">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-muted-foreground">
                {t.achievements.paper}
              </span>
              <h3 className="font-semibold text-sm mt-1">
                Intelligent Monitoring of Micro-Services Prototype
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Anomaly Detection · Dynamic Weight Selection · Log Analysis
              </p>
            </div>
            <a
              href="https://gitlab.com/proteus2583324"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors shrink-0 mt-1"
              aria-label="View paper source"
            >
              <ExternalLink className="size-3.5" />
            </a>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mt-3">
            {t.achievements.paperDesc}
          </p>
        </div>

        {/* Hackathon */}
        <div className="py-7 border-t border-border">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-muted-foreground">
                  {t.achievements.hackathon}
                </span>
                <span className="text-xs text-muted-foreground font-mono">Sep 2026</span>
              </div>
              <h3 className="font-semibold text-sm mt-1">
                Crédit Agricole Data x AI Hackathon
              </h3>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mt-3">
            {t.achievements.hackathonDesc}
          </p>
        </div>

        {/* Jane Street Puzzle */}
        <div className="py-7 border-t border-border">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-muted-foreground">
                  {t.achievements.puzzle}
                </span>
                <span className="text-xs text-muted-foreground font-mono">Aug 2026</span>
              </div>
              <h3 className="font-semibold text-sm mt-1">Jane Street Puzzle</h3>
            </div>
            <a
              href="https://github.com/mathieu-personal-projects/jane-street-puzzles"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors shrink-0 mt-1"
              aria-label="View puzzle source"
            >
              <ExternalLink className="size-3.5" />
            </a>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mt-3">
            {t.achievements.puzzleDesc}
          </p>
        </div>
      </div>
    </div>
  );
}
