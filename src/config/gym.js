// Business settings. The object keeps the Business Website master's field names
// (`gym`, `membership`, `sections`, ...) so content can move between designs.
export const gym = {
  id: 'apex-performance',
  name: 'APEX',
  logo: '', // Optional local logo URL. Leave empty for the text wordmark.
  slogan: 'Built to\noutperform.',
  description: 'Performance upgrades, custom builds and studio-grade detailing for drivers who expect more from every kilometre.',
  introduction: 'APEX is a performance and customization studio built around one idea: every car has more to give. We diagnose before we modify, build to a clear specification, and road-test every change before the keys go back to you.',
  location: 'Beirut, LB',
  address: 'Industrial Zone, Sin El Fil, Lebanon',
  timezone: 'Asia/Beirut',
  demo: true, // Fictional studio: WhatsApp is disabled and inquiries open a copyable preview.
  hero: { file: 'hero.webp', alt: 'Black performance coupe with glowing red tail lights inside a dark hangar' },
  contacts: { whatsapp: '', phone: '', instagram: '', directions: 'https://www.google.com/maps/search/?api=1&query=Sin+El+Fil%2C+Lebanon' },
  inquiry: 'Hello APEX, I’d like to book a consultation for my car.',
  membership: { monthlyPrice: null, currency: 'USD' }, // Master field; a null price keeps it hidden (not shown by this design).
  sectionTitles: { facilities: 'Services', gallery: 'Featured builds' },
  // `approach` and `highlights` are optional additions; the other flags come from the master.
  sections: { facilities: true, schedule: false, offers: false, gallery: true, approach: true, highlights: true },
};
