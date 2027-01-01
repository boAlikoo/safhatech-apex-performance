// Workshop experience and process. Optional addition: remove the steps
// or set `sections.approach: false` in src/config/gym.js to hide the section.
export const approach = {
  title: { en: 'The workshop process', ar: 'مراحل العمل في الورشة' },
  statement: {
    en: 'No guesswork. Every build follows the same four steps, and you see each one.',
    ar: 'لا مكان للتخمين. يمرّ كل مشروع بالمراحل الأربع نفسها، وتطّلع على كل واحدة منها.',
  },
  file: 'workshop.webp',
  alt: { en: 'Technician in black gloves working on an engine bay', ar: 'فنّي بقفازات سوداء يعمل في حجرة المحرّك' },
  steps: [
    {
      id: 'consult', title: { en: 'Consultation', ar: 'الاستشارة' },
      description: { en: 'We talk through how you drive, what you want to change and your budget, then inspect the car together.', ar: 'نتحدّث عن أسلوب قيادتك وما تريد تغييره وميزانيتك، ثم نفحص السيارة معاً.' },
    },
    {
      id: 'diagnose', title: { en: 'Diagnostics', ar: 'التشخيص' },
      description: { en: 'A full health check and data log show what the car can safely take before a single part is ordered.', ar: 'فحص شامل وتسجيل للبيانات يوضحان ما تتحمّله السيارة بأمان قبل طلب أي قطعة.' },
    },
    {
      id: 'build', title: { en: 'Build', ar: 'التنفيذ' },
      description: { en: 'Parts, labour and timing are agreed in writing. You receive progress photos while the work is under way.', ar: 'نتّفق خطياً على القطع واليد العاملة والمدة، وتصلك صور تُظهر تقدّم العمل.' },
    },
    {
      id: 'handover', title: { en: 'Road test & handover', ar: 'اختبار الطريق والتسليم' },
      description: { en: 'Every change is checked on the road. We walk you through the car and the care plan when you collect it.', ar: 'نختبر كل تعديل على الطريق، ونشرح لك السيارة وخطة العناية بها عند الاستلام.' },
    },
  ],
};
