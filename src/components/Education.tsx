import { useTranslation } from "@/lib/i18n";
import esilvLogo from "../assets/logos/esilv-favicon.png";
import efreiLogo from "../assets/logos/assas-favicon.png";
import lyceeLogo from "../assets/logos/lycee-alexandre-dumas.png";
import { FaAws } from "react-icons/fa";
import franceTravailLogo from "../assets/logos/mariane.png";

const logos = [esilvLogo, efreiLogo, lyceeLogo];

const certifications = [
  {
    name: "AWS Cloud Quest Practitioner",
    proof: "ID: 6584e3b1-db1e-49a4-adfe-4e0b82eaf6fd",
    logo: FaAws,
    date: "Nov 2025",
  },
  {
    name: "Concepteur Développeur d'Applications",
    proof: "ID: 988224272263",
    logo: franceTravailLogo,
    date: "Apr 2025",
  },
];

export function Education() {
  const { t } = useTranslation();

  return (
    <div className="min-h-full max-w-3xl mx-auto px-6 py-16">
      <div className="mb-10">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em]">{t.education.title}</h2>
        <div className="w-full h-px bg-foreground/15 mt-3 mb-2" />
        <p className="text-xs text-muted-foreground">{t.education.subtitle}</p>
      </div>

      <div className="space-y-0">
        {t.education.items.map((edu, i) => (
          <div key={edu.school} className={`py-7 ${i > 0 ? "border-t border-border" : ""}`}>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
              <div className="flex items-center gap-3">
                <img
                  src={logos[i]}
                  alt={edu.school}
                  className="h-7 w-7 object-cover shrink-0 rounded-lg"
                />
                <div>
                  <h3 className="font-semibold text-sm">{edu.school}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {edu.degree} · {edu.location}
                  </p>
                </div>
              </div>
              <span className="text-xs text-muted-foreground font-mono shrink-0">{edu.period}</span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed ml-10 mt-3">
              {edu.coursework}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-14 pt-8 border-t border-border">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] mb-6">
          {t.education.certifications}
        </h3>

        <div className="space-y-4">
          {certifications.map((cert) => {
            const isReactIcon = typeof cert.logo === "function" || (cert.logo as any).$$typeof;

            return (
              <div key={cert.name} className="flex items-start gap-4">
                <div className="w-8 h-8 flex items-center justify-center shrink-0 border border-border overflow-hidden">
                  {isReactIcon ? (
                    <cert.logo className="w-5 h-5 text-foreground" />
                  ) : (
                    <img src={cert.logo as string} alt={cert.name} className="w-full h-full object-cover" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-sm">{cert.name}</h4>
                    <span className="text-xs text-muted-foreground font-mono shrink-0">{cert.date}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground font-mono mt-0.5">{cert.proof}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
