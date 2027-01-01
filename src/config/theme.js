// Colour and font tokens. Key names come from the Business Website master and become
// CSS variables (--gym-<key>). `red` is the master's accent slot.
export const theme = {
  carbon: '#101114', // deep black: page background
  graphite: '#292C32', // raised dark surfaces
  canvas: '#F2F3F5', // light sections and text on dark
  red: '#E32636', // racing red accent (buttons, lines, small highlights only)
  'red-dark': '#B81B29', // button hover
  white: '#FFFFFF',
  muted: '#AEB4BD', // muted silver: secondary text on dark
  'ink-muted': '#4A4F57', // secondary text on light
  line: '#2E3138', // lines on dark
  'paper-line': '#D6D9DE', // lines on light
  green: '#3DDC84', // open-now dot
  display: '"Big Shoulders Display", "Arial Narrow", sans-serif',
  body: '"Archivo", system-ui, sans-serif',
  // Arabic fonts, used when the page is in Arabic.
  'display-ar': '"Alexandria", "Big Shoulders Display", sans-serif',
  'body-ar': '"IBM Plex Sans Arabic", "Archivo", system-ui, sans-serif',
};
