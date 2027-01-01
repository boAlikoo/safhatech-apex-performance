import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Clock3, Instagram, MapPin, Phone } from 'lucide-react';
import SiteHeader from './components/SiteHeader.jsx';
import TrainingSchedule, { Status } from './components/TrainingSchedule.jsx';
import InquiryDialog from './components/InquiryDialog.jsx';
import ProjectDialog from './components/ProjectDialog.jsx';
import ServiceShowcase from './components/ServiceShowcase.jsx';
import Photo from './components/Photo.jsx';
import { gym } from './config/gym.js';
import { facilities } from './data/facilities.js';
import { schedule } from './data/schedule.js';
import { offers } from './data/offers.js';
import { gallery } from './data/gallery.js';
import { approach } from './data/approach.js';
import { highlights } from './data/highlights.js';
import { getGymStatus, weeklyHours } from './utils/openingHours.js';
import { getActiveOffers } from './utils/offers.js';
import { getInquiry, getWhatsAppUrl } from './utils/whatsapp.js';
import { filterProjects, getProjectInquiry, projectMeta, projectTypes, typeLabel } from './utils/projects.js';
import { LANGUAGES, fill, localeFor, pick } from './utils/i18n.js';
import en from './locales/en.json';
import ar from './locales/ar.json';

// The visitor's language is remembered in this browser, like the other Safhatech products.
const storageKey = 'safhatech:' + gym.id + ':preferences';
const englishTitle = typeof document === 'undefined' ? '' : document.title;

function initialLanguage() {
  const fallback = LANGUAGES.includes(gym.languages?.default) ? gym.languages.default : 'en';
  if (gym.languages?.switcher === false) return fallback;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))?.lang;
    return LANGUAGES.includes(saved) ? saved : fallback;
  } catch {
    return fallback;
  }
}

// Arabic currency formats put "US$" after the number, and right-to-left text then
// reorders it into "$US 45". Arabic pages use the familiar "$45" form instead,
// wrapped in a left-to-right isolate (U+2066 … U+2069) so it always reads correctly.
function money(value, currency = 'USD', locale = 'en-US') {
  const arabic = locale.startsWith('ar');
  const text = new Intl.NumberFormat(arabic ? 'en-US' : locale, {
    style: 'currency', currency, maximumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);
  return arabic ? '\u2066' + text + '\u2069' : text;
}

const pad = (number) => String(number).padStart(2, '0');

// Offers are off for APEX but kept so the master's offers data still renders if enabled.
function OfferCard({ offer, onClaim, lang, locale, t }) {
  const title = pick(offer.title, lang);
  const label = pick(offer.label, lang);
  return (
    <article className="offer-card">
      <div className="offer-content">
        {(label || offer.discountPercent != null) && (
          <p className="eyebrow">{label || fill(t.percentOff, { n: offer.discountPercent })}</p>
        )}
        <h3>{title}</h3>
        <p>{pick(offer.description, lang)}</p>
        {(offer.price != null || offer.originalPrice != null) && (
          <div className="offer-price">
            {offer.originalPrice != null && (offer.price == null
              ? <strong>{money(offer.originalPrice, offer.currency, locale)}</strong>
              : <del>{money(offer.originalPrice, offer.currency, locale)}</del>)}
            {offer.price != null && <strong>{money(offer.price, offer.currency, locale)}</strong>}
          </div>
        )}
        <button type="button" className="button button-red" onClick={() => onClaim(offer)}
          aria-label={fill(t.askOfferLabel, { title })}>{t.askOffer} <ArrowUpRight className="flip-rtl" size={15} aria-hidden="true" /></button>
      </div>
      <div className="offer-photo"><Photo image={offer} lang={lang} /></div>
    </article>
  );
}

function SectionLabel({ number, children }) {
  return <p className="section-label"><span>{pad(number)}</span>{children}</p>;
}

// Fades sections in once as they scroll into view. Skipped when motion is reduced.
function useReveal(refreshKey) {
  useEffect(() => {
    const items = [...document.querySelectorAll('.reveal')];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [refreshKey]);
}

export default function App() {
  const [now, setNow] = useState(() => new Date());
  const [inquiry, setInquiry] = useState(null);
  const [projectType, setProjectType] = useState('');
  const [openProject, setOpenProject] = useState(null);
  const [lang, setLang] = useState(initialLanguage);
  const t = lang === 'ar' ? ar : en;
  const locale = localeFor(lang);
  const text = (value) => pick(value, lang);

  // Page language, reading direction and title follow the chosen language.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = lang === 'en' ? englishTitle : pick(gym.name, lang) + ' | ' + pick(gym.location, lang);
    try {
      localStorage.setItem(storageKey, JSON.stringify({ lang }));
    } catch {
      // Storage can be unavailable (private browsing); the language still works for this visit.
    }
  }, [lang]);
  const switchLanguage = gym.languages?.switcher === false ? null : () => setLang(lang === 'ar' ? 'en' : 'ar');

  const heroJoin = useRef(null);
  const [showMobileJoin, setShowMobileJoin] = useState(false);
  useReveal(lang);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || !heroJoin.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowMobileJoin(!entry.isIntersecting);
    });
    observer.observe(heroJoin.current);
    return () => observer.disconnect();
  }, []);

  // Refresh the clock each second so the open/closed status stays current.
  useEffect(() => {
    let timer;
    function tick() {
      const current = new Date();
      setNow(current);
      timer = window.setTimeout(tick, 1000 - current.getMilliseconds());
    }
    tick();
    return () => window.clearTimeout(timer);
  }, []);

  const status = getGymStatus(schedule, gym.timezone, now);
  const activeOffers = gym.sections.offers ? getActiveOffers(offers, gym.timezone, now) : [];
  const showServices = gym.sections.facilities && facilities.length > 0;
  const showProjects = gym.sections.gallery && gallery.length > 0;
  const showApproach = gym.sections.approach !== false && approach?.steps?.length > 0;
  const showHighlights = gym.sections.highlights !== false && highlights?.items?.length > 0;
  const types = projectTypes(gallery);
  const visibleProjects = filterProjects(gallery, projectType);

  const links = [
    { id: 'about', label: t.about, visible: true },
    { id: 'services', label: text(gym.sectionTitles?.facilities) || t.services, visible: showServices },
    { id: 'builds', label: t.builds, visible: showProjects },
    { id: 'process', label: t.process, visible: showApproach },
    { id: 'schedule', label: t.schedule, visible: gym.sections.schedule },
    { id: 'offers', label: t.offers, visible: activeOffers.length > 0 },
    { id: 'contact', label: t.contact, visible: true },
  ].filter(({ visible }) => visible);

  // Live businesses open WhatsApp directly; demos (and missing numbers) show a copyable preview.
  function showInquiry(draft, title) {
    if (draft.url) {
      window.open(draft.url, '_blank', 'noopener,noreferrer');
      return;
    }
    setInquiry({ ...draft, title });
  }

  const book = () => showInquiry(getInquiry(gym, null, lang), t.book);
  const claimOffer = (offer) => showInquiry(getInquiry(gym, offer, lang, t.offerPrefix), text(offer.title));
  function askAboutProject(project) {
    setOpenProject(null);
    const words = { lang, reference: t.projectReference, closing: t.projectClosing };
    showInquiry(getProjectInquiry(gym, project, words), fill(t.buildLike, { title: text(project.title) }));
  }

  const whatsappUrl = getWhatsAppUrl(gym);
  const contacts = [
    { id: 'whatsapp', label: t.whatsapp, url: whatsappUrl },
    { id: 'phone', label: fill(t.call, { phone: gym.contacts.phone }), url: gym.contacts.phone && 'tel:' + gym.contacts.phone, icon: Phone },
    { id: 'instagram', label: t.instagram, url: gym.contacts.instagram, icon: Instagram },
  ].filter(({ url }) => url);
  const sloganLines = text(gym.slogan).split('\n');
  const name = text(gym.name);
  let sectionNumber = 0;

  return (
    <>
      <a className="skip-link" href="#main">{t.skip}</a>
      <SiteHeader {...{ gym, links, lang, t }} onJoin={book} onSwitchLanguage={switchLanguage} />
      <main id="main">
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero-media"><Photo image={gym.hero} lang={lang} eager /></div>
          <div className="shell hero-inner">
            <p className="hero-eyebrow">{fill(t.eyebrow, { location: text(gym.location) })}</p>
            <h1 id="hero-title">
              {sloganLines.map((line, index) => (
                <span key={lang + index} className="hero-line" style={{ '--line': index }}>{line}</span>
              ))}
            </h1>
            <p className="hero-description">{text(gym.description)}</p>
            <div className="hero-actions">
              <button ref={heroJoin} type="button" className="button button-red" onClick={book}>{t.book} <ArrowRight className="flip-rtl" size={16} aria-hidden="true" /></button>
              {showProjects && <a className="button button-ghost" href="#builds">{t.exploreBuilds}</a>}
            </div>
          </div>
          <div className="hero-bar">
            <div className="shell hero-bar-inner">
              <Status {...{ status, t, locale }} />
              {showServices && (
                <ul className="hero-services" aria-label={t.servicesLabel}>
                  {facilities.map((service, index) => (
                    <li key={service.id}><a href="#services"><span>{pad(index + 1)}</span>{text(service.title)}</a></li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        <section id="about" className="section about" aria-labelledby="about-title">
          <div className="shell about-grid reveal">
            <div>
              <SectionLabel number={++sectionNumber}>{fill(t.aboutLabel, { name })}</SectionLabel>
              <h2 id="about-title">{t.aboutTitleStart} <em>{t.aboutTitleEm}</em> {t.aboutTitleEnd}</h2>
            </div>
            <p className="about-statement">{text(gym.introduction)}</p>
          </div>
          {showServices && (
            <div className="ticker" aria-hidden="true">
              <div className="ticker-track">
                {[0, 1].map((copy) => (
                  <span key={copy}>{facilities.map((service) => <span key={service.id}>{text(service.title)}<i /></span>)}</span>
                ))}
              </div>
            </div>
          )}
        </section>

        {showServices && (
          <section id="services" className="section services" aria-labelledby="services-title">
            <div className="shell">
              <div className="section-head reveal">
                <SectionLabel number={++sectionNumber}>{t.whatWeDo}</SectionLabel>
                <h2 id="services-title">{text(gym.sectionTitles?.facilities) || t.servicesTitle}</h2>
              </div>
              <div className="reveal"><ServiceShowcase services={facilities} lang={lang} /></div>
            </div>
          </section>
        )}

        {showProjects && (
          <section id="builds" className="section builds" aria-labelledby="builds-title">
            <div className="shell">
              <div className="section-head builds-head reveal">
                <div>
                  <SectionLabel number={++sectionNumber}>{t.portfolio}</SectionLabel>
                  <h2 id="builds-title">{text(gym.sectionTitles?.gallery) || t.buildsTitle}</h2>
                </div>
                {types.length > 1 && (
                  <div className="project-filter" role="group" aria-label={t.filterBuilds}>
                    {['', ...types].map((type) => (
                      <button key={type || 'all'} type="button" aria-pressed={projectType === type} onClick={() => setProjectType(type)}>
                        {type ? typeLabel(gallery, type, lang) : t.all}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <ul className="build-grid">
                {visibleProjects.map((project, index) => (
                  <li key={project.id} className={'build build-' + (index % 6)}>
                    <button type="button" className="build-button" aria-haspopup="dialog" onClick={() => setOpenProject(index)}>
                      <span className="build-photo"><Photo image={project} lang={lang} /></span>
                      {project.title && (
                        <span className="build-caption">
                          <span className="build-meta">{projectMeta(project, lang)}</span>
                          <span className="build-title">{text(project.title)}</span>
                          <span className="build-more">{t.viewBuild} <ArrowUpRight className="flip-rtl" size={14} aria-hidden="true" /></span>
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
              <p className="sr-only" aria-live="polite">{fill(t.buildsShown, { n: visibleProjects.length })}</p>
            </div>
          </section>
        )}

        {showApproach && (
          <section id="process" className="section process" aria-labelledby="process-title">
            <div className="shell process-grid">
              <div className="process-copy reveal">
                <SectionLabel number={++sectionNumber}>{text(approach.title)}</SectionLabel>
                <h2 id="process-title">{text(approach.statement)}</h2>
              </div>
              {approach.file && <div className="process-photo reveal"><Photo image={approach} lang={lang} /></div>}
              <ol className="process-steps reveal">
                {approach.steps.map((step, index) => (
                  <li key={step.id}>
                    <span className="process-number" aria-hidden="true">{pad(index + 1)}</span>
                    <h3>{text(step.title)}</h3>
                    <p>{text(step.description)}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {showHighlights && (
          <section id="why" className="section why" aria-labelledby="why-title">
            {highlights.file && <div className="why-media"><Photo image={highlights} lang={lang} /></div>}
            <div className="shell why-inner">
              <div className="reveal">
                <SectionLabel number={++sectionNumber}>{t.difference}</SectionLabel>
                <h2 id="why-title">{text(highlights.title)}</h2>
              </div>
              <ol className="why-list reveal">
                {highlights.items.map((item, index) => (
                  <li key={item.id}>
                    <span className="why-number" aria-hidden="true">{pad(index + 1)}</span>
                    <div><h3>{text(item.title)}</h3><p>{text(item.description)}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {gym.sections.schedule && <TrainingSchedule {...{ schedule, status, lang, locale, t }} timezone={gym.timezone} />}

        {activeOffers.length > 0 && (
          <section id="offers" className="section offers-section" aria-labelledby="offers-title">
            <div className="shell">
              <h2 id="offers-title">{t.offersTitle}</h2>
              <div className="offers-grid">
                {activeOffers.map((offer) => <OfferCard key={offer.id} {...{ offer, lang, locale, t }} onClaim={claimOffer} />)}
              </div>
            </div>
          </section>
        )}

        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <div className="shell contact-grid">
            <div className="contact-cta reveal">
              <SectionLabel number={++sectionNumber}>{t.contact}</SectionLabel>
              <h2 id="contact-title">{t.contactTitle} <span>{t.contactTitleSpan}</span></h2>
              <p>{t.contactText}</p>
              <button className="button button-red" type="button" onClick={book}>{t.book} <ArrowRight className="flip-rtl" size={16} aria-hidden="true" /></button>
            </div>
            <div className="contact-visit reveal">
              <h3>{t.visitTitle}</h3>
              <p className="contact-line"><MapPin size={16} aria-hidden="true" /> {text(gym.address)}</p>
              <p className="contact-note">{t.contactNote}</p>
              <dl className="contact-hours" aria-label={t.openingHours}>
                {weeklyHours(schedule, locale, { closed: t.closed, range: t.dayRange }).map((group, index) => (
                  <div key={group.id}>
                    <dt>{index === 0 && <Clock3 size={15} aria-hidden="true" />}{group.label}</dt><dd>{group.text}</dd>
                  </div>
                ))}
              </dl>
              {contacts.length > 0 && <div className="contact-links">{contacts.map(({ id, label, url, icon: Icon }) => (
                <a key={id} href={url}>{Icon && <Icon size={16} aria-hidden="true" />}{label}</a>
              ))}</div>}
              {gym.contacts.directions && (
                <a className="text-link" href={gym.contacts.directions} target="_blank" rel="noopener noreferrer">
                  {t.directions} <ArrowUpRight className="flip-rtl" size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell">
          <p className="footer-brand" aria-hidden="true">{name}</p>
          <div className="footer-top">
            <a className="wordmark" href="#home" aria-label={fill(t.homeLabel, { name })}>{gym.logo ? <img src={gym.logo} alt={name} /> : <>{name}<span className="wordmark-mark" aria-hidden="true" /></>}</a>
            <nav aria-label={t.footerNav}>{links.map(({ id, label }) => <a key={id} href={'#' + id}>{label}</a>)}</nav>
          </div>
          {contacts.length > 0 && <div className="contact-links footer-contacts">{contacts.map(({ id, label, url }) => <a key={id} href={url}>{label}</a>)}</div>}
          <div className="footer-bottom">
            <span>© {now.getFullYear()} {name} · {text(gym.address)}</span>
            <span>{gym.demo && fill(t.fictional, { name }) + ' '}{t.concept}</span>
          </div>
        </div>
      </footer>

      {showMobileJoin && (
        <div className="mobile-action">
          <button className="button button-red" type="button" onClick={book}>{t.book} <ArrowRight className="flip-rtl" size={16} aria-hidden="true" /></button>
        </div>
      )}

      {openProject !== null && (
        <ProjectDialog projects={visibleProjects} index={openProject} lang={lang} t={t} onNavigate={setOpenProject}
          onClose={() => setOpenProject(null)} onInquire={askAboutProject} />
      )}
      {inquiry && <InquiryDialog name={name} demo={gym.demo} inquiry={inquiry} t={t} onClose={() => setInquiry(null)} />}
    </>
  );
}
