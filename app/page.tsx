'use client'

import Link from 'next/link'
import Footer from '../components/Footer'
import Nav from '../components/Nav'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/Reveal'
import { getProjectData, projects, type ProjectData } from '../data/projects'
import { useLocale } from '../lib/i18n'

const CORE_STACK = ['Java 21', 'Spring Boot', 'TypeScript', 'Next.js', 'PostgreSQL', 'Docker']

const FEATURED_SLUGS = ['freightflow', 'jersey-control', 'racquet-arena']

const featured = FEATURED_SLUGS.map((slug) => getProjectData(slug)).filter(
  (p): p is ProjectData => Boolean(p),
)

const WHATSAPP_URL =
  'https://wa.me/5513988026188?text=Ol%C3%A1%2C+Kau%C3%AA%21+Quero+saber+mais+sobre+seus+produtos.'

export default function Home() {
  const { t, locale } = useLocale()
  const cvFile = locale === 'pt' ? 'CV-Kaue-Lima-PT.pdf' : 'CV-Kaue-Lima-EN.pdf'

  const stats = [
    { value: '15+', label: t('hero.stat_years') },
    { value: String(projects.length), label: t('hero.stat_projects') },
    { value: 'UTC−3', label: t('hero.stat_remote') },
  ]

  const timeline = [
    {
      when: t('background.logistics_when'),
      title: t('background.logistics_title'),
      desc: t('background.logistics_desc'),
    },
    {
      when: t('background.degree_when'),
      title: t('background.degree_title'),
      desc: t('background.degree_desc'),
    },
    {
      when: t('background.now_when'),
      title: t('background.now_title'),
      desc: t('background.now_desc'),
    },
  ]

  return (
    <div className="page-shell">
      <Nav />

      <main>
        {/* ── HERO ── */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-greeting">{t('hero.greeting')}</p>

              <h1 className="hero-title">
                {t('hero.title_line1')}
                <br />
                <span className="hero-title-accent">{t('hero.title_line2')}.</span>
              </h1>

              <p className="hero-body">{t('hero.subtitle')}</p>

              <div className="hero-actions">
                <Link href="/work" className="btn btn-accent">
                  {t('hero.cta_work')} →
                </Link>
                <a href={`/CV/${cvFile}`} download={cvFile} className="btn btn-ghost">
                  ↓ {t('hero.cta_cv')}
                </a>
              </div>

              <dl className="hero-stats">
                {stats.map((stat) => (
                  <div key={stat.label} className="hero-stat">
                    <dt>{stat.value}</dt>
                    <dd>{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="hero-image-wrap">
              <div className="hero-image-shape">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/screenshots/kaue-proff.png" alt="Kauê Lima" />
              </div>
            </div>
          </div>
        </section>

        {/* ── CORE STACK ── */}
        <div className="container">
          <div className="stack-strip">
            <span className="stack-strip-label">Core stack</span>
            {CORE_STACK.map((tech) => (
              <span key={tech} className="stack-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* ── FEATURED WORK ── */}
        <section className="section">
          <div className="container">
            <Reveal>
              <div className="home-section-head">
                <div>
                  <p className="section-eyebrow">{t('featured.eyebrow')}</p>
                  <h2 className="home-section-title">{t('featured.title')}</h2>
                  <p className="home-section-sub">{t('featured.subtitle')}</p>
                </div>
                <Link href="/work" className="btn btn-ghost">
                  {t('featured.all')} ({projects.length}) →
                </Link>
              </div>
            </Reveal>

            <div className="featured-grid">
              {featured.map((project, i) => (
                <Reveal key={project.slug} delay={i * 0.08}>
                  <ProjectCard
                    slug={project.slug}
                    title={project.title}
                    description={project.tagline}
                    type={project.type}
                    stack={project.stack.flatMap((g) => g.items).slice(0, 4)}
                    url={project.liveUrl}
                    status={project.status}
                    screenshotSrc={project.screenshots[0]}
                    ctaLabel={t('featured.view')}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── BACKGROUND ── */}
        <section className="section section-bordered">
          <div className="container">
            <Reveal>
              <p className="section-eyebrow">{t('background.eyebrow')}</p>
              <h2 className="home-section-title">{t('background.title')}</h2>
            </Reveal>

            <ol className="timeline">
              {timeline.map((item, i) => (
                <li key={item.title}>
                  <Reveal delay={i * 0.08} className="timeline-item">
                    <span className="timeline-when">{item.when}</span>
                    <h3 className="timeline-title">{item.title}</h3>
                    <p className="timeline-desc">{item.desc}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── TWO PATHS ── */}
        <section className="section section-bordered">
          <div className="container">
            <div className="split-grid">
              <Reveal className="panel panel-accent">
                <div className="panel-eyebrow panel-eyebrow-accent">
                  {t('paths.recruiters_eyebrow')}
                </div>
                <h2 className="panel-title">{t('paths.recruiters_title')}</h2>
                <p className="panel-desc">{t('paths.recruiters_desc')}</p>
                <div className="panel-actions">
                  <Link href="/work" className="btn btn-accent">
                    {t('paths.recruiters_cta')}
                  </Link>
                  <a
                    href="https://github.com/kauessz"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href="https://www.linkedin.com/in/kaue-lima01"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </Reveal>

              <Reveal className="panel" delay={0.08}>
                <div className="panel-eyebrow">{t('paths.clients_eyebrow')}</div>
                <h2 className="panel-title">{t('paths.clients_title')}</h2>
                <p className="panel-desc">{t('paths.clients_desc')}</p>
                <div className="chip-list" style={{ marginBottom: '1.5rem' }}>
                  {['Jersey Control', 'Racquet Arena', 'EnglishAI', 'PulsOps'].map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="panel-actions">
                  <Link href="/products" className="btn btn-ghost">
                    {t('paths.clients_cta')}
                  </Link>
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn btn-wha">
                    WhatsApp
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
