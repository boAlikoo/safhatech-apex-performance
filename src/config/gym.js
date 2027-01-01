// Business settings. The object keeps the Business Website master's field names
// (`gym`, `membership`, `sections`, ...) so content can move between designs.
// Every visible text is { en, ar }. Interface labels live in src/locales/en.json and ar.json.
export const gym = {
  id: 'apex-performance',
  name: { en: 'APEX', ar: 'أبيكس' },
  logo: '', // Optional local logo URL. Leave empty for the text wordmark.
  slogan: { en: 'Built to\noutperform.', ar: 'صُنعت\nلتتفوّق.' },
  description: {
    en: 'Performance upgrades, custom builds and studio-grade detailing for drivers who expect more from every kilometre.',
    ar: 'تحسينات للأداء وتعديلات خاصة وعناية احترافية بالسيارات لسائقين ينتظرون المزيد من كل كيلومتر.',
  },
  introduction: {
    en: 'APEX is a performance and customization studio built around one idea: every car has more to give. We diagnose before we modify, build to a clear specification, and road-test every change before the keys go back to you.',
    ar: 'أبيكس استوديو لتحسين أداء السيارات وتعديلها، قائم على فكرة واحدة: لدى كل سيارة المزيد لتقدّمه. نفحص قبل أن نعدّل، وننفّذ وفق مواصفات واضحة، ونختبر كل تعديل على الطريق قبل أن نعيد إليك المفاتيح.',
  },
  location: { en: 'Beirut, LB', ar: 'بيروت، لبنان' },
  address: { en: 'Industrial Zone, Sin El Fil, Lebanon', ar: 'المنطقة الصناعية، سن الفيل، لبنان' },
  timezone: 'Asia/Beirut',
  demo: true, // Fictional studio: WhatsApp is disabled and inquiries open a copyable preview.
  hero: {
    file: 'hero.webp',
    alt: { en: 'Black performance coupe with glowing red tail lights inside a dark hangar', ar: 'سيارة كوبيه رياضية سوداء بأضواء خلفية حمراء متوهجة داخل حظيرة مظلمة' },
  },
  contacts: { whatsapp: '', phone: '', instagram: '', directions: 'https://www.google.com/maps/search/?api=1&query=Sin+El+Fil%2C+Lebanon' },
  inquiry: {
    en: 'Hello APEX, I’d like to book a consultation for my car.',
    ar: 'مرحباً أبيكس، أودّ حجز استشارة لسيارتي.',
  },
  membership: { monthlyPrice: null, currency: 'USD' }, // Master field; a null price keeps it hidden (not shown by this design).
  sectionTitles: {
    facilities: { en: 'Services', ar: 'الخدمات' },
    gallery: { en: 'Featured builds', ar: 'مشاريع مميّزة' },
  },
  // Language shown first, and whether visitors can switch between English and Arabic.
  languages: { default: 'en', switcher: true },
  // `approach` and `highlights` are optional additions; the other flags come from the master.
  sections: { facilities: true, schedule: false, offers: false, gallery: true, approach: true, highlights: true },
};
