import { useEffect, useRef, useState } from 'react';
import { Languages, Menu, X } from 'lucide-react';
import { fill, pick } from '../utils/i18n.js';

// Transparent over the hero, solid once the page scrolls or the menu opens.
export default function SiteHeader({ gym, links, lang, t, onJoin, onSwitchLanguage }) {
  const name = pick(gym.name, lang);
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef(null);
  const navigation = useRef(null);

  useEffect(() => {
    if (expanded) navigation.current?.querySelector('a')?.focus();
  }, [expanded]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    function closeDesktop(event) {
      if (event.matches) setExpanded(false);
    }
    desktop.addEventListener('change', closeDesktop);
    return () => desktop.removeEventListener('change', closeDesktop);
  }, []);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function onKeyDown(event) {
    if (event.key === 'Escape' && expanded) {
      setExpanded(false);
      toggle.current?.focus();
    }
  }

  return (
    <header className={'site-header' + (scrolled || expanded ? ' is-solid' : '')} onKeyDown={onKeyDown}>
      <div className="shell header-inner">
        <a href="#home" className="wordmark" onClick={() => setExpanded(false)} aria-label={fill(t.homeLabel, { name })}>
          {gym.logo ? <img src={gym.logo} alt={name} /> : <>{name}<span className="wordmark-mark" aria-hidden="true" /></>}
        </a>
        <nav ref={navigation} id="site-navigation" className={'site-nav' + (expanded ? ' is-expanded' : '')} aria-label={t.mainNav}>
          {links.map(({ id, label }) => <a href={'#' + id} key={id} onClick={() => setExpanded(false)}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="button button-red header-join" type="button" onClick={() => { setExpanded(false); onJoin(); }}>{t.book}</button>
          {onSwitchLanguage && <button className="language-toggle" type="button" lang={lang === 'ar' ? 'en' : 'ar'}
            aria-label={t.switchLanguageLabel} onClick={onSwitchLanguage}>
            <Languages size={16} aria-hidden="true" />{t.switchLanguage}</button>}
          <button className="menu-toggle" type="button" ref={toggle} aria-expanded={expanded} aria-controls="site-navigation"
            aria-label={expanded ? t.closeMenu : t.openMenu} onClick={() => setExpanded(!expanded)}>
            {expanded ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
