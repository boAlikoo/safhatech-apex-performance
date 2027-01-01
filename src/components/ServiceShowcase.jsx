import { useState } from 'react';
import Photo from './Photo.jsx';
import { pick } from '../utils/i18n.js';

const pad = (number) => String(number).padStart(2, '0');

// Desktop: a list of services that switches the large photo and description.
// Phones: each service is shown in full with its own photo (no hidden content).
export default function ServiceShowcase({ services, lang }) {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <div className="showcase">
      <ol className="showcase-list">
        {services.map((service, index) => (
          <li key={service.id} className={index === active ? 'is-active' : undefined}>
            <button type="button" className="showcase-trigger" aria-pressed={index === active} aria-controls="service-preview"
              onClick={() => setActive(index)} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)}>
              <span className="showcase-number" aria-hidden="true">{pad(index + 1)}</span>
              <span className="showcase-title">{pick(service.title, lang)}</span>
            </button>
            <div className="showcase-mobile">
              <div className="showcase-mobile-photo"><Photo image={service} lang={lang} /></div>
              <p>{pick(service.description, lang)}</p>
            </div>
          </li>
        ))}
      </ol>
      <div id="service-preview" className="showcase-preview" aria-live="polite">
        {/* All photos stay mounted so switching crossfades instead of reloading. */}
        <div className="showcase-photo">
          {services.map((service, index) => (
            <div key={service.id} className={'showcase-layer' + (index === active ? ' is-active' : '')} aria-hidden={index !== active}>
              <Photo image={service} lang={lang} />
            </div>
          ))}
        </div>
        <div className="showcase-copy">
          <h3>{pick(current.title, lang)}</h3>
          <p>{pick(current.description, lang)}</p>
        </div>
      </div>
    </div>
  );
}
