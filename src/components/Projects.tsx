import { ExternalLink } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import { useRouter } from "@/lib/router";

const names = ["Prodigieux Corp.", "Gideon", "Local ML Flow", "Eco-pulse", "Cooloc"];
const urls = [
  "https://gitlab.com/prodigieux",
  "https://github.com/MathieuAudibert/gideon",
  "https://github.com/mathieu-personal-projects/local-ml-flow",
  "https://github.com/mathieu-personal-projects/eco-pulse",
  "https://github.com/mathieu-personal-projects/Cooloc",
];
const techStacks = [
  ["Python", "Ubuntu Server", "WireGuard", "SSH"],
  ["Python", "Kafka", "Airflow", "Grafana", "PostgreSQL", "PostGIS"],
  ["Python", "FastAPI", "LocalStack", "Docker", "CI/CD"],
  ["Python", "Airflow", "GCP BigQuery", "CI/CD"],
  ["Python", "React", "PostgreSQL", "Docker", "SonarQube"],
];

export function Projects() {
  const { t } = useTranslation();
  const { navigate } = useRouter();

  return (
    <div className="min-h-full max-w-3xl mx-auto px-6 py-16">
      <div className="mb-10">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em]">{t.projects.title}</h2>
        <div className="w-full h-px bg-foreground/15 mt-3 mb-2" />
        <p className="text-xs text-muted-foreground">{t.projects.subtitle}</p>
      </div>

      <div className="space-y-0">
        {t.projects.items.map((item, i) => {
          const url = urls[i];
          return (
            <div key={i} className={`py-7 ${i > 0 ? "border-t border-border" : ""}`}>
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.15em] text-muted-foreground mb-1">
                    {item.tagline}
                  </p>
                  <h3 className="font-semibold text-sm">{names[i]}</h3>
                </div>
                {url && (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors shrink-0 mt-1"
                    aria-label={`View ${names[i]} source`}
                  >
                    <ExternalLink className="size-3.5" />
                  </a>
                )}
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {(techStacks[i] ?? []).map((tech) => (
                  <a
                    href="/skills"
                    key={tech}
                    className="text-[10px] font-mono border border-border px-2 py-0.5 rounded-full hover:bg-foreground hover:text-background transition-colors"
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); navigate("/skills"); }}
                  >
                    {tech}
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
