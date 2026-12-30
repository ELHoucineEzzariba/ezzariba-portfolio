"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { projects, featuredProjects, type Project } from "@/data/projects";
import { SITE, translations, type Language } from "@/data/site";
import s from "./editorial.module.css";

type Filter = "all" | "live" | "code";
const nav = [
  ["work", "featured"], ["about", "about"], ["skills", "skills"],
  ["resume", "resume"], ["contact", "contact"],
] as const;

function ProjectLinks({ project, lang }: { project: Project; lang: Language }) {
  const t = translations[lang];
  return <div className={s.links}>
    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">{t.liveDemo} ↗</a>}
    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">{t.sourceCode} ↗</a>
  </div>;
}

function Tags({ items }: { items: readonly string[] }) {
  return <div className={s.tags}>{items.map(item => <span key={item}>{item}</span>)}</div>;
}

export default function Home() {
  const [lang, setLang] = useState<Language>("de");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const t = translations[lang];
  const de = lang === "de";
  useEffect(() => {
    document.documentElement.lang = lang;
    return () => { document.documentElement.lang = "de"; };
  }, [lang]);
  const archive = projects.filter(p => !p.featured && (filter === "all" || (filter === "live" ? !!p.liveUrl : !p.liveUrl)));
  const liveCount = projects.filter(p => p.liveUrl).length;
  return <div className={s.shell} data-theme={theme}>
    <header className={s.header}>
      <div className={s.wrap}>
        <div className={s.nav}>
          <a href="#top" className={s.brand} aria-label="Ezzariba — Home">EZZARIBA<span>.</span></a>
          <nav id="portfolio-navigation" aria-label={de ? "Hauptnavigation" : "Main navigation"} className={s.navLinks} data-open={menu}>
            {nav.map(([id,key]) => <a key={id} href={"#" + id} onClick={() => setMenu(false)}>{t.nav[key]}</a>)}
          </nav>
          <div className={s.controls}>
            <button type="button" className={s.control} onClick={() => setLang(lang === "de" ? "en" : "de")} aria-label={de ? "Switch to English" : "Auf Deutsch wechseln"}>{de ? "EN" : "DE"}</button>
            <button type="button" className={s.control} onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label={de ? "Farbschema wechseln" : "Change color scheme"} aria-pressed={theme === "dark"}>{theme === "light" ? "☾" : "☀"}</button>
            <button type="button" className={s.control + " " + s.mobileMenu} onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="portfolio-navigation" aria-label={de ? "Menü" : "Menu"}>{menu ? "×" : "☰"}</button>
          </div>
        </div>
      </div>
    </header>
    <main id="main-content">
      <section id="top" className={s.hero}>
        <div className={s.wrap}>
          <div className={s.kicker}><span>Independent portfolio / 2026—27</span><span>{SITE.location}</span></div>
          <h1 className={s.name + " " + s.enter}><span>Elhoucine</span><span>Ezzariba.</span></h1>
          <div className={s.heroGrid}>
            <div className={s.heroCopy + " " + s.enter}>
              <h2>{de ? "Software, AI und die Kunst, daraus Produkte zu machen." : "Software, AI and the art of turning ideas into products."}</h2>
              <p>{t.hero.subtitle}</p>
              <div className={s.actions}>
                <a className={s.primary} href="#work">{t.hero.ctaPrimary} <span aria-hidden="true">↓</span></a>
                <a className={s.secondary} href={SITE.cvUrl} download>{t.hero.ctaSecondary} <span aria-hidden="true">↗</span></a>
              </div>
              <div className={s.status}>{t.hero.badge}</div>
            </div>
            <figure className={s.portrait + " " + s.enter}>
              <div className={s.portraitImage}><Image src="/profile.png" alt={SITE.name} fill priority sizes="(max-width:760px) 90vw, 35vw" /></div>
              <figcaption><span>Software / AI / Product</span><span>TH Köln · DE</span></figcaption>
            </figure>
          </div>
          <div className={s.stats}>
            {[[projects.length,t.hero.stats.projects],[featuredProjects.length,t.hero.stats.featured],[liveCount,t.hero.stats.stack]].map(([n,label]) => <div key={label} className={s.stat}><strong>{String(n).padStart(2,"0")}</strong><span>{label}</span></div>)}
          </div>
        </div>
      </section>
      <section id="work" className={s.section}>
        <div className={s.wrap}>
          <div className={s.sectionHead}><div><div className={s.meta}>01 / Selected work</div><h2>{de ? "Ideen in Aktion." : "Ideas in action."}</h2></div><p className={s.intro}>{t.featured.subtitle}</p></div>
          {featuredProjects.map((p,i) => <article key={p.id} className={s.case}>
            <div className={s.caseVisual}>
              <div className={s.browser}>
                <div className={s.browserBar}><span className={s.dots} aria-hidden="true"><i/><i/><i/></span><span>{p.title} / Preview</span><span aria-hidden="true">↗</span></div>
                <div className={s.shot}><Image src={p.image} alt={p.title + (de ? " – Projektansicht" : " – project preview")} fill sizes="(max-width:760px) 90vw, 55vw" /></div>
              </div>
            </div>
            <div className={s.caseCopy}>
              <div className={s.meta}>0{i+1} / {p.status[lang]}</div>
              <h3>{p.title}</h3>
              <p>{p.description[lang]}</p>
              <Tags items={p.stack}/>
              <ProjectLinks project={p} lang={lang}/>
              <details className={s.details}><summary>{de ? "Fallstudie lesen" : "Read case study"}</summary>
                <dl>
                  {p.role && <div><dt>{t.caseRole}</dt><dd>{p.role[lang]}</dd></div>}
                  {p.challenge && <div><dt>{t.caseChallenge}</dt><dd>{p.challenge[lang]}</dd></div>}
                  {p.solution && <div><dt>{t.caseSolution}</dt><dd>{p.solution[lang]}</dd></div>}
                </dl>
                {p.evidence && <ul className={s.evidence}>{p.evidence.map(e => <li key={e.de}>{e[lang]}</li>)}</ul>}
              </details>
            </div>
          </article>)}
        </div>
      </section>
      <section id="projects" className={s.section}>
        <div className={s.wrap}>
          <div className={s.sectionHead}><div><div className={s.meta}>02 / Project archive</div><h2>{de ? "Das Archiv." : "The archive."}</h2></div><p className={s.intro}>{t.other.subtitle}</p></div>
          <div className={s.filters} aria-label={de ? "Projekte filtern" : "Filter projects"}>
            {([["all",de ? "Alle" : "All"],["live","Live"],["code",de ? "Ohne Live-Demo" : "Source only"]] as const).map(([id,label]) => <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}
          </div>
          <div className={s.archive}>
            {archive.map(p => <article className={s.archiveRow} key={p.id}>
              <span className={s.meta}>{String(projects.indexOf(p)+1).padStart(2,"0")}</span>
              <div className={s.thumb}><Image src={p.image} alt={p.title} fill sizes="180px"/></div>
              <div className={s.archiveText}><h3>{p.title}</h3><p>{p.description[lang]}</p><p>{p.status[lang]}</p></div>
              <div className={s.archiveStack}><Tags items={p.stack}/></div>
              <ProjectLinks project={p} lang={lang}/>
            </article>)}
          </div>
        </div>
      </section>
      <section id="about" className={s.section}>
        <div className={s.wrap}>
          <div className={s.profile}>
            <div><div className={s.meta}>03 / About me</div><h2>{t.about.title}</h2><p>{t.about.text}</p></div>
            <dl className={s.facts}>{t.about.highlights.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
          </div>
        </div>
      </section>
      <section id="skills" className={s.section}>
        <div className={s.wrap}>
          <div className={s.sectionHead}><div><div className={s.meta}>04 / Toolkit</div><h2>{t.skills.title}</h2></div><p className={s.intro}>{t.skills.subtitle}</p></div>
          <div className={s.skills}>{t.skills.categories.map(c => <div key={c.title} className={s.skill}><h3>{c.title}</h3><Tags items={c.items}/></div>)}</div>
        </div>
      </section>
      <section id="process" className={s.section}>
        <div className={s.wrap}>
          <div className={s.sectionHead}><div><div className={s.meta}>05 / Process</div><h2>{t.process.title}</h2></div></div>
          <div className={s.steps}>{t.process.steps.map((p,i) => <article key={p.title} className={s.step}><div className={s.meta}>0{i+1} /</div><h3>{p.title}</h3><p>{p.desc}</p></article>)}</div>
        </div>
      </section>
      <section id="resume" className={s.section}>
        <div className={s.wrap}>
          <div className={s.sectionHead}><div><div className={s.meta}>06 / Curriculum vitae</div><h2>{de ? "Mein Werdegang." : "My background."}</h2></div><p className={s.intro}>{t.resume.subtitle}</p></div>
          <div className={s.cv}>
            <div>
              <dl className={s.facts}>{t.resume.facts.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
              <p className={s.intro}>{t.resume.proof}</p>
              <div className={s.actions}><a className={s.primary} href={SITE.cvUrl} target="_blank" rel="noopener noreferrer">{t.resume.pdf} ↗</a><a className={s.secondary} href={SITE.cvWordUrl} download>{t.resume.word} ↓</a></div>
            </div>
            <a className={s.cvPreview} href={SITE.cvUrl} target="_blank" rel="noopener noreferrer"><Image src="/El_Houcine_Ezzariba_Lebenslauf_Software_AI_preview.png" alt={t.resume.previewAlt} width={1000} height={1414} sizes="(max-width:760px) 90vw, 35vw"/><span>CV / PDF <span>↗</span></span></a>
          </div>
        </div>
      </section>
      <section id="contact" className={s.contact}>
        <div className={s.wrap}>
          <div className={s.meta}>07 / Next chapter</div>
          <h2>{de ? "Lassen Sie uns etwas bewegen." : "Let's build something meaningful."}</h2>
          <p>{t.contact.subtitle}</p>
          <div className={s.actions}><a className={s.primary} href={"mailto:" + SITE.email}>{t.contact.email} ↗</a><a className={s.secondary} href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a className={s.secondary} href={SITE.githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a></div>
        </div>
      </section>
    </main>
    <footer className={s.footer}><div className={s.wrap}><div className={s.footerInner}><span>© {new Date().getFullYear()} {SITE.name} · {t.footer}</span><nav aria-label={de ? "Rechtliches" : "Legal"}><a href="/impressum">{de ? "Impressum" : "Legal notice"}</a><a href="/datenschutz">{de ? "Datenschutz" : "Privacy"}</a><a href="#top">{de ? "Nach oben" : "Back to top"} ↑</a></nav></div></div></footer>
  </div>;
}
