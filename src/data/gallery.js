// Featured builds (the master's gallery). `file` and `alt` are the master fields.
// `title`, `type`, `location`, `year` and `description` are optional additions:
// entries without them still display as plain photos. All builds are fictional.
// Text values are { en, ar }; the filter groups builds by the English `type`.
export const gallery = [
  {
    id: 'project-obsidian', file: 'project-obsidian.webp',
    alt: { en: 'Black rear-engine sports coupe with a large rear wing', ar: 'سيارة كوبيه رياضية سوداء بمحرّك خلفي وجناح خلفي كبير' },
    title: { en: 'Project Obsidian', ar: 'مشروع أوبسيديان' },
    type: { en: 'Performance', ar: 'أداء' }, location: { en: 'Beirut', ar: 'بيروت' }, year: 2025,
    description: {
      en: 'A track-focused coupe set up for weekend circuit days: upgraded brake pads and fluid, a full alignment for grip, and a satin black detail that hides nothing.',
      ar: 'كوبيه مجهّزة لأيام الحلبة في عطلة نهاية الأسبوع: وسادات فرامل وسائل محسّنان، وضبط كامل لزوايا العجلات لتماسك أفضل، وعناية بطلاء أسود ساتان لا يخفي شيئاً.',
    },
  },
  {
    id: 'project-violet-shift', file: 'project-violet.webp',
    alt: { en: 'Sports car wrapped in colour-shifting violet with a rear wing', ar: 'سيارة رياضية بتغليف بنفسجي متغيّر اللون وجناح خلفي' },
    title: { en: 'Project Violet Shift', ar: 'مشروع البنفسجي المتحوّل' },
    type: { en: 'Customization', ar: 'تعديل' }, location: { en: 'Jounieh', ar: 'جونيه' }, year: 2025,
    description: {
      en: 'A full colour-shift wrap that moves from violet to teal in the light, paired with gloss black aero pieces and smoked lighting.',
      ar: 'تغليف كامل متغيّر اللون ينتقل من البنفسجي إلى الأزرق المخضرّ تحت الضوء، مع قطع هوائية سوداء لامعة وإضاءة مدخّنة.',
    },
  },
  {
    id: 'project-ironside', file: 'project-ironside.webp',
    alt: { en: 'Black muscle car with a front splitter and gold accents', ar: 'سيارة عضلية سوداء بفاصل أمامي ولمسات ذهبية' },
    title: { en: 'Project Ironside', ar: 'مشروع آيرونسايد' },
    type: { en: 'Customization', ar: 'تعديل' }, location: { en: 'Zahle', ar: 'زحلة' }, year: 2024,
    description: {
      en: 'A muscle car rebuilt around stance: lowered suspension, a front splitter with gold accents and wheels chosen to fill the arches properly.',
      ar: 'سيارة عضلية أُعيد بناؤها حول وقفتها: تعليق منخفض وفاصل أمامي بلمسات ذهبية وجنوط مختارة لتملأ الأقواس كما يجب.',
    },
  },
  {
    id: 'project-dusk', file: 'project-dusk.webp',
    alt: { en: 'Grey sports coupe photographed at dusk with its headlights on', ar: 'سيارة كوبيه رياضية رمادية مصوّرة عند الغسق وأضواؤها مضاءة' },
    title: { en: 'Project Dusk', ar: 'مشروع الغسق' },
    type: { en: 'Detailing', ar: 'عناية' }, location: { en: 'Broummana', ar: 'برمانا' }, year: 2025,
    description: {
      en: 'Two-stage paint correction and a ceramic coating that brought a tired metallic grey back to a deep, even finish.',
      ar: 'تصحيح للطلاء على مرحلتين وطبقة سيراميك أعادا إلى الرمادي المعدني الباهت لمعانه العميق والمتجانس.',
    },
  },
  {
    id: 'project-grand-tour', file: 'project-grand-tour.webp',
    alt: { en: 'Black four-door grand tourer driving at speed on a motorway', ar: 'سيارة غراند تورر سوداء بأربعة أبواب تسير بسرعة على طريق سريع' },
    title: { en: 'Project Grand Tour', ar: 'مشروع الرحلة الكبرى' },
    type: { en: 'Performance', ar: 'أداء' }, location: { en: 'Batroun', ar: 'البترون' }, year: 2024,
    description: {
      en: 'Comfort-first upgrades for long coastal drives: refreshed suspension bushes, quieter tyres and a calibrated cabin that stays relaxed at speed.',
      ar: 'تحسينات تضع الراحة أولاً للرحلات الساحلية الطويلة: جلب تعليق مجدّدة وإطارات أهدأ ومقصورة مضبوطة تبقى مريحة على السرعات العالية.',
    },
  },
  {
    id: 'project-graphite', file: 'project-graphite.webp',
    alt: { en: 'Grey grand touring coupe with gold wheel accents', ar: 'سيارة كوبيه غراند تورينغ رمادية بجنوط ذات لمسات ذهبية' },
    title: { en: 'Project Graphite', ar: 'مشروع غرافيت' },
    type: { en: 'Detailing', ar: 'عناية' }, location: { en: 'Beirut', ar: 'بيروت' }, year: 2024,
    description: {
      en: 'Paint protection film on every impact zone, a satin ceramic top coat and a full interior refresh before the car went into storage for winter.',
      ar: 'فيلم حماية للطلاء على كل مناطق الاحتكاك، وطبقة سيراميك ساتان علوية، وتجديد كامل للمقصورة قبل تخزين السيارة للشتاء.',
    },
  },
];
