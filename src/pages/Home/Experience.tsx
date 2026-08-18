/**
 * @fileoverview Experience & Projects section — 4 featured production engineering and project cards.
 * The graduation-project card is driven by public/update-project.json (bilingual source of truth),
 * falling back to translated content while the file loads.
 */

import { useSite } from "../../context/SiteContext";
import { useJson } from "../../hooks/useJson";
import ExpandableImage from "../../components/ExpandableImage";

/** Bilingual shape of public/update-project.json. */
interface GradProject {
  title: string;
  type: string;
  description: string;
  technologies: string[];
}

/** Shape of the two-language wrapper object. */
interface GradProjectFile {
  arabic: GradProject;
  english: GradProject;
}

/** Fallback shown while the JSON loads — the previous "Client's Requests Dashboard" card. */
const FALLBACK_TECH = ["Next.js", "NestJS", "PostgreSQL", "TypeScript", "Docker"];

/**
 * Experience component.
 */
export default function Experience() {
  const { t, lang } = useSite();
  const { data } = useJson<GradProjectFile>("/update-project.json");

  const grad = data ? data[lang === "ar" ? "arabic" : "english"] : null;
  const gradTitle = grad?.title ?? t("exp4_org");
  const gradType = grad?.type ?? t("exp_role_dash");
  const gradDescription = grad?.description ?? t("exp4_d");
  const gradTechnologies = grad?.technologies ?? FALLBACK_TECH;

  return (
    <section className="section has-aura fade" data-od-id="experience" id="experience">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{t("exp_eyebrow")}</p>
          <h2 className="h2">{t("exp_h2")}</h2>
          <p className="lead">{t("exp_lead")}</p>
        </div>
        <div className="exp-rows">
          {/* XTIP */}
          <article
            className="exp-card card hoverable reveal"
            data-od-id="exp-card-xtip"
          >
            <div className="exp-media">
              <span className="exp-mono">XTIP</span>
              <span className="pill exp-tag">{t("exp_role_xtip")}</span>
            </div>
            <div className="exp-body">
              <div className="exp-head">
                <span className="org">XTIP</span>
                <span className="role">{t("exp_role_xtip2")}</span>
              </div>
              <p className="exp-date num">Mar 2026 — May 2026</p>
              <p className="exp-dek">{t("exp1_d")}</p>
              <div className="exp-tags">
                <span className="tag">Node.js</span>
                <span className="tag">NestJS</span>
                <span className="tag">PostgreSQL</span>
                <span className="tag">Redis</span>
                <span className="tag">BullMQ</span>
                <span className="tag">RabbitMQ</span>
                <span className="tag">Docker</span>
              </div>
            </div>
          </article>

          {/* Freelance */}
          <article
            className="exp-card card hoverable reveal project-card"
            data-od-id="exp-card-freelance"
          >
            <div className="exp-media">
              <ExpandableImage
                src="/Refrence-project.webp"
                alt={t("exp2_org")}
                imgClassName="image-reveal"
                loading="lazy"
                decoding="async"
              />
              <span className="pill exp-tag">{t("exp_role_freelance")}</span>
            </div>
            <div className="exp-body">
              <div className="exp-head">
                <span className="org">{t("exp2_org")}</span>
                <span className="role">{t("exp_role_freelance2")}</span>
              </div>
              <p className="exp-date num">Oct 2023 — Present</p>
              <p className="exp-dek">{t("exp2_d")}</p>
              <div className="exp-tags">
                <span className="tag">Next.js</span>
                <span className="tag">NestJS</span>
                <span className="tag">Express</span>
                <span className="tag">MongoDB</span>
                <span className="tag">REST</span>
              </div>
            </div>
          </article>

          {/* 3Pearl */}
          <article
            className="exp-card card hoverable reveal"
            data-od-id="exp-card-3pearl"
          >
            <div className="exp-media">
              <span className="exp-mono">3P</span>
              <span className="pill exp-tag">{t("exp_role_3pearl")}</span>
            </div>
            <div className="exp-body">
              <div className="exp-head">
                <span className="org">3Pearl</span>
                <span className="role">{t("exp_role_3pearl2")}</span>
              </div>
              <p className="exp-date num">Sep 2025 — Jan 2026</p>
              <p className="exp-dek">{t("exp3_d")}</p>
              <div className="exp-tags">
                <span className="tag">Next.js</span>
                <span className="tag">React</span>
                <span className="tag">Tailwind</span>
                <span className="tag">CI/CD</span>
                <span className="tag">SEO</span>
              </div>
            </div>
          </article>

          {/* Graduation project (from public/update-project.json) */}
          <article
            className="exp-card card hoverable reveal project-card"
            data-od-id="exp-card-graduation"
          >
            <div className="exp-media">
              <ExpandableImage
                src="/Grade-project.png"
                alt={gradTitle}
                imgClassName="image-reveal"
                loading="lazy"
                decoding="async"
              />
              <span className="pill exp-tag">{gradType}</span>
            </div>
            <div className="exp-body">
              <div className="exp-head">
                <span className="org">{gradTitle}</span>
              </div>
              <p className="exp-dek">{gradDescription}</p>
              <div className="exp-tags">
                {gradTechnologies.map((tech) => (
                  <span className="tag" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
