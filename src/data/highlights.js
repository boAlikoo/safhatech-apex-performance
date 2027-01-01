// "Why choose" reasons. Optional addition (approved for APEX): remove the items
// or set `sections.highlights: false` in src/config/gym.js to hide the section.
// Keep reasons concrete and true for the client; do not add invented statistics.
export const highlights = {
  title: { en: 'Why choose APEX', ar: 'لماذا أبيكس' },
  file: 'about.webp', // optional background photo
  alt: { en: 'Sports car headlights glowing in a dark garage', ar: 'أضواء أمامية لسيارة رياضية تتوهّج في مرأب مظلم' },
  items: [
    {
      id: 'diagnose-first', title: { en: 'Diagnose before we modify', ar: 'نشخّص قبل أن نعدّل' },
      description: { en: 'Every project starts with an inspection and data log, so upgrades solve real limits instead of guesses.', ar: 'يبدأ كل مشروع بفحص وتسجيل للبيانات، لتعالج التحسينات حدوداً حقيقية لا تخمينات.' },
    },
    {
      id: 'written-spec', title: { en: 'One specification, in writing', ar: 'مواصفات واحدة مكتوبة' },
      description: { en: 'Parts, labour and timing are confirmed before work begins. Any change is discussed with you first.', ar: 'نؤكّد القطع واليد العاملة والمدة قبل بدء العمل، ونناقش معك أي تغيير أولاً.' },
    },
    {
      id: 'road-tested', title: { en: 'Road-tested, not just installed', ar: 'مختبرة على الطريق، لا مركّبة فقط' },
      description: { en: 'Each build is driven and checked before handover, and we explain what changed and why.', ar: 'نقود كل سيارة ونفحصها قبل التسليم، ونشرح ما الذي تغيّر ولماذا.' },
    },
    {
      id: 'whole-car', title: { en: 'Care for the whole car', ar: 'عناية بالسيارة كاملة' },
      description: { en: 'Performance, appearance, detailing and interior work happen in one studio, by one team.', ar: 'الأداء والمظهر والعناية وأعمال المقصورة في استوديو واحد ومع فريق واحد.' },
    },
  ],
};
