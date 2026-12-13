import { useTranslation } from "@/lib/i18n";
import { useRouter } from "@/lib/router";
import creditAgricoleLogo from "../assets/logos/credit-agricole.png";
import cpamLogo from "../assets/logos/cpam-icon.png";
import societeGeneraleLogo from "../assets/logos/societe-generale-icon.png";
import aphpLogo from "../assets/logos/aphp.jpg";

const logos = [creditAgricoleLogo, cpamLogo, societeGeneraleLogo, aphpLogo];

const techStacks = [
  ["Java", "Spring Boot", "Kafka", "Spark", "Docker", "Kubernetes", "ArgoCD", "Jenkins"],
  ["PHP", "Symfony", "PostgreSQL", "Docker", "Git"],
  ["Python", "AWS", "DevOps"],
  ["Emergencies", "Patience", "Communication"],
];

export function Experience() {
  const { t } = useTranslation();
  const { navigate } = useRouter();

  return (
    <div className="min-h-full max-w-3xl mx-auto px-6 py-16">
      <SectionTitle title={t.experience.title} subtitle={t.experience.subtitle} />

      <div className="space-y-0">
        {t.experience.items.map((exp, i) => (
          <div key={i} className={`py-8 ${i > 0 ? "border-t border-border" : ""}`}>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
              <div className="flex items-center gap-3">
                <img
                  src={logos[i]}
                  alt={exp.company ?? ""}
                  className="h-7 w-7 object-contain shrink-0"
                />
                <h3 className="font-semibold text-sm">{exp.company}</h3>
              </div>
              <span className="text-xs text-muted-foreground font-mono shrink-0">{exp.period}</span>
            </div>

            <p className="text-xs text-muted-foreground mb-4 ml-10">
              {exp.role} · {exp.location}
            </p>

            <ul className="space-y-2 ml-10">
              {exp.bullets.map((bullet, j) => (
                <li key={j} className="flex gap-3 text-sm leading-relaxed">
                  <span className="text-muted-foreground mt-2 shrink-0 w-1 h-1 rounded-full bg-foreground/30" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 mt-4 ml-10">
              {(techStacks[i] ?? []).map((tech) => (
                <a
                  href="/skills"
                  key={tech}
                  className="text-[10px] font-mono border border-border px-2 py-0.5 rounded-full hover:bg-foreground hover:text-background transition-colors"
                  onClick={(e) => { e.preventDefault(); navigate("/skills"); }}
                >
                  {tech}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-10">
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em]">{title}</h2>
      <div className="w-full h-px bg-foreground/15 mt-3 mb-2" />
      <p className="text-xs text-muted-foreground">{subtitle}</p>
    </div>
  );
}
