/* Branding. Edit these values to rebrand the course; nothing else needs to change.
   name:        course name in the top bar and browser tab
   org:         organization name, shown in the footer, tab title and exports
   logoSvg:     optional inline SVG logo drawn in the top bar (use fill="currentColor" so logoColor applies)
   logoColor:   colour of the logo in the top bar
   logo:        alternative to logoSvg: an image file placed next to index.html, e.g. 'logo.png'
   googleFonts: extra Google Fonts families to load (Inter is always loaded)
   theme:       CSS colour and font variables. light-dark(a,b) gives a light-mode and a dark-mode value.
                --cobalt is the main brand colour (buttons, highlights); --strip-bg the top bar;
                --process, --people, --business, --core are the domain colours used in charts and tags.
   To return to the neutral look, set name to 'PM Foundations', org to '' and remove logoSvg, googleFonts and theme.

   Current theme: TLM, taken from tlm.com (brand green #1A5B2F, charcoal #202922, sage #DADAC8, Inter and Roboto Mono). */
window.BRAND = {
  name: 'Project Management Foundations',
  org: 'TLM',
  logoSvg: '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TLM" viewBox="0 0 79 20" fill="none"> <path d="M12.6401 5.70941L11.3264 3.04949L10.8609 2.10722L9.82023 0L0 19.8842H2.08166H17.4036H19.6405L18.1162 16.7982L12.6401 5.70941Z" fill="currentColor"/> <path d="M42.6916 0H36.0662L32.7929 14.1748L31.4746 19.8842H38.1H47.1724L48.4907 14.1748H39.4183L42.6916 0Z" fill="currentColor"/> <path d="M76.8534 0H71.6016H69.9801L62.8925 9.75024L60.3083 0H59.9162H54.6846H53.2908L48.6992 19.8842H55.3246L57.2049 11.7413L58.1717 16.2451L58.9532 19.8842H63.4017L64.9658 17.5723L68.8799 11.7862L67.0101 19.8842H73.6355L78.2274 0H76.8534Z" fill="currentColor"/> <path d="M34.4988 0H28.6213H21.9959H12.0313L11.9902 0.177803L14.722 5.70941H20.6776L18.78 13.9261L21.7224 19.8842H24.0297L27.303 5.70941H33.1801L34.4988 0Z" fill="currentColor"/> </svg>',
  logoColor: '#DADAC8',
  googleFonts: 'Roboto+Mono:wght@400;500',
  theme: {
    '--cobalt': '#1A5B2F',
    '--cob-ink': 'light-dark(#1A5B2F,#86c99a)',
    '--strip-bg': '#202922',
    '--strip-link': '#DADAC8',
    '--bg': 'light-dark(#ffffff,#111511)',
    '--ink': 'light-dark(#202922,#e8eae1)',
    '--muted': 'light-dark(#56604f,#a8b0a0)',
    '--zone': 'light-dark(#eeeee4,#1a201b)',
    '--zone2': 'light-dark(#f7f7f1,#151a16)',
    '--line': 'light-dark(#d6d6c6,#2e372f)',
    '--process': 'light-dark(#1A5B2F,#86c99a)',
    '--people': 'light-dark(#a3412b,#ec8f77)',
    '--business': 'light-dark(#8f5d0f,#e2b45c)',
    '--core': 'light-dark(#202922,#c9cdbf)',
    '--good': 'light-dark(#1d6b38,#86c99a)',
    '--good-bg': 'light-dark(#e7f1e8,#16261a)',
    '--hfont': 'Inter,system-ui,-apple-system,"Segoe UI",sans-serif',
    '--mfont': '"Roboto Mono",ui-monospace,monospace'
  }
};
