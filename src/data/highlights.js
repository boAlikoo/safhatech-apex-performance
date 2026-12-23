// "Why choose" reasons. Optional addition (approved for APEX): remove the items
// or set `sections.highlights: false` in src/config/gym.js to hide the section.
// Keep reasons concrete and true for the client; do not add invented statistics.
export const highlights = {
  title: 'Why choose APEX',
  file: 'about.webp', // optional background photo
  alt: 'Sports car headlights glowing in a dark garage',
  items: [
    { id: 'diagnose-first', title: 'Diagnose before we modify', description: 'Every project starts with an inspection and data log, so upgrades solve real limits instead of guesses.' },
    { id: 'written-spec', title: 'One specification, in writing', description: 'Parts, labour and timing are confirmed before work begins. Any change is discussed with you first.' },
    { id: 'road-tested', title: 'Road-tested, not just installed', description: 'Each build is driven and checked before handover, and we explain what changed and why.' },
    { id: 'whole-car', title: 'Care for the whole car', description: 'Performance, appearance, detailing and interior work happen in one studio, by one team.' },
  ],
};
