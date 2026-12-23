export const colors = {
  white: '#FFFFFF',
  skyLight: '#F0F9FF', // fond des sections
  sky: '#E0F2FE',      // bordures, badges
  skyMid: '#BAE6FD',   // zones images
  primary: '#0369A1',  // boutons, titres colorés
  primaryDark: '#075985',
  ink: '#0C2A43',      // texte principal
  muted: '#4A6177',    // texte secondaire
};

// Sur mobile, les blocs empilés gardent leur hauteur naturelle
// (sinon « flex: 1 » les écrase les uns sur les autres)
export const stackItem = { flexGrow: 0, flexShrink: 0, flexBasis: 'auto' } as const;

export const layout = {
  maxWidth: 1200,
  mobileBreakpoint: 768,
};