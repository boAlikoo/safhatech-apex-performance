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
import { filterProjects, getProjectInquiry, projectMeta, projectTypes } from './utils/projects.js';

function money(value, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency, maximumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);
}

const pad = (number) => String(number).padStart(2, '0');

// Offers are off for APEX but kept so the master's offers data still renders if enabled.
function OfferCard({ offer, onClaim }) {
  return (
    <article className="offer-card">
      <div className="offer-content">
        {(offer.label || offer.discountPercent != null) && (
          <p className="eyebrow">{offer.label || offer.discountPercent + '% off'}</p>
        )}
        <h3>{offer.title}</h3>
        <p>{offer.description}</p>
        {(offer.price != null || offer.originalPrice != null) && (
          <div className="offer-price">
            {offer.originalPrice != null && (offer.price == null
              ? <strong>{money(offer.originalPrice, offer.currency)}</strong>
              : <del>{money(offer.originalPrice, offer.currency)}</del>)}
            {offer.price != null && <strong>{money(offer.price, offer.currency)}</strong>}
          </div>
        )}
        <button type="button" className="button button-red" onClick={() => onClaim(offer)}
          aria-label={'Ask about offer: ' + offer.title}>Ask about this offer <ArrowUpRight size={15} aria-hidden="true" /></button>
      </div>
      <div className="offer-photo"><Photo image={offer} /></div>
    </article>
  );
}

function SectionLabel({ number, children }) {
  return <p className="section-label"><span>{pad(number)}</span>{children}</p>;
}

// Fades sections in once as they scroll into view. Skipped when motion is reduced.
function useReveal() {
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
  }, []);
}

export default function App() {
  const [now, setNow] = useState(() => new Date());
  const [inquiry, setInquiry] = useState(null);
  const [projectType, setProjectType] = useState('');
  const [openProject, setOpenProject] = useState(null);

  const heroJoin = useRef(null);
  const [showMobileJoin, setShowMobileJoin] = useState(false);
  useReveal();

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
    { id: 'about', label: 'About', visible: true },
    { id: 'services', label: gym.sectionTitles?.facilities ?? 'Services', visible: showServices },
    { id: 'builds', label: 'Builds', visible: showProjects },
    { id: 'process', label: 'Process', visible: showApproach },
    { id: 'schedule', label: 'Hours', visible: gym.sections.schedule },
    { id: 'offers', label: 'Offers', visible: activeOffers.length > 0 },
    { id: 'contact', label: 'Contact', visible: true },
  ].filter(({ visible }) => visible);

  // Live businesses open WhatsApp directly; demos (and missing numbers) show a copyable preview.
  function showInquiry(draft, title) {
    if (draft.url) {
      window.open(draft.url, '_blank', 'noopener,noreferrer');
      return;
    }
    setInquiry({ ...draft, title });
  }

  const book = () => showInquiry(getInquiry(gym), 'Book a consultation');
  const claimOffer = (offer) => showInquiry(getInquiry(gym, offer), offer.title);
  function askAboutProject(project) {
    setOpenProject(null);
    showInquiry(getProjectInquiry(gym, project), 'A build like ' + project.title);
  }

  const whatsappUrl = getWhatsAppUrl(gym);
  const contacts = [
    { label: 'WhatsApp', url: whatsappUrl },
    { label: 'Call ' + gym.contacts.phone, url: gym.contacts.phone && 'tel:' + gym.contacts.phone, icon: Phone },
    { label: 'Instagram', url: gym.contacts.instagram, icon: Instagram },
  ].filter(({ url }) => url);
  const sloganLines = gym.slogan.split('\n');
  let sectionNumber = 0;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader gym={gym} links={links} onJoin={book} />
      <main id="main">
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero-media"><Photo image={gym.hero} eager /></div>
          <div className="shell hero-inner">
            <p className="hero-eyebrow">Performance · Customization · Detailing — {gym.location}</p>
            <h1 id="hero-title">
              {sloganLines.map((line, index) => (
                <span key={line} className="hero-line" style={{ '--line': index }}>{line}</span>
              ))}
            </h1>
            <p className="hero-description">{gym.description}</p>
            <div className="hero-actions">
              <button ref={heroJoin} type="button" className="button button-red" onClick={book}>Book a consultation <ArrowRight size={16} aria-hidden="true" /></button>
              {showProjects && <a className="button button-ghost" href="#builds">Explore builds</a>}
            </div>
          </div>
          <div className="hero-bar">
            <div className="shell hero-bar-inner">
              <Status status={status} />
              {showServices && (
                <ul className="hero-services" aria-label="Services">
                  {facilities.map((service, index) => (
                    <li key={service.id}><a href="#services"><span>{pad(index + 1)}</span>{service.title}</a></li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        <section id="about" className="section about" aria-labelledby="about-title">
          <div className="shell about-grid reveal">
            <div>
              <SectionLabel number={++sectionNumber}>About {gym.name}</SectionLabel>
              <h2 id="about-title">Every car has <em>more</em> to give.</h2>
            </div>
            <p className="about-statement">{gym.introduction}</p>
          </div>
          {showServices && (
            <div className="ticker" aria-hidden="true">
              <div className="ticker-track">
                {[0, 1].map((copy) => (
                  <span key={copy}>{facilities.map((service) => <span key={service.id}>{service.title}<i /></span>)}</span>
                ))}
              </div>
            </div>
          )}
        </section>

        {showServices && (
          <section id="services" className="section services" aria-labelledby="services-title">
            <div className="shell">
              <div className="section-head reveal">
                <SectionLabel number={++sectionNumber}>What we do</SectionLabel>
                <h2 id="services-title">{gym.sectionTitles?.facilities ?? 'Services'}</h2>
              </div>
              <div className="reveal"><ServiceShowcase services={facilities} /></div>
            </div>
          </section>
        )}

        {showProjects && (
          <section id="builds" className="section builds" aria-labelledby="builds-title">
            <div className="shell">
              <div className="section-head builds-head reveal">
                <div>
                  <SectionLabel number={++sectionNumber}>Portfolio</SectionLabel>
                  <h2 id="builds-title">{gym.sectionTitles?.gallery ?? 'Featured builds'}</h2>
                </div>
                {types.length > 1 && (
                  <div className="project-filter" role="group" aria-label="Filter builds by type">
                    {['', ...types].map((type) => (
                      <button key={type || 'all'} type="button" aria-pressed={projectType === type} onClick={() => setProjectType(type)}>
                        {type || 'All builds'}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <ul className="build-grid">
                {visibleProjects.map((project, index) => (
                  <li key={project.id} className={'build build-' + (index % 6)}>
                    <button type="button" className="build-button" aria-haspopup="dialog" onClick={() => setOpenProject(index)}>
                      <span className="build-photo"><Photo image={project} /></span>
                      {project.title && (
                        <span className="build-caption">
                          <span className="build-meta">{projectMeta(project)}</span>
                          <span className="build-title">{project.title}</span>
                          <span className="build-more">View build <ArrowUpRight size={14} aria-hidden="true" /></span>
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
              <p className="sr-only" aria-live="polite">{visibleProjects.length} builds shown</p>
            </div>
          </section>
        )}

        {showApproach && (
          <section id="process" className="section process" aria-labelledby="process-title">
            <div className="shell process-grid">
              <div className="process-copy reveal">
                <SectionLabel number={++sectionNumber}>{approach.title}</SectionLabel>
                <h2 id="process-title">{approach.statement}</h2>
              </div>
              {approach.file && <div className="process-photo reveal"><Photo image={approach} /></div>}
              <ol className="process-steps reveal">
                {approach.steps.map((step, index) => (
                  <li key={step.id}>
                    <span className="process-number" aria-hidden="true">{pad(index + 1)}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {showHighlights && (
          <section id="why" className="section why" aria-labelledby="why-title">
            {highlights.file && <div className="why-media"><Photo image={highlights} /></div>}
            <div className="shell why-inner">
              <div className="reveal">
                <SectionLabel number={++sectionNumber}>The difference</SectionLabel>
                <h2 id="why-title">{highlights.title}</h2>
              </div>
              <ol className="why-list reveal">
                {highlights.items.map((item, index) => (
                  <li key={item.id}>
                    <span className="why-number" aria-hidden="true">{pad(index + 1)}</span>
                    <div><h3>{item.title}</h3><p>{item.description}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {gym.sections.schedule && <TrainingSchedule schedule={schedule} status={status} timezone={gym.timezone} />}

        {activeOffers.length > 0 && (
          <section id="offers" className="section offers-section" aria-labelledby="offers-title">
            <div className="shell">
              <h2 id="offers-title">Offers</h2>
              <div className="offers-grid">
                {activeOffers.map((offer) => <OfferCard key={offer.id} offer={offer} onClaim={claimOffer} />)}
              </div>
            </div>
          </section>
        )}

        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <div className="shell contact-grid">
            <div className="contact-cta reveal">
              <SectionLabel number={++sectionNumber}>Contact</SectionLabel>
              <h2 id="contact-title">Bring us <span>your car.</span></h2>
              <p>Tell us the car, what you want from it and your timing. We will suggest a consultation slot and the right next step.</p>
              <button className="button button-red" type="button" onClick={book}>Book a consultation <ArrowRight size={16} aria-hidden="true" /></button>
            </div>
            <div className="contact-visit reveal">
              <h3>Visit the workshop</h3>
              <p className="contact-line"><MapPin size={16} aria-hidden="true" /> {gym.address}</p>
              <p className="contact-note">Consultations by appointment.</p>
              <dl className="contact-hours" aria-label="Opening hours">
                {weeklyHours(schedule).map((group, index) => (
                  <div key={group.id}>
                    <dt>{index === 0 && <Clock3 size={15} aria-hidden="true" />}{group.label}</dt><dd>{group.text}</dd>
                  </div>
                ))}
              </dl>
              {contacts.length > 0 && <div className="contact-links">{contacts.map(({ label, url, icon: Icon }) => (
                <a key={label} href={url}>{Icon && <Icon size={16} aria-hidden="true" />}{label}</a>
              ))}</div>}
              {gym.contacts.directions && (
                <a className="text-link" href={gym.contacts.directions} target="_blank" rel="noopener noreferrer">
                  Get directions <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell">
          <p className="footer-brand" aria-hidden="true">{gym.name}</p>
          <div className="footer-top">
            <a className="wordmark" href="#home" aria-label={gym.name + ' home'}>{gym.logo ? <img src={gym.logo} alt={gym.name} /> : <>{gym.name}<span className="wordmark-mark" aria-hidden="true" /></>}</a>
            <nav aria-label="Footer navigation">{links.map(({ id, label }) => <a key={id} href={'#' + id}>{label}</a>)}</nav>
          </div>
          {contacts.length > 0 && <div className="contact-links footer-contacts">{contacts.map(({ label, url }) => <a key={label} href={url}>{label}</a>)}</div>}
          <div className="footer-bottom">
            <span>© {now.getFullYear()} {gym.name} · {gym.address}</span>
            <span>{gym.demo && gym.name + ' is a fictional studio. '}Website concept by Safhatech</span>
          </div>
        </div>
      </footer>

      {showMobileJoin && (
        <div className="mobile-action">
          <button className="button button-red" type="button" onClick={book}>Book a consultation <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      )}

      {openProject !== null && (
        <ProjectDialog projects={visibleProjects} index={openProject} onNavigate={setOpenProject}
          onClose={() => setOpenProject(null)} onInquire={askAboutProject} />
      )}
      {inquiry && <InquiryDialog name={gym.name} demo={gym.demo} inquiry={inquiry} onClose={() => setInquiry(null)} />}
    </>
  );
}
