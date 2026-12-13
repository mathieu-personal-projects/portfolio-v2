import { useTranslation } from "@/lib/i18n";

type SkillWithLevel = { name: string; level: number };
type SkillItem = string | SkillWithLevel;

const skillItems: SkillItem[][] = [
  [
    { name: "Java", level: 5 },
    { name: "Python", level: 5 },
    { name: "SQL", level: 5 },
    { name: "Bash", level: 5 },
    { name: "PHP", level: 4 },
    { name: "Kotlin", level: 3 },
    { name: "Rust", level: 2 },
  ],
  [
    { name: "PostgreSQL", level: 5 },
    { name: "Docker", level: 5 },
    { name: "Git", level: 5 },
    { name: "GitHub CI", level: 5 },
    { name: "GitLab CI", level: 5 },
    { name: "Kafka", level: 4 },
    { name: "Conduktor", level: 4 },
    { name: "AWS", level: 3 },
    { name: "GCP", level: 3 },
    { name: "MongoDB", level: 3 },
    { name: "Kubernetes", level: 2 },
    { name: "ArgoCD", level: 2 },
    { name: "RabbitMQ", level: 2 },
    { name: "Oracle", level: 1 },
    { name: "GraphQL", level: 1 },
    { name: "Artifactory", level: 1 },
  ],
  [
    { name: "Spring Boot", level: 5 },
    { name: "FastAPI", level: 5 },
    { name: "Symfony", level: 4 },
    { name: "Spark", level: 3 },
    { name: "Polars", level: 3 },
    { name: "Jupyter", level: 2 },
  ],
  [
    "Linux Kernel", "Cryptography", "AI & Neural Networks", "APIs",
    "DevOps", "Clean Code", "Cloud Computing", "OOP",
  ],
  ["Copilot", "OpenCode", "Amazon Nova", "Kimi K3", "Mistral 7b", "Antigravity"],
  ["French (native)", "English (fluent)", "Spanish (partial)", "Portuguese (notions)"],
  ["Football", "Volleyball", "Motorsports", "Paintings", "Cinema", "Music"],
  ["Information by Informatics", "Medical assistance w/ robotics"],
];

function Dots({ level }: { level: number }) {
  return (
    <span className="inline-flex gap-[3px] ml-1.5">
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={`inline-block w-[5px] h-[5px] rounded-full ${
            i < level ? "bg-foreground" : "bg-foreground/15"
          }`}
        />
      ))}
    </span>
  );
}

export function Skills() {
  const { t } = useTranslation();

  return (
    <div className="min-h-full max-w-3xl mx-auto px-6 py-16">
      <div className="mb-10">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em]">{t.skills.title}</h2>
        <div className="w-full h-px bg-foreground/15 mt-3 mb-2" />
        <p className="text-xs text-muted-foreground">{t.skills.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {t.skills.categories.map((category, i) => (
          <div key={category.label}>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3">
              {category.label}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(skillItems[i] ?? []).map((item) => {
                const hasLevel = typeof item === "object";
                const name = hasLevel ? item.name : item;
                return (
                  <span
                    key={name}
                    className="text-[10px] font-mono border border-border px-2 py-0.5 rounded-full inline-flex items-center"
                  >
                    {name}
                    {hasLevel && <Dots level={item.level} />}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
