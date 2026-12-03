/* @ds-bundle: {"format":4,"namespace":"NOMADCORNER_63bb81","components":[{"name":"CityCard","sourcePath":"components/CityCard/CityCard.jsx"},{"name":"Dispatch","sourcePath":"components/Dispatch/Dispatch.jsx"},{"name":"Footer","sourcePath":"components/Footer/Footer.jsx"},{"name":"Header","sourcePath":"components/Header/Header.jsx"},{"name":"Hero","sourcePath":"components/Hero/Hero.jsx"},{"name":"Stamp","sourcePath":"components/Stamp/Stamp.jsx"},{"name":"Ticket","sourcePath":"components/Ticket/Ticket.jsx"}],"sourceHashes":{"components/CityCard/CityCard.jsx":"e2f37753a845","components/Dispatch/Dispatch.jsx":"5f5192cd882b","components/Footer/Footer.jsx":"7b9df6594025","components/Header/Header.jsx":"7e0d4f2306f3","components/Hero/Hero.jsx":"ce0040551238","components/Stamp/Stamp.jsx":"bca85f4f5ad1","components/Ticket/Ticket.jsx":"8097e4c362e5","studio/app.js":"c9ab63ecf112","studio/templates.js":"2bfe6241e01b"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.NOMADCORNER_63bb81 = window.NOMADCORNER_63bb81 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/CityCard/CityCard.jsx
try { (() => {
// CityCard.jsx — postcard-style destination card
function CityCard({
  code,
  name,
  country,
  temp,
  weather,
  stat1,
  stat2,
  accent = 'sun',
  onOpen
}) {
  const headerBg = accent === 'ink' ? 'var(--ink-400)' : 'var(--sun-400)';
  const headerFg = accent === 'ink' ? 'var(--paper-0)' : 'var(--ink-400)';
  return /*#__PURE__*/React.createElement("article", {
    style: cityStyles.wrap,
    onClick: onOpen
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...cityStyles.head,
      background: headerBg,
      color: headerFg
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: cityStyles.code
  }, code), /*#__PURE__*/React.createElement("span", {
    style: cityStyles.temp
  }, temp, "\xB0")), /*#__PURE__*/React.createElement("div", {
    style: cityStyles.body
  }, /*#__PURE__*/React.createElement("div", {
    style: cityStyles.eye
  }, "COCINA \xB7 ", country), /*#__PURE__*/React.createElement("h3", {
    style: cityStyles.name
  }, name), /*#__PURE__*/React.createElement("div", {
    style: cityStyles.stats
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", {
    style: cityStyles.statV
  }, stat1.v), /*#__PURE__*/React.createElement("span", {
    style: cityStyles.statL
  }, stat1.l)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", {
    style: cityStyles.statV
  }, stat2.v), /*#__PURE__*/React.createElement("span", {
    style: cityStyles.statL
  }, stat2.l))), /*#__PURE__*/React.createElement("div", {
    style: cityStyles.meta
  }, weather)));
}
const cityStyles = {
  wrap: {
    background: 'var(--paper-0)',
    border: '2.5px solid var(--ink-black)',
    boxShadow: 'var(--shadow-sticker-lg)',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column'
  },
  head: {
    height: 120,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 18px',
    borderBottom: '2.5px solid var(--ink-black)'
  },
  code: {
    fontFamily: 'var(--font-display)',
    fontSize: 56,
    lineHeight: 0.9,
    textTransform: 'uppercase'
  },
  temp: {
    fontFamily: 'var(--font-mono)',
    fontSize: 20,
    fontWeight: 500
  },
  body: {
    padding: '14px 18px 18px'
  },
  eye: {
    fontFamily: 'var(--font-banner-brand)',
    fontSize: 10,
    letterSpacing: '0.18em',
    color: 'var(--ink-400)',
    textTransform: 'uppercase'
  },
  name: {
    fontFamily: 'var(--font-serif-display)',
    fontSize: 28,
    color: 'var(--ink-deep)',
    margin: '4px 0 12px',
    lineHeight: 1.05
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 10,
    borderTop: '1px dashed var(--color-rule)',
    paddingTop: 10
  },
  statV: {
    display: 'block',
    fontFamily: 'var(--font-display)',
    fontSize: 22,
    color: 'var(--ink-400)'
  },
  statL: {
    fontFamily: 'var(--font-mono)',
    fontSize: 10,
    color: 'var(--ink-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em'
  },
  meta: {
    marginTop: 10,
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    color: 'var(--ink-muted)'
  }
};
Object.assign(__ds_scope, { CityCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/CityCard/CityCard.jsx", error: String((e && e.message) || e) }); }

// components/Dispatch/Dispatch.jsx
try { (() => {
// Dispatch.jsx — editorial article block (postcard-style long-form)
function Dispatch() {
  return /*#__PURE__*/React.createElement("article", {
    style: dispStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: dispStyles.meta
  }, /*#__PURE__*/React.createElement("span", {
    style: dispStyles.num
  }, "ENSAYO N\xBA14"), /*#__PURE__*/React.createElement("span", {
    style: dispStyles.sep
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, "NEW JERSEY, EE.UU."), /*#__PURE__*/React.createElement("span", {
    style: dispStyles.sep
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, "FEB 2026")), /*#__PURE__*/React.createElement("h2", {
    style: dispStyles.title
  }, "La salsa dominical: las manos curtidas que la moldearon."), /*#__PURE__*/React.createElement("p", {
    style: dispStyles.lede
  }, "Tres domingos en cocinas de New Jersey. Tomates pelados a mano, sofrito que empieza antes del amanecer, abuelas que miden con la palma. Sin recetas escritas. Sin atajos. Solo el trabajo \u2014 y la memoria que se cocina con \xE9l."), /*#__PURE__*/React.createElement("div", {
    style: dispStyles.byline
  }, /*#__PURE__*/React.createElement("div", {
    style: dispStyles.avatar
  }, "JC"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: dispStyles.name
  }, "Juan Carlos Tame"), /*#__PURE__*/React.createElement("div", {
    style: dispStyles.bio
  }, "Escribiendo desde una cocina prestada. Existencia eterna, sentido de la belleza."))));
}
const dispStyles = {
  wrap: {
    background: 'var(--paper-0)',
    border: '2.5px solid var(--ink-black)',
    padding: '32px 36px',
    boxShadow: 'var(--shadow-sticker-lg)',
    maxWidth: 760
  },
  meta: {
    display: 'flex',
    gap: 8,
    fontFamily: 'var(--font-banner-brand)',
    fontSize: 11,
    letterSpacing: '0.18em',
    color: 'var(--ink-400)',
    textTransform: 'uppercase'
  },
  num: {
    background: 'var(--sun-400)',
    padding: '2px 8px',
    border: '1.5px solid var(--ink-black)',
    color: 'var(--ink-deep)'
  },
  sep: {
    opacity: 0.5
  },
  title: {
    fontFamily: 'var(--font-serif-display)',
    fontSize: 40,
    lineHeight: 1.05,
    color: 'var(--ink-deep)',
    margin: '18px 0 14px',
    textWrap: 'balance'
  },
  lede: {
    fontFamily: 'var(--font-serif)',
    fontSize: 19,
    lineHeight: 1.55,
    color: 'var(--ink-black)',
    margin: 0
  },
  byline: {
    display: 'flex',
    gap: 14,
    alignItems: 'center',
    marginTop: 26,
    paddingTop: 20,
    borderTop: '1.5px dashed var(--color-rule)'
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: '50%',
    background: 'var(--ink-400)',
    color: 'var(--paper-0)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-display)',
    fontSize: 18,
    border: '2px solid var(--ink-black)'
  },
  name: {
    fontFamily: 'var(--font-banner-brand)',
    fontSize: 13,
    letterSpacing: '0.14em',
    color: 'var(--ink-deep)',
    textTransform: 'uppercase'
  },
  bio: {
    fontFamily: 'var(--font-serif)',
    fontStyle: 'italic',
    fontSize: 13,
    color: 'var(--ink-muted)',
    marginTop: 2
  }
};
Object.assign(__ds_scope, { Dispatch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Dispatch/Dispatch.jsx", error: String((e && e.message) || e) }); }

// components/Footer/Footer.jsx
try { (() => {
// Footer.jsx — hand-stamped sign-off
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    style: footerStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: footerStyles.grid
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: footerStyles.word
  }, "No Mad Corner"), /*#__PURE__*/React.createElement("div", {
    style: footerStyles.tag
  }, "Alrededor del mundo \xB7 Una misma historia"), /*#__PURE__*/React.createElement("div", {
    style: footerStyles.est
  }, "DESDE 2019 \xB7 ENTRE EL FUEGO Y EL PLATO")), /*#__PURE__*/React.createElement("div", {
    style: footerStyles.col
  }, /*#__PURE__*/React.createElement("div", {
    style: footerStyles.colHead
  }, "LEER"), /*#__PURE__*/React.createElement("a", {
    style: footerStyles.link,
    href: "#"
  }, "Ensayos"), /*#__PURE__*/React.createElement("a", {
    style: footerStyles.link,
    href: "#"
  }, "Documentales"), /*#__PURE__*/React.createElement("a", {
    style: footerStyles.link,
    href: "#"
  }, "Fotograf\xEDa")), /*#__PURE__*/React.createElement("div", {
    style: footerStyles.col
  }, /*#__PURE__*/React.createElement("div", {
    style: footerStyles.colHead
  }, "COCINAS"), /*#__PURE__*/React.createElement("a", {
    style: footerStyles.link,
    href: "#"
  }, "Bodegas NY"), /*#__PURE__*/React.createElement("a", {
    style: footerStyles.link,
    href: "#"
  }, "Izakayas Tokio"), /*#__PURE__*/React.createElement("a", {
    style: footerStyles.link,
    href: "#"
  }, "Rutas Marrakech")), /*#__PURE__*/React.createElement("div", {
    style: footerStyles.col
  }, /*#__PURE__*/React.createElement("div", {
    style: footerStyles.colHead
  }, "BOLET\xCDN"), /*#__PURE__*/React.createElement("div", {
    style: footerStyles.note
  }, "Un ensayo al mes. Sin filtros. Sin atajos."), /*#__PURE__*/React.createElement("div", {
    style: footerStyles.signup
  }, /*#__PURE__*/React.createElement("input", {
    style: footerStyles.input,
    placeholder: "hola@nomadcorner.cc"
  }), /*#__PURE__*/React.createElement("button", {
    style: footerStyles.btn
  }, "\u2192")))), /*#__PURE__*/React.createElement("div", {
    style: footerStyles.rule
  }), /*#__PURE__*/React.createElement("div", {
    style: footerStyles.fine
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 NO MAD CORNER"), /*#__PURE__*/React.createElement("span", null, "\xB7"), /*#__PURE__*/React.createElement("span", null, "ESCRITO A MANO EN NUEVA YORK \xB7 MARRAKECH \xB7 TOKIO")));
}
const footerStyles = {
  wrap: {
    background: 'var(--ink-400)',
    color: 'var(--paper-0)',
    padding: '48px 28px 28px',
    borderTop: '3px solid var(--ink-black)'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1.5fr 1fr 1fr 1.5fr',
    gap: 40
  },
  word: {
    fontFamily: 'var(--font-display)',
    fontSize: 48,
    lineHeight: 0.9,
    textTransform: 'uppercase',
    color: 'var(--sun-400)'
  },
  tag: {
    fontFamily: 'var(--font-banner-brand)',
    fontSize: 12,
    letterSpacing: '0.18em',
    marginTop: 8,
    textTransform: 'uppercase'
  },
  est: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    marginTop: 6,
    opacity: 0.7
  },
  col: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6
  },
  colHead: {
    fontFamily: 'var(--font-banner-brand)',
    fontSize: 11,
    letterSpacing: '0.2em',
    color: 'var(--sun-400)',
    marginBottom: 6
  },
  link: {
    fontFamily: 'var(--font-sans)',
    fontSize: 14,
    color: 'var(--paper-0)',
    textDecoration: 'none',
    opacity: 0.9
  },
  note: {
    fontFamily: 'var(--font-serif)',
    fontStyle: 'italic',
    fontSize: 13,
    opacity: 0.85
  },
  signup: {
    display: 'flex',
    marginTop: 10,
    border: '2px solid var(--paper-0)',
    borderRadius: 999,
    overflow: 'hidden'
  },
  input: {
    flex: 1,
    border: 'none',
    outline: 'none',
    background: 'transparent',
    color: 'var(--paper-0)',
    fontFamily: 'var(--font-sans)',
    fontSize: 13,
    padding: '8px 14px'
  },
  btn: {
    background: 'var(--sun-400)',
    color: 'var(--ink-deep)',
    border: 'none',
    fontFamily: 'var(--font-banner-brand)',
    fontSize: 16,
    padding: '0 16px',
    cursor: 'pointer'
  },
  rule: {
    height: 2,
    background: 'var(--ink-black)',
    margin: '36px 0 14px'
  },
  fine: {
    display: 'flex',
    gap: 12,
    fontFamily: 'var(--font-banner-brand)',
    fontSize: 11,
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
    opacity: 0.85
  }
};
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Footer/Footer.jsx", error: String((e && e.message) || e) }); }

// components/Header/Header.jsx
try { (() => {
// Header.jsx — NO MAD CORNER sticky top nav
function Header({
  onNav
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: headerStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: headerStyles.ticker
  }, /*#__PURE__*/React.createElement("span", {
    style: headerStyles.tickerItem
  }, "ESCRIBIENDO DESDE MARRAKECH \xB7 RUTA DE ESPECIAS"), /*#__PURE__*/React.createElement("span", {
    style: headerStyles.tickerDot
  }, "\xB7"), /*#__PURE__*/React.createElement("span", {
    style: headerStyles.tickerItem
  }, "ENSAYO N\xBA14 \u2014 PUBLICADO"), /*#__PURE__*/React.createElement("span", {
    style: headerStyles.tickerDot
  }, "\xB7"), /*#__PURE__*/React.createElement("span", {
    style: headerStyles.tickerItem
  }, "NUEVO CORTO: SALSA EN NEW JERSEY")), /*#__PURE__*/React.createElement("div", {
    style: headerStyles.bar
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav('home');
    },
    style: headerStyles.brand
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-sticker.png",
    style: headerStyles.sticker,
    alt: "No Mad Corner"
  }), /*#__PURE__*/React.createElement("span", {
    style: headerStyles.word
  }, "No Mad Corner")), /*#__PURE__*/React.createElement("nav", {
    style: headerStyles.nav
  }, /*#__PURE__*/React.createElement("a", {
    style: headerStyles.link,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav('home');
    }
  }, "Ensayos"), /*#__PURE__*/React.createElement("a", {
    style: headerStyles.link,
    href: "#"
  }, "Documentales"), /*#__PURE__*/React.createElement("a", {
    style: headerStyles.link,
    href: "#"
  }, "Fotograf\xEDa"), /*#__PURE__*/React.createElement("a", {
    style: headerStyles.link,
    href: "#"
  }, "Cocinas")), /*#__PURE__*/React.createElement("div", {
    style: headerStyles.actions
  }, /*#__PURE__*/React.createElement("a", {
    style: headerStyles.link,
    href: "#"
  }, "Entrar"), /*#__PURE__*/React.createElement("button", {
    style: headerStyles.cta
  }, "SUSCRIBIRSE"))));
}
const headerStyles = {
  wrap: {
    position: 'sticky',
    top: 0,
    zIndex: 50,
    background: 'var(--paper-50)',
    borderBottom: '2.5px solid var(--ink-black)'
  },
  ticker: {
    background: 'var(--ink-400)',
    color: 'var(--paper-0)',
    fontFamily: 'var(--font-banner-brand)',
    fontSize: 11,
    letterSpacing: '0.18em',
    padding: '6px 28px',
    display: 'flex',
    gap: 18,
    textTransform: 'uppercase',
    borderBottom: '2px solid var(--ink-black)'
  },
  tickerItem: {},
  tickerDot: {
    opacity: 0.6
  },
  bar: {
    display: 'flex',
    alignItems: 'center',
    gap: 32,
    padding: '14px 28px'
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    textDecoration: 'none',
    color: 'inherit'
  },
  sticker: {
    width: 44,
    height: 44,
    borderRadius: '50%',
    border: '2px solid var(--ink-black)',
    boxShadow: 'var(--shadow-sticker)',
    transform: 'rotate(-6deg)'
  },
  word: {
    fontFamily: 'var(--font-display)',
    fontSize: 28,
    color: 'var(--ink-deep)',
    textTransform: 'uppercase',
    lineHeight: 1
  },
  nav: {
    display: 'flex',
    gap: 22,
    marginLeft: 16
  },
  link: {
    fontFamily: 'var(--font-sans)',
    fontSize: 15,
    color: 'var(--ink-black)',
    textDecoration: 'none',
    fontWeight: 500
  },
  actions: {
    marginLeft: 'auto',
    display: 'flex',
    alignItems: 'center',
    gap: 18
  },
  cta: {
    fontFamily: 'var(--font-banner-brand)',
    fontSize: 12,
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    padding: '10px 16px',
    background: 'var(--ink-400)',
    color: 'var(--paper-0)',
    border: '2px solid var(--ink-black)',
    borderRadius: 999,
    boxShadow: 'var(--shadow-sticker)',
    cursor: 'pointer'
  }
};
Object.assign(__ds_scope, { Header });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Header/Header.jsx", error: String((e && e.message) || e) }); }

// components/Hero/Hero.jsx
try { (() => {
// Hero.jsx — Oversized Megazoid headline over the sticker roundel
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: heroStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: heroStyles.eyebrow
  }, "ALREDEDOR DEL MUNDO \xB7 UNA MISMA HISTORIA"), /*#__PURE__*/React.createElement("h1", {
    style: heroStyles.head
  }, "La", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: heroStyles.headInk
  }, "comida"), /*#__PURE__*/React.createElement("br", null), "nunca es", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: heroStyles.headItalic
  }, "solo comida.")), /*#__PURE__*/React.createElement("div", {
    style: heroStyles.rail
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-sticker.png",
    alt: "",
    style: heroStyles.sticker
  }), /*#__PURE__*/React.createElement("div", {
    style: heroStyles.body
  }, /*#__PURE__*/React.createElement("p", {
    style: heroStyles.copy
  }, "Escritura y producci\xF3n gastron\xF3mica. Ensayos largos, cine documental y fotograf\xEDa sobre la verdad cruda y sin pulir de c\xF3mo come el mundo \u2014 del fuego al plato, sin atajos."), /*#__PURE__*/React.createElement("div", {
    style: heroStyles.search
  }, /*#__PURE__*/React.createElement("span", {
    style: heroStyles.searchLabel
  }, "Buscar"), /*#__PURE__*/React.createElement("input", {
    style: heroStyles.searchInput,
    defaultValue: "Izakayas de Tokio"
  }), /*#__PURE__*/React.createElement("button", {
    style: heroStyles.searchBtn
  }, "LEER \u2192")))));
}
const heroStyles = {
  wrap: {
    padding: '64px 28px 80px',
    position: 'relative'
  },
  eyebrow: {
    fontFamily: 'var(--font-banner-brand)',
    fontSize: 13,
    letterSpacing: '0.2em',
    color: 'var(--ink-400)',
    textTransform: 'uppercase',
    marginBottom: 20
  },
  head: {
    fontFamily: 'var(--font-display)',
    fontSize: 140,
    lineHeight: 0.88,
    color: 'var(--ink-deep)',
    textTransform: 'uppercase',
    margin: 0,
    letterSpacing: '-0.01em'
  },
  headInk: {
    color: 'var(--ink-400)'
  },
  headItalic: {
    fontStyle: 'italic',
    color: 'var(--ink-deep)'
  },
  rail: {
    display: 'grid',
    gridTemplateColumns: '200px 1fr',
    gap: 40,
    alignItems: 'center',
    marginTop: 48
  },
  sticker: {
    width: 200,
    height: 200,
    borderRadius: '50%',
    border: '3px solid var(--ink-black)',
    boxShadow: 'var(--shadow-sticker-lg)',
    transform: 'rotate(-8deg)'
  },
  body: {},
  copy: {
    fontFamily: 'var(--font-serif)',
    fontSize: 22,
    lineHeight: 1.4,
    color: 'var(--ink-black)',
    maxWidth: 560,
    margin: 0
  },
  search: {
    marginTop: 22,
    display: 'flex',
    alignItems: 'stretch',
    gap: 0,
    maxWidth: 560,
    border: '2.5px solid var(--ink-black)',
    borderRadius: 999,
    background: 'var(--paper-0)',
    boxShadow: 'var(--shadow-sticker-lg)',
    overflow: 'hidden'
  },
  searchLabel: {
    fontFamily: 'var(--font-banner-brand)',
    fontSize: 12,
    letterSpacing: '0.18em',
    color: 'var(--ink-400)',
    textTransform: 'uppercase',
    padding: '0 16px',
    display: 'flex',
    alignItems: 'center',
    borderRight: '2px dashed var(--ink-black)'
  },
  searchInput: {
    flex: 1,
    border: 'none',
    outline: 'none',
    background: 'transparent',
    fontFamily: 'var(--font-sans)',
    fontSize: 16,
    padding: '14px 16px',
    color: 'var(--ink-black)'
  },
  searchBtn: {
    fontFamily: 'var(--font-banner-brand)',
    fontSize: 14,
    letterSpacing: '0.14em',
    padding: '0 22px',
    background: 'var(--ink-400)',
    color: 'var(--paper-0)',
    border: 'none',
    cursor: 'pointer'
  }
};
Object.assign(__ds_scope, { Hero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Hero/Hero.jsx", error: String((e && e.message) || e) }); }

// components/Stamp/Stamp.jsx
try { (() => {
// Stamp.jsx — round passport-stamp badge
function Stamp({
  children,
  color = 'ink',
  rotate = -6,
  size = 120
}) {
  const bg = color === 'ink' ? 'var(--ink-400)' : color === 'green' ? 'var(--stamp-green)' : color === 'blue' ? 'var(--stamp-blue)' : color === 'pink' ? 'var(--stamp-pink)' : 'var(--ink-400)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: bg,
      color: 'var(--paper-0)',
      border: '2.5px dashed var(--paper-0)',
      outline: '3px solid currentColor',
      outlineOffset: -7,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-banner-brand)',
      fontSize: 12,
      letterSpacing: '0.15em',
      textAlign: 'center',
      lineHeight: 1.1,
      textTransform: 'uppercase',
      boxShadow: 'var(--shadow-sticker)',
      transform: `rotate(${rotate}deg)`,
      padding: 14
    }
  }, children);
}
Object.assign(__ds_scope, { Stamp });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Stamp/Stamp.jsx", error: String((e && e.message) || e) }); }

// components/Ticket/Ticket.jsx
try { (() => {
// Ticket.jsx — itinerary row with perforated stub
function Ticket({
  from,
  to,
  date,
  code,
  status = 'Confirmed'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: ticketStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: ticketStyles.left
  }, /*#__PURE__*/React.createElement("div", {
    style: ticketStyles.eye
  }, "ITINERARY \xB7 ", status.toUpperCase()), /*#__PURE__*/React.createElement("div", {
    style: ticketStyles.route
  }, /*#__PURE__*/React.createElement("span", {
    style: ticketStyles.city
  }, from), /*#__PURE__*/React.createElement("span", {
    style: ticketStyles.arrow
  }, "\u2192"), /*#__PURE__*/React.createElement("span", {
    style: ticketStyles.city
  }, to)), /*#__PURE__*/React.createElement("div", {
    style: ticketStyles.meta
  }, date)), /*#__PURE__*/React.createElement("div", {
    style: ticketStyles.stub
  }, /*#__PURE__*/React.createElement("div", {
    style: ticketStyles.stubCode
  }, code), /*#__PURE__*/React.createElement("div", {
    style: ticketStyles.stubLbl
  }, "CODE")));
}
const ticketStyles = {
  wrap: {
    display: 'grid',
    gridTemplateColumns: '1fr 120px',
    background: 'var(--paper-0)',
    border: '2.5px solid var(--ink-black)',
    boxShadow: 'var(--shadow-sticker)'
  },
  left: {
    padding: '16px 22px'
  },
  eye: {
    fontFamily: 'var(--font-banner-brand)',
    fontSize: 10,
    letterSpacing: '0.18em',
    color: 'var(--ink-400)',
    textTransform: 'uppercase'
  },
  route: {
    display: 'flex',
    alignItems: 'baseline',
    gap: 14,
    marginTop: 4
  },
  city: {
    fontFamily: 'var(--font-display)',
    fontSize: 32,
    color: 'var(--ink-deep)',
    textTransform: 'uppercase',
    lineHeight: 1
  },
  arrow: {
    fontFamily: 'var(--font-serif-display)',
    fontSize: 28,
    color: 'var(--ink-400)'
  },
  meta: {
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    color: 'var(--ink-muted)',
    marginTop: 6
  },
  stub: {
    background: 'var(--sun-400)',
    borderLeft: '2.5px dashed var(--ink-black)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10
  },
  stubCode: {
    fontFamily: 'var(--font-display)',
    fontSize: 26,
    color: 'var(--ink-400)',
    textTransform: 'uppercase'
  },
  stubLbl: {
    fontFamily: 'var(--font-banner-brand)',
    fontSize: 9,
    letterSpacing: '0.18em',
    color: 'var(--ink-deep)'
  }
};
Object.assign(__ds_scope, { Ticket });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Ticket/Ticket.jsx", error: String((e && e.message) || e) }); }

// studio/app.js
try { (() => {
// app.js — NO MAD CORNER Social Studio
(function () {
  const T = window.NMC_TEMPLATES,
    PHOTOS = window.NMC_PHOTOS,
    MODE_LABELS = window.NMC_MODE_LABELS;
  const LS_KEY = 'nmc_studio_v1';

  // ---- state ----
  // store[templateId] = { fields:{...}, mode, photo, accent }
  let store = {};
  try {
    store = JSON.parse(localStorage.getItem(LS_KEY)) || {};
  } catch (e) {
    store = {};
  }
  let current = T[0].id;
  function defaults(t) {
    const f = {};
    t.fields.forEach(fl => f[fl.key] = fl.value);
    return {
      fields: f,
      mode: t.modes[0],
      photo: PHOTOS[0] && PHOTOS[0].id,
      accent: '#D8501A',
      custom: {}
    };
  }
  function stateFor(id) {
    const t = T.find(x => x.id === id);
    if (!store[id]) store[id] = defaults(t);
    // backfill any new fields
    const d = defaults(t);
    store[id].fields = Object.assign({}, d.fields, store[id].fields);
    if (store[id].custom && store[id].custom.dataURL) {/* keep uploaded */}
    return store[id];
  }
  function save() {
    // Never persist heavy video data URLs to localStorage (quota). Strip them on save.
    try {
      const slim = {};
      for (const k in store) {
        const s = store[k];
        const c = s.custom || {};
        slim[k] = Object.assign({}, s, {
          custom: c.isVideo ? {} : c
        });
      }
      localStorage.setItem(LS_KEY, JSON.stringify(slim));
    } catch (e) {}
  }

  // ---- elements ----
  const railEl = document.getElementById('rail');
  const stageEl = document.getElementById('stage');
  const postEl = document.getElementById('post');
  const ctrlEl = document.getElementById('controls');
  const titleEl = document.getElementById('tplTitle');
  const metaEl = document.getElementById('tplMeta');

  // ---- rail (template list) ----
  function buildRail() {
    railEl.innerHTML = '';
    let videoHeaderDone = false,
      gfxHeaderDone = false;
    T.forEach(t => {
      // section divider before the first video-first template
      if (t.video && !videoHeaderDone) {
        const hd = document.createElement('div');
        hd.className = 'rail-head rail-head-vid';
        hd.innerHTML = '🎞 Video-first';
        railEl.appendChild(hd);
        videoHeaderDone = true;
      }
      // section divider before the first brand graphic
      if (t.graphic && !gfxHeaderDone) {
        const hg = document.createElement('div');
        hg.className = 'rail-head rail-head-gfx';
        hg.innerHTML = '◆ Brand graphics';
        railEl.appendChild(hg);
        gfxHeaderDone = true;
      }
      const item = document.createElement('button');
      item.className = 'rail-item' + (t.id === current ? ' active' : '') + (t.video ? ' is-video' : '') + (t.graphic ? ' is-gfx' : '');
      item.innerHTML = `
        <div class="rail-thumb" data-aspect="${t.format}"><div class="mini post-mini"></div></div>
        <div class="rail-meta"><span class="n">${t.name}${t.video ? '<i class="vbadge">VIDEO</i>' : ''}${t.graphic ? '<i class="gbadge">ASSET</i>' : ''}</span><span class="p">${t.platform} · ${t.format}</span></div>`;
      item.addEventListener('click', () => {
        current = t.id;
        render();
      });
      item.dataset.tplId = t.id;
      railEl.appendChild(item);
      // render mini
      const mini = item.querySelector('.mini');
      const st = stateFor(t.id);
      mini.style.aspectRatio = t.aspect;
      mini.innerHTML = t.render(flat(t, st));
      // reflect a persisted custom STILL image in the thumbnail (skip videos)
      if (st.custom && st.custom.dataURL && !st.custom.isVideo) applyMedia(mini, st);
    });
  }

  // flatten state into the object render() expects
  function flat(t, st) {
    const o = Object.assign({}, st.fields);
    o.mode = st.mode;
    // Keep a VALID brand-photo id in render's src; applyMedia() swaps the real
    // image/video data URL in afterwards. (Avoids a malformed ../photos/data:… request.)
    o.photo = st.photo;
    return o;
  }
  // After render, patch the background media: a still image just swaps src; a video
  // replaces the <img> with a looping <video> so all the overlay copy stays on top.
  function applyMedia(node, st) {
    const m = st.custom;
    if (!m || !m.dataURL) return;
    node.querySelectorAll('img.bg, .hero img').forEach(img => {
      if (m.isVideo) {
        const v = document.createElement('video');
        v.className = img.className || 'hero-vid';
        v.src = m.dataURL;
        v.autoplay = true;
        v.loop = true;
        v.muted = true;
        v.defaultMuted = true;
        v.setAttribute('muted', '');
        v.setAttribute('playsinline', '');
        v.playsInline = true;
        img.replaceWith(v);
        v.play().catch(() => {});
      } else {
        img.src = m.dataURL;
      }
    });
  }

  // ---- main preview ----
  function render() {
    const t = T.find(x => x.id === current);
    const st = stateFor(current);
    // accent override via inline custom property
    postEl.style.setProperty('--ink-400', st.accent || '#D8501A');
    postEl.style.aspectRatio = t.aspect;
    postEl.innerHTML = t.render(flat(t, st));
    applyMedia(postEl, st);
    // fit stage
    fitStage(t);
    titleEl.textContent = t.name;
    metaEl.textContent = `${t.platform} · ${t.format} · ${MODE_LABELS[st.mode] || ''}`;
    buildControls(t, st);
    // update rail active + minis
    railEl.querySelectorAll('.rail-item').forEach(c => c.classList.toggle('active', c.dataset.tplId === current));
    save();
  }
  function fitStage(t) {
    // size post to fit available stage area, preserving aspect
    const pad = 48;
    const availW = stageEl.clientWidth - pad * 2;
    const availH = stageEl.clientHeight - pad * 2;
    const [aw, ah] = t.aspect.split('/').map(n => parseFloat(n));
    const ratio = aw / ah;
    let w = availW,
      h = w / ratio;
    if (h > availH) {
      h = availH;
      w = h * ratio;
    }
    postEl.style.width = Math.round(w) + 'px';
    postEl.style.height = Math.round(h) + 'px';
  }

  // ---- controls ----
  function buildControls(t, st) {
    ctrlEl.innerHTML = '';

    // Mode segmented (if >1)
    if (t.modes.length > 1) {
      const sec = section('Background mode');
      const seg = document.createElement('div');
      seg.className = 'seg';
      t.modes.forEach(m => {
        const b = document.createElement('button');
        b.className = 'seg-btn' + (m === st.mode ? ' on' : '');
        b.textContent = MODE_LABELS[m] || m;
        b.addEventListener('click', () => {
          st.mode = m;
          render();
        });
        seg.appendChild(b);
      });
      sec.appendChild(seg);
      ctrlEl.appendChild(sec);
    }

    // Photo picker (if uses photo)
    if (t.usesPhoto) {
      const sec = section('Photo');
      const grid = document.createElement('div');
      grid.className = 'photo-grid';
      PHOTOS.forEach(p => {
        const b = document.createElement('button');
        const activeId = !(st.custom && st.custom.dataURL) && st.photo === p.id;
        b.className = 'photo-swatch' + (activeId ? ' on' : '');
        b.title = p.label;
        b.style.backgroundImage = `url(../assets/photos/${p.id}.jpg)`;
        b.addEventListener('click', () => {
          st.photo = p.id;
          if (st.custom) st.custom.dataURL = null;
          render();
        });
        grid.appendChild(b);
      });
      sec.appendChild(grid);
      // upload (photo OR video)
      const up = document.createElement('label');
      up.className = 'upload-btn';
      up.innerHTML = '↑ Upload photo or video';
      const inp = document.createElement('input');
      inp.type = 'file';
      inp.accept = 'image/*,video/*';
      inp.style.display = 'none';
      inp.addEventListener('change', e => {
        const file = e.target.files[0];
        if (!file) return;
        const isVideo = file.type.startsWith('video');
        if (isVideo && file.size > 200 * 1024 * 1024) {
          alert('Video is very large (>200MB) — it may be slow. Trim it for best results.');
        }
        if (isVideo) {
          // Blob URL: efficient + reliable for <video> playback (data URLs choke on big clips)
          if (st.custom && st.custom.blobUrl) {
            try {
              URL.revokeObjectURL(st.custom.blobUrl);
            } catch (_) {}
          }
          const url = URL.createObjectURL(file);
          st.custom = {
            dataURL: url,
            blobUrl: url,
            isVideo: true,
            name: file.name
          };
          render();
        } else {
          const r = new FileReader();
          r.onload = () => {
            st.custom = {
              dataURL: r.result,
              isVideo: false,
              name: file.name
            };
            render();
          };
          r.readAsDataURL(file);
        }
      });
      up.appendChild(inp);
      sec.appendChild(up);

      // active custom-media chip (with remove + optional WebM export)
      if (st.custom && st.custom.dataURL) {
        const chip = document.createElement('div');
        chip.className = 'media-chip';
        const kind = st.custom.isVideo ? '🎞 Video' : '🖼 Image';
        chip.innerHTML = `<span class="k">${kind}</span><span class="nm">${(st.custom.name || 'custom').slice(0, 22)}</span>`;
        const rm = document.createElement('button');
        rm.className = 'media-x';
        rm.textContent = '✕';
        rm.title = 'Remove, back to brand photo';
        rm.addEventListener('click', () => {
          st.custom = {};
          render();
        });
        chip.appendChild(rm);
        sec.appendChild(chip);
        if (st.custom.isVideo) {
          const note = document.createElement('div');
          note.className = 'media-note';
          if (t.videoFit) {
            const vbtn = document.createElement('button');
            vbtn.className = 'vid-export';
            vbtn.id = 'btnExportVid';
            vbtn.innerHTML = '⏺ Export video (MP4)';
            vbtn.addEventListener('click', () => exportVideo(t, st));
            sec.appendChild(vbtn);
            note.innerHTML = 'Plays live behind the design. <code>Export PNG</code> grabs a poster frame; <code>Export video</code> renders a looping MP4 (H.264) with all the copy baked in. First MP4 export may load a small converter.';
          } else {
            note.innerHTML = 'Video plays live behind the design. This template exports a <code>PNG</code> poster frame (full-bleed templates also export MP4).';
          }
          sec.appendChild(note);
        }
      }
      ctrlEl.appendChild(sec);
    }

    // Accent color
    const accentSec = section('Accent ink');
    const sw = document.createElement('div');
    sw.className = 'accent-row';
    [['#D8501A', 'Vermillion'], ['#2F6F4E', 'Green'], ['#1E5A7A', 'Blue'], ['#D85C8C', 'Pink'], ['#B8900A', 'Mustard']].forEach(([hex, name]) => {
      const b = document.createElement('button');
      b.className = 'accent-swatch' + ((st.accent || '#D8501A').toLowerCase() === hex.toLowerCase() ? ' on' : '');
      b.style.background = hex;
      b.title = name;
      b.addEventListener('click', () => {
        st.accent = hex;
        render();
      });
      sw.appendChild(b);
    });
    accentSec.appendChild(sw);
    ctrlEl.appendChild(accentSec);

    // Text fields
    const txt = section('Copy');
    t.fields.forEach(fl => {
      const wrap = document.createElement('div');
      wrap.className = 'field';
      const lab = document.createElement('label');
      lab.textContent = fl.label;
      wrap.appendChild(lab);
      const input = fl.big ? document.createElement('textarea') : document.createElement('input');
      if (fl.big) input.rows = 2;
      input.value = st.fields[fl.key];
      input.addEventListener('input', () => {
        st.fields[fl.key] = input.value;
        livePatch(t, st);
        save();
      });
      wrap.appendChild(input);
      txt.appendChild(wrap);
    });
    ctrlEl.appendChild(txt);

    // hint
    const hint = document.createElement('div');
    hint.className = 'hint';
    hint.innerHTML = 'Tips · wrap a word in <code>*stars*</code> for italic accent · use <code>/</code> to force a line break.';
    ctrlEl.appendChild(hint);
  }

  // light re-render on text change without rebuilding controls (keep focus)
  function livePatch(t, st) {
    postEl.style.setProperty('--ink-400', st.accent || '#D8501A');
    postEl.innerHTML = t.render(flat(t, st));
    applyMedia(postEl, st);
  }
  function section(title) {
    const s = document.createElement('div');
    s.className = 'ctrl-section';
    const h = document.createElement('div');
    h.className = 'ctrl-h';
    h.textContent = title;
    s.appendChild(h);
    return s;
  }

  // ---- export PNG ----
  async function exportPNG() {
    const t = T.find(x => x.id === current);
    if (!window.htmlToImage) {
      alert('Export library not loaded (needs internet on first load).');
      return;
    }
    // target long edge ~1080
    const [aw, ah] = t.aspect.split('/').map(n => parseFloat(n));
    const longCss = Math.max(postEl.clientWidth, postEl.clientHeight);
    const targetLong = 1080 * (aw >= ah ? 1 : 1);
    const ratio = aw >= ah ? 1080 / postEl.clientWidth : 1920 / postEl.clientHeight;
    const btn = document.getElementById('btnExport');
    const old = btn.textContent;
    btn.textContent = 'Rendering…';
    btn.disabled = true;
    try {
      const dataUrl = await window.htmlToImage.toPng(postEl, {
        pixelRatio: Math.max(2, ratio),
        cacheBust: true
      });
      const a = document.createElement('a');
      a.download = `nomadcorner-${t.id}-${Date.now()}.png`;
      a.href = dataUrl;
      a.click();
    } catch (e) {
      alert('Export failed: ' + e.message);
    }
    btn.textContent = old;
    btn.disabled = false;
  }

  // ---- export MP4 video (full-bleed templates) ----
  // Strategy: snapshot the design WITHOUT its background media (transparent) → static
  // overlay PNG. Then per animation frame, draw the live video (cover-fit, with the
  // template's filter) and stamp the overlay on top → canvas.captureStream → MediaRecorder.
  // Output is delivered as MP4: recorded natively as MP4 where the browser supports it
  // (Safari / recent Chrome), otherwise recorded as WebM and transcoded to H.264 MP4
  // with ffmpeg.wasm (lazy-loaded on first use).
  let _ffmpeg = null;
  function loadScript(src) {
    return new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = res;
      s.onerror = () => rej(new Error('failed to load ' + src));
      document.head.appendChild(s);
    });
  }
  async function getFFmpeg(setLabel) {
    if (_ffmpeg) return _ffmpeg;
    setLabel('④ Loading converter…');
    if (!window.FFmpegWASM) await loadScript('https://unpkg.com/@ffmpeg/ffmpeg@0.12.10/dist/umd/ffmpeg.js');
    if (!window.FFmpegUtil) await loadScript('https://unpkg.com/@ffmpeg/util@0.12.1/dist/umd/util.js');
    const {
      FFmpeg
    } = window.FFmpegWASM;
    const {
      toBlobURL
    } = window.FFmpegUtil;
    const base = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';
    const ff = new FFmpeg();
    await ff.load({
      coreURL: await toBlobURL(`${base}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${base}/ffmpeg-core.wasm`, 'application/wasm')
    });
    _ffmpeg = ff;
    return ff;
  }
  async function toMp4(webmBlob, setLabel) {
    const ff = await getFFmpeg(setLabel);
    const {
      fetchFile
    } = window.FFmpegUtil;
    setLabel('⑤ Converting to MP4…');
    await ff.writeFile('in.webm', await fetchFile(webmBlob));
    // H.264 + yuv420p for universal playback (incl. QuickTime / iOS / social uploads)
    await ff.exec(['-i', 'in.webm', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', 'out.mp4']);
    const data = await ff.readFile('out.mp4');
    return new Blob([data.buffer], {
      type: 'video/mp4'
    });
  }
  async function exportVideo(t, st) {
    if (!st.custom || !st.custom.isVideo) return;
    if (!window.htmlToImage) {
      alert('Export library not loaded (needs internet on first load).');
      return;
    }
    const btn = document.getElementById('btnExportVid');
    const setLabel = s => {
      if (btn) btn.innerHTML = s;
    };
    const orig = btn ? btn.innerHTML : '';
    if (btn) btn.disabled = true;

    // target resolution
    const [aw, ah] = t.aspect.split('/').map(n => parseFloat(n));
    const portrait = ah > aw;
    const W = portrait ? 1080 : Math.round(1080 * (aw / ah));
    const H = portrait ? Math.round(1080 * (ah / aw)) : 1080;
    const filter = t.videoFilter || 'none';
    try {
      setLabel('① Rendering overlay…');
      // Capture a TRANSPARENT overlay (everything except the bg media) by snapshotting
      // the LIVE node with its background media hidden, then restoring. (The live-node
      // toPng path is reliable; an offscreen clone proved fragile.)
      const bgNodes = [...postEl.querySelectorAll('video.bg, img.bg, .hero video, .hero img')];
      const rootChild = postEl.firstElementChild;
      const prevVis = bgNodes.map(n => n.style.visibility);
      const prevRootBg = rootChild ? rootChild.style.background : '';
      const prevPostBg = postEl.style.background;
      bgNodes.forEach(n => {
        n.style.visibility = 'hidden';
      });
      if (rootChild) rootChild.style.background = 'transparent';
      postEl.style.background = 'transparent';
      const scale = Math.max(1, W / Math.max(1, postEl.clientWidth));
      let overlayUrl;
      try {
        overlayUrl = await window.htmlToImage.toPng(postEl, {
          pixelRatio: scale,
          cacheBust: true
        });
      } finally {
        bgNodes.forEach((n, i) => {
          n.style.visibility = prevVis[i] || '';
        });
        if (rootChild) rootChild.style.background = prevRootBg;
        postEl.style.background = prevPostBg;
      }
      const overlay = new Image();
      await new Promise((res, rej) => {
        overlay.onload = () => res();
        overlay.onerror = () => rej(new Error('overlay image failed to load'));
        overlay.src = overlayUrl;
      });
      setLabel('② Cueing video…');
      // dedicated hidden video element for clean playback. Robust cueing: wait until the
      // video has frame data (readyState ≥ 2) via any load event OR a poll, with a hard
      // timeout so a malformed clip fails fast instead of hanging.
      const vid = document.createElement('video');
      vid.muted = true;
      vid.defaultMuted = true;
      vid.playsInline = true;
      vid.loop = true;
      vid.setAttribute('muted', '');
      vid.setAttribute('playsinline', '');
      const ready = new Promise((res, rej) => {
        let settled = false;
        const ok = () => {
          if (!settled && vid.readyState >= 2) {
            settled = true;
            cleanup();
            res();
          }
        };
        const fail = () => {
          if (!settled) {
            settled = true;
            cleanup();
            rej(new Error('could not read this video — try a standard MP4/MOV'));
          }
        };
        const poll = setInterval(ok, 100);
        const to = setTimeout(fail, 12000);
        function cleanup() {
          clearInterval(poll);
          clearTimeout(to);
          vid.removeEventListener('error', fail);
        }
        vid.addEventListener('loadeddata', ok);
        vid.addEventListener('canplay', ok);
        vid.addEventListener('loadedmetadata', ok);
        vid.addEventListener('error', fail);
      });
      vid.src = st.custom.dataURL;
      vid.load();
      await ready;
      let dur = vid.duration;
      if (!isFinite(dur) || isNaN(dur) || dur <= 0) dur = 6; // synthetic/stream clips lack duration
      const clipLen = Math.min(dur, 10); // cap at 10s
      vid.play().catch(() => {}); // fire-and-forget; the canvas loop reads frames regardless

      // canvas + recorder — prefer a native MP4 recording if available
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      const stream = canvas.captureStream(30);
      const mp4Mimes = ['video/mp4;codecs=h264', 'video/mp4;codecs=avc1', 'video/mp4'];
      const webmMimes = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
      const nativeMp4 = mp4Mimes.find(m => MediaRecorder.isTypeSupported(m));
      const mime = nativeMp4 || webmMimes.find(m => MediaRecorder.isTypeSupported(m)) || 'video/webm';
      const rec = new MediaRecorder(stream, {
        mimeType: mime,
        videoBitsPerSecond: 8000000
      });
      const chunks = [];
      rec.ondataavailable = e => {
        if (e.data.size) chunks.push(e.data);
      };
      const done = new Promise(res => {
        rec.onstop = res;
      });
      function drawCover() {
        const mw = vid.videoWidth,
          mh = vid.videoHeight;
        const r = Math.max(W / mw, H / mh);
        const w = mw * r,
          h = mh * r;
        ctx.save();
        ctx.filter = filter;
        ctx.drawImage(vid, (W - w) / 2, (H - h) / 2, w, h);
        ctx.restore();
        ctx.drawImage(overlay, 0, 0, W, H);
      }
      rec.start();
      const start = performance.now();
      setLabel('③ Recording…');
      await new Promise(res => {
        function loop() {
          drawCover();
          if (performance.now() - start >= clipLen * 1000) {
            res();
            return;
          }
          requestAnimationFrame(loop);
        }
        loop();
      });
      rec.stop();
      vid.pause();
      await done;
      let outBlob = new Blob(chunks, {
        type: mime
      });
      // If we didn't record MP4 natively, transcode to real H.264 MP4.
      if (!nativeMp4) {
        try {
          outBlob = await toMp4(outBlob, setLabel);
        } catch (convErr) {
          if (!confirm('MP4 converter could not load (needs internet). Download as WebM instead?')) {
            throw new Error('MP4 conversion unavailable');
          }
          // fall through, download the webm
          const aw2 = document.createElement('a');
          aw2.download = `nomadcorner-${t.id}-${Date.now()}.webm`;
          aw2.href = URL.createObjectURL(outBlob);
          aw2.click();
          setTimeout(() => URL.revokeObjectURL(aw2.href), 4000);
          if (btn) {
            btn.disabled = false;
            btn.innerHTML = orig;
          }
          return;
        }
      }
      const a = document.createElement('a');
      a.download = `nomadcorner-${t.id}-${Date.now()}.mp4`;
      a.href = URL.createObjectURL(outBlob);
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    } catch (e) {
      alert('Video export failed: ' + e.message);
    }
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = orig;
    }
  }

  // ---- reset current ----
  function resetCurrent() {
    if (!confirm('Reset this template to its default copy & styling?')) return;
    store[current] = defaults(T.find(x => x.id === current));
    render();
  }

  // ---- wire ----
  document.getElementById('btnExport').addEventListener('click', exportPNG);
  document.getElementById('btnReset').addEventListener('click', resetCurrent);
  window.addEventListener('resize', () => {
    const t = T.find(x => x.id === current);
    if (t) fitStage(t);
  });
  buildRail();
  render();
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "studio/app.js", error: String((e && e.message) || e) }); }

// studio/templates.js
try { (() => {
// templates.js — NO MAD CORNER Social Studio template definitions
// Each template: id, name, platform, format (aspect), fields[], modes[], usesPhoto, render(state)
// render() returns innerHTML for the .post node. State holds field values + mode + photo + accent.

const PHOTOS = [{
  id: 'chef-plating',
  label: 'Chef plating'
}, {
  id: 'elder-at-bar',
  label: 'Elder at bar'
}, {
  id: 'butcher-sandwich',
  label: 'Butcher sandwich'
}, {
  id: 'hot-honey',
  label: 'Hot honey'
}, {
  id: 'italian-deli',
  label: 'Italian deli'
}, {
  id: 'bodega-man',
  label: 'Bodega man'
}, {
  id: 'brioche-toast',
  label: 'Brioche toast'
}, {
  id: 'beijing-stall',
  label: 'Beijing stall'
}, {
  id: 'portrait-couple',
  label: 'Portrait couple'
}, {
  id: 'french-dip',
  label: 'French dip'
}, {
  id: 'bodega-flowers',
  label: 'Bodega flowers'
}, {
  id: 'storefront-green',
  label: 'Storefront'
}];
const photoSrc = id => `../assets/photos/${id}.jpg`;
const LOGO = '../assets/logo-sticker.png';

// helper: split a field on a literal "/" into <br/> lines, escaping html
const esc = s => s == null ? '' : String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lines = s => esc(s).replace(/\s*\/\s*/g, '<br/>');
// emphasis: wrap text inside *asterisks* with italic accent span
const emph = (s, cls = 'em') => lines(s).replace(/\*([^*]+)\*/g, `<span class="${cls}">$1</span>`);
const MODE_LABELS = {
  sun: 'Sun',
  paper: 'Paper',
  ink: 'Vermillion',
  photo: 'Photo',
  black: 'Ink black'
};
const TEMPLATES = [/* ---------- 01 · IG Feed · Dispatch announce ---------- */
{
  id: 'dispatch',
  name: 'Dispatch announce',
  platform: 'Instagram',
  format: '1:1',
  aspect: '1 / 1',
  modes: ['sun', 'paper', 'ink'],
  fields: [{
    key: 'handle',
    label: 'Handle / date',
    value: '@NOMADCORNER · MAR 2026'
  }, {
    key: 'num',
    label: 'Number',
    value: 'DISPATCH N°14'
  }, {
    key: 'title',
    label: 'Title (* = accent, / = line)',
    value: 'La salsa / *dominical.*',
    big: true
  }, {
    key: 'footL',
    label: 'Footer left',
    value: 'NEW JERSEY · 4,200 WORDS'
  }, {
    key: 'footR',
    label: 'Footer right',
    value: 'READ →'
  }],
  render: s => `
      <div class="t-dispatch mode-${s.mode}">
        <div class="row-top">
          <img src="${LOGO}" alt=""/>
          <span class="meta">${esc(s.handle)}</span>
        </div>
        <div class="mid">
          <div class="num">${esc(s.num)}</div>
          <div class="title">${emph(s.title)}</div>
        </div>
        <div class="row-foot">
          <span>${esc(s.footL)}</span>
          <span class="ink">${esc(s.footR)}</span>
        </div>
      </div>`
}, /* ---------- 02 · IG Feed · Photo + stamp ---------- */
{
  id: 'photo-stamp',
  name: 'Photo + stamp',
  platform: 'Instagram',
  format: '1:1',
  aspect: '1 / 1',
  modes: ['photo'],
  usesPhoto: true,
  videoFit: 'cover',
  fields: [{
    key: 'stamp',
    label: 'Stamp (/ = line)',
    value: 'PHOTO / N°41'
  }, {
    key: 'title',
    label: 'Caption title (/ = line)',
    value: 'Hands at / the line.',
    big: true
  }, {
    key: 'sub',
    label: 'Caption sub',
    value: 'LISBON · FEB 2026'
  }],
  render: s => `
      <div class="t-photo">
        <img class="bg" src="${photoSrc(s.photo)}" alt=""/>
        <div class="stamp">${lines(s.stamp)}</div>
        <div class="overlay">
          <div class="cap">
            <div class="ttl">${lines(s.title)}</div>
            <div class="sub">${esc(s.sub)}</div>
          </div>
        </div>
      </div>`
}, /* ---------- 03 · IG Feed · Pull quote ---------- */
{
  id: 'quote',
  name: 'Pull quote',
  platform: 'Instagram',
  format: '1:1',
  aspect: '1 / 1',
  modes: ['paper', 'sun', 'ink'],
  fields: [{
    key: 'top',
    label: 'Eyebrow',
    value: 'PULL QUOTE · DISPATCH N°14'
  }, {
    key: 'quote',
    label: 'Quote (* = accent)',
    value: 'Food is never *just* food.',
    big: true
  }, {
    key: 'who',
    label: 'Attribution (* = name, / = line)',
    value: '*J.C. TAME* / FOUNDER · NMC'
  }],
  render: s => `
      <div class="t-quote mode-${s.mode}">
        <div class="top">${esc(s.top)}</div>
        <div class="q">${emph(s.quote)}</div>
        <div class="att">
          <img src="${LOGO}" alt=""/>
          <div class="who">${emph(s.who, 'nm')}</div>
        </div>
      </div>`
}, /* ---------- 04 · IG Feed · Carousel cover ---------- */
{
  id: 'carousel',
  name: 'Carousel cover',
  platform: 'Instagram',
  format: '1:1 ×N',
  aspect: '1 / 1',
  modes: ['ink', 'sun', 'paper'],
  fields: [{
    key: 'top',
    label: 'Top label',
    value: 'SWIPE FOR THE FULL STORY'
  }, {
    key: 'pages',
    label: 'Page count',
    value: '1 / 8'
  }, {
    key: 'num',
    label: 'Number',
    value: 'N°09 — CHRONICLE'
  }, {
    key: 'title',
    label: 'Title (* = accent, / = line)',
    value: 'Bollos de / *medianoche.*',
    big: true
  }, {
    key: 'cta',
    label: 'Swipe CTA',
    value: '→ KEEP SWIPING'
  }],
  render: s => `
      <div class="t-carousel mode-${s.mode}">
        <div class="row-top"><span>${esc(s.top)}</span><span class="pages">${esc(s.pages)}</span></div>
        <div class="mid">
          <div class="num">${esc(s.num)}</div>
          <div class="title">${emph(s.title)}</div>
        </div>
        <div class="row-foot"><span>${esc(s.cta)}</span>
          <span class="dots"><i class="on"></i><i></i><i></i><i></i><i></i></span>
        </div>
      </div>`
}, /* ---------- 05 · IG Story · New essay ---------- */
{
  id: 'story-essay',
  name: 'Story · new essay',
  platform: 'Instagram',
  format: '9:16',
  aspect: '9 / 16',
  modes: ['paper'],
  usesPhoto: true,
  fields: [{
    key: 'label',
    label: 'Top label (/ = line)',
    value: 'NEW / DISPATCH'
  }, {
    key: 'title',
    label: 'Title (* = accent, / = line)',
    value: 'El sánguche / del *carnicero.*',
    big: true
  }, {
    key: 'cta',
    label: 'CTA pill',
    value: 'SWIPE UP →'
  }],
  render: s => `
      <div class="t-story-essay">
        <div class="row-top">
          <img src="${LOGO}" alt=""/>
          <span class="label">${lines(s.label)}</span>
        </div>
        <div class="hero"><img src="${photoSrc(s.photo)}" alt=""/></div>
        <div class="bottom">
          <div class="ttl">${emph(s.title)}</div>
          <div class="cta">${esc(s.cta)}</div>
        </div>
      </div>`
}, /* ---------- 06 · IG Story · Quote ---------- */
{
  id: 'story-quote',
  name: 'Story · quote',
  platform: 'Instagram',
  format: '9:16',
  aspect: '9 / 16',
  modes: ['sun', 'ink', 'paper'],
  fields: [{
    key: 'head',
    label: 'Eyebrow',
    value: 'QUOTE · DISPATCH N°14'
  }, {
    key: 'quote',
    label: 'Quote (* = accent, / = line)',
    value: 'The hands / knew. The / recipe was / *in them.*',
    big: true
  }, {
    key: 'credit',
    label: 'Credit (/ = line)',
    value: 'J.C. TAME / NJ · FEB ’26'
  }],
  render: s => `
      <div class="t-story-quote mode-${s.mode}">
        <div class="head">${esc(s.head)}</div>
        <div class="q">${emph(s.quote)}</div>
        <div class="foot">
          <img src="${LOGO}" alt=""/>
          <span class="credit">${lines(s.credit)}</span>
        </div>
      </div>`
}, /* ---------- 07 · IG Reel cover ---------- */
{
  id: 'reel',
  name: 'Reel cover',
  platform: 'Instagram',
  format: '9:16',
  aspect: '9 / 16',
  modes: ['photo'],
  usesPhoto: true,
  videoFit: 'cover',
  videoFilter: 'brightness(0.78)',
  fields: [{
    key: 'tag',
    label: 'Tag',
    value: 'REEL · 0:42'
  }, {
    key: 'title',
    label: 'Title (* = accent, / = line)',
    value: 'Midnight / *dumplings.*',
    big: true
  }, {
    key: 'duration',
    label: 'Location strip',
    value: 'BEIJING · HUTONG 14'
  }],
  render: s => `
      <div class="t-reel">
        <img class="bg" src="${photoSrc(s.photo)}" alt=""/>
        <div class="overlay">
          <span class="tag">${esc(s.tag)}</span>
          <div class="play">▶</div>
          <div><div class="ttl">${emph(s.title)}</div><div class="duration">${esc(s.duration)}</div></div>
        </div>
      </div>`
}, /* ---------- 08 · X · Quote tweet ---------- */
{
  id: 'x-quote',
  name: 'X · quote tweet',
  platform: 'X / Twitter',
  format: '16:9',
  aspect: '16 / 9',
  modes: ['paper', 'sun', 'ink'],
  fields: [{
    key: 'handle',
    label: 'Handle / date (/ = line)',
    value: '@NOMADCORNER / MAY 18, 2026'
  }, {
    key: 'quote',
    label: 'Quote (* = accent)',
    value: '"Recipes live in *rooms,* not on cards."',
    big: true
  }, {
    key: 'footL',
    label: 'Footer left',
    value: 'DISPATCH N°14 · OUT NOW'
  }, {
    key: 'footR',
    label: 'Footer right',
    value: 'nomadcorner.cc/14'
  }],
  render: s => `
      <div class="t-xquote mode-${s.mode}">
        <div class="row-top">
          <img src="${LOGO}" alt=""/>
          <span class="label">${lines(s.handle)}</span>
        </div>
        <div class="q">${emph(s.quote)}</div>
        <div class="row-foot"><span>${esc(s.footL)}</span><span>${esc(s.footR)}</span></div>
      </div>`
}, /* ---------- 09 · Announce (film / launch) ---------- */
{
  id: 'announce',
  name: 'Launch announce',
  platform: 'Instagram',
  format: '1:1',
  aspect: '1 / 1',
  modes: ['paper', 'sun'],
  fields: [{
    key: 'stamp',
    label: 'Stamp (/ = line)',
    value: 'NEW / FILM'
  }, {
    key: 'ey',
    label: 'Eyebrow',
    value: 'N°05 · DOCUMENTARY · 48 MIN'
  }, {
    key: 'title',
    label: 'Title (* = accent, / = line)',
    value: 'Bodegas: / a portrait / *at night.*',
    big: true
  }, {
    key: 'sub',
    label: 'Body',
    value: 'Six chapters across the five boroughs. Out now on nomadcorner.cc/films.'
  }, {
    key: 'foot',
    label: 'Footer',
    value: 'PREMIERE · TONIGHT 9PM EST'
  }],
  render: s => `
      <div class="t-announce mode-${s.mode}">
        <div class="stamp alt">${lines(s.stamp)}</div>
        <div>
          <div class="ey">${esc(s.ey)}</div>
          <div class="title">${emph(s.title)}</div>
          <div class="sub">${esc(s.sub)}</div>
        </div>
        <div class="row-foot"><span>${esc(s.foot)}</span><img src="${LOGO}" alt=""/></div>
      </div>`
},
/* ========================================================
   VIDEO-FIRST TEMPLATES — motion is the hero. Broadcast-style
   overlays (lower-thirds, open captions, tickers, progress bars,
   letterbox) sit on top of full-bleed footage. Same aspects.
   Each defaults to a brand photo as a poster until you upload a clip.
   ======================================================== */

/* ---------- V1 · Reel · documentary lower-third (9:16) ---------- */
{
  id: 'v-lowerthird',
  name: 'Lower-third',
  platform: 'Reel / Short',
  format: '9:16',
  aspect: '9 / 16',
  modes: ['photo'],
  usesPhoto: true,
  video: true,
  videoFit: 'cover',
  videoFilter: 'brightness(0.92)',
  fields: [{
    key: 'kicker',
    label: 'Top ticker',
    value: 'NOW FILMING · TOKIO'
  }, {
    key: 'name',
    label: 'Name plate',
    value: 'Hiroshi Tanaka'
  }, {
    key: 'role',
    label: 'Role / caption (* = accent)',
    value: 'Third-generation *izakaya* master'
  }, {
    key: 'bug',
    label: 'Corner bug',
    value: 'EP. 04'
  }],
  render: s => `
      <div class="t-v-lowerthird">
        <img class="bg" src="${photoSrc(s.photo)}" alt=""/>
        <div class="overlay">
          <div class="ticker"><span class="dotpulse"></span>${esc(s.kicker)}</div>
          <img class="bug" src="${LOGO}" alt=""/>
          <div class="lt">
            <div class="bar"></div>
            <div class="lt-body">
              <div class="name">${lines(s.name)}</div>
              <div class="role">${emph(s.role)}</div>
            </div>
          </div>
        </div>
        <div class="corner">${esc(s.bug)}</div>
      </div>`
}, /* ---------- V2 · Reel · open caption / subtitle (9:16) ---------- */
{
  id: 'v-caption',
  name: 'Open caption',
  platform: 'Reel / Short',
  format: '9:16',
  aspect: '9 / 16',
  modes: ['photo'],
  usesPhoto: true,
  video: true,
  videoFit: 'cover',
  videoFilter: 'brightness(0.86)',
  fields: [{
    key: 'handle',
    label: 'Top handle',
    value: '@NOMADCORNER'
  }, {
    key: 'caption',
    label: 'Caption (* = accent, / = line)',
    value: 'You don’t measure / with cups here. / You measure with / *the hands.*',
    big: true
  }, {
    key: 'progress',
    label: 'Progress %',
    value: '64'
  }],
  render: s => {
    const pct = Math.max(0, Math.min(100, parseFloat(s.progress) || 0));
    return `
      <div class="t-v-caption">
        <img class="bg" src="${photoSrc(s.photo)}" alt=""/>
        <div class="overlay">
          <div class="top">
            <div class="prog"><i style="width:${pct}%"></i></div>
            <div class="handle"><img src="${LOGO}" alt=""/><span>${esc(s.handle)}</span></div>
          </div>
          <div class="caption">${emph(s.caption)}</div>
        </div>
      </div>`;
  }
}, /* ---------- V3 · Feed video · caption bar (1:1) ---------- */
{
  id: 'v-feed',
  name: 'Feed video',
  platform: 'Instagram',
  format: '1:1',
  aspect: '1 / 1',
  modes: ['photo'],
  usesPhoto: true,
  video: true,
  videoFit: 'cover',
  videoFilter: 'brightness(0.95)',
  fields: [{
    key: 'bug',
    label: 'Top label',
    value: 'DISPATCH N°14 · FILM'
  }, {
    key: 'title',
    label: 'Caption title (* = accent, / = line)',
    value: 'The salsa starts / *before dawn.*',
    big: true
  }, {
    key: 'sub',
    label: 'Caption sub',
    value: 'NEW JERSEY · WATCH WITH SOUND ♪'
  }],
  render: s => `
      <div class="t-v-feed">
        <img class="bg" src="${photoSrc(s.photo)}" alt=""/>
        <div class="overlay">
          <div class="topbar"><img src="${LOGO}" alt=""/><span>${esc(s.bug)}</span><span class="live">● LIVE-ish</span></div>
          <div class="capbar">
            <div class="ttl">${emph(s.title)}</div>
            <div class="sub">${esc(s.sub)}</div>
          </div>
        </div>
      </div>`
}, /* ---------- V4 · Trailer · cinematic widescreen (16:9) ---------- */
{
  id: 'v-trailer',
  name: 'Trailer title',
  platform: 'YouTube / Film',
  format: '16:9',
  aspect: '16 / 9',
  modes: ['photo'],
  usesPhoto: true,
  video: true,
  videoFit: 'cover',
  videoFilter: 'brightness(0.7) contrast(1.05)',
  fields: [{
    key: 'pres',
    label: 'Presented by',
    value: 'NO MAD CORNER PRESENTS'
  }, {
    key: 'title',
    label: 'Film title (* = accent, / = line)',
    value: 'Bodegas / *at night.*',
    big: true
  }, {
    key: 'meta',
    label: 'Footer meta',
    value: 'A DOCUMENTARY · 48 MIN · 2026'
  }],
  render: s => `
      <div class="t-v-trailer">
        <img class="bg" src="${photoSrc(s.photo)}" alt=""/>
        <div class="bar-top"></div>
        <div class="bar-bottom"></div>
        <div class="overlay">
          <div class="pres">${esc(s.pres)}</div>
          <div class="title">${emph(s.title)}</div>
          <div class="meta"><img src="${LOGO}" alt=""/><span>${esc(s.meta)}</span></div>
        </div>
      </div>`
}, /* ---------- V5 · Story · teaser / countdown (9:16) ---------- */
{
  id: 'v-teaser',
  name: 'Teaser stamp',
  platform: 'Story',
  format: '9:16',
  aspect: '9 / 16',
  modes: ['photo'],
  usesPhoto: true,
  video: true,
  videoFit: 'cover',
  videoFilter: 'brightness(0.8)',
  fields: [{
    key: 'stamp',
    label: 'Stamp (/ = line)',
    value: 'COMING / SOON'
  }, {
    key: 'title',
    label: 'Title (* = accent, / = line)',
    value: 'A new film / *this Sunday.*',
    big: true
  }, {
    key: 'date',
    label: 'Date strip',
    value: 'MAY 24 · 9PM EST · NOMADCORNER.CC'
  }],
  render: s => `
      <div class="t-v-teaser">
        <img class="bg" src="${photoSrc(s.photo)}" alt=""/>
        <div class="overlay">
          <div class="stamp">${lines(s.stamp)}</div>
          <div class="bottom">
            <div class="title">${emph(s.title)}</div>
            <div class="date">${esc(s.date)}</div>
          </div>
        </div>
      </div>`
}, /* ---------- V6 · Square · ticker bug (1:1) ---------- */
{
  id: 'v-square-ticker',
  name: 'Square ticker',
  platform: 'Instagram / X',
  format: '1:1',
  aspect: '1 / 1',
  modes: ['photo'],
  usesPhoto: true,
  video: true,
  videoFit: 'cover',
  videoFilter: 'brightness(0.95)',
  fields: [{
    key: 'ticker',
    label: 'Top ticker',
    value: 'FROM THE KITCHEN · MARRAKECH · RAS EL HANOUT · LIVE'
  }, {
    key: 'title',
    label: 'Lower title (* = accent, / = line)',
    value: 'Seven spices, / *one bowl.*',
    big: true
  }, {
    key: 'tag',
    label: 'Corner tag',
    value: 'N°11'
  }],
  render: s => `
      <div class="t-v-square">
        <img class="bg" src="${photoSrc(s.photo)}" alt=""/>
        <div class="overlay">
          <div class="ticker"><span>${esc(s.ticker)}</span><span class="dup">${esc(s.ticker)}</span></div>
          <img class="bug" src="${LOGO}" alt=""/>
          <div class="corner">${esc(s.tag)}</div>
          <div class="lower"><div class="ttl">${emph(s.title)}</div></div>
        </div>
      </div>`
},
/* ================= BRAND GRAPHICS (non-template brandbook assets) =================
   Standalone marks and utility graphics from the Brandbook — editable + exportable
   for decks, packaging, merch, stickers, and print. */

/* ---------- G1 · Passport stamp ---------- */
{
  id: 'g-stamp',
  name: 'Passport stamp',
  platform: 'Graphic',
  format: '1:1',
  aspect: '1 / 1',
  graphic: true,
  modes: ['ink', 'sun', 'paper'],
  fields: [{
    key: 'top',
    label: 'Top text',
    value: 'NO MAD CORNER'
  }, {
    key: 'main',
    label: 'Center (/ = line)',
    value: 'VISITED / N°14',
    big: true
  }, {
    key: 'bottom',
    label: 'Bottom text',
    value: 'EST. 2019'
  }, {
    key: 'rot',
    label: 'Rotation (deg)',
    value: '-7'
  }],
  render: s => `
      <div class="t-g-stamp mode-${s.mode}">
        <div class="stamp-body" style="transform: rotate(${parseFloat(s.rot) || 0}deg)">
          <div class="arc-top">${esc(s.top)}</div>
          <div class="core">${lines(s.main)}</div>
          <div class="arc-bot">${esc(s.bottom)}</div>
        </div>
      </div>`
}, /* ---------- G2 · Sticker badge ---------- */
{
  id: 'g-sticker',
  name: 'Sticker badge',
  platform: 'Graphic',
  format: '1:1',
  aspect: '1 / 1',
  graphic: true,
  modes: ['sun', 'ink', 'paper'],
  fields: [{
    key: 'eyebrow',
    label: 'Eyebrow',
    value: 'AROUND THE WORLD'
  }, {
    key: 'main',
    label: 'Center (* = accent, / = line)',
    value: 'NO MAD / *CORNER*',
    big: true
  }, {
    key: 'sub',
    label: 'Sub text',
    value: 'GASTRONOMIC EDITORIAL STUDIO'
  }],
  render: s => `
      <div class="t-g-sticker mode-${s.mode}">
        <div class="disc">
          <div class="ey">${esc(s.eyebrow)}</div>
          <div class="mid">${emph(s.main)}</div>
          <div class="sub">${esc(s.sub)}</div>
        </div>
      </div>`
}, /* ---------- G3 · Ticket stub ---------- */
{
  id: 'g-ticket',
  name: 'Ticket stub',
  platform: 'Graphic',
  format: '16:9',
  aspect: '16 / 9',
  graphic: true,
  modes: ['paper', 'sun', 'ink'],
  fields: [{
    key: 'eyebrow',
    label: 'Eyebrow',
    value: 'SCREENING · DOCUMENTARY'
  }, {
    key: 'title',
    label: 'Title (* = accent, / = line)',
    value: 'Bodegas: / *at night.*',
    big: true
  }, {
    key: 'meta',
    label: 'Meta line',
    value: 'NEW YORK · 48 MIN · 6 CHAPTERS'
  }, {
    key: 'stubTop',
    label: 'Stub top',
    value: 'ADMIT'
  }, {
    key: 'stubBig',
    label: 'Stub big',
    value: 'N°14'
  }, {
    key: 'stubBot',
    label: 'Stub bottom',
    value: '9PM EST'
  }],
  render: s => `
      <div class="t-g-ticket mode-${s.mode}">
        <div class="main">
          <div class="ey">${esc(s.eyebrow)}</div>
          <div class="ttl">${emph(s.title)}</div>
          <div class="meta">${esc(s.meta)}</div>
        </div>
        <div class="stub">
          <div class="st-top">${esc(s.stubTop)}</div>
          <div class="st-big">${esc(s.stubBig)}</div>
          <div class="st-bot">${esc(s.stubBot)}</div>
        </div>
      </div>`
}, /* ---------- G4 · Wordmark lockup ---------- */
{
  id: 'g-lockup',
  name: 'Wordmark lockup',
  platform: 'Graphic',
  format: '16:9',
  aspect: '16 / 9',
  graphic: true,
  modes: ['paper', 'sun', 'ink', 'black'],
  fields: [{
    key: 'word',
    label: 'Wordmark (/ = line)',
    value: 'NO MAD / CORNER',
    big: true
  }, {
    key: 'tag',
    label: 'Tagline',
    value: 'AROUND THE WORLD · UNA MISMA HISTORIA'
  }, {
    key: 'layout',
    label: 'Layout: h or stack',
    value: 'h'
  }],
  render: s => `
      <div class="t-g-lockup mode-${s.mode} lay-${(s.layout || 'h').trim().toLowerCase() === 'stack' ? 'stack' : 'h'}">
        <div class="lock">
          <img src="${LOGO}" alt=""/>
          <div class="txt">
            <div class="wm">${lines(s.word)}</div>
            <div class="tg">${esc(s.tag)}</div>
          </div>
        </div>
      </div>`
}, /* ---------- G5 · Chips & labels ---------- */
{
  id: 'g-chips',
  name: 'Chips & labels',
  platform: 'Graphic',
  format: '16:9',
  aspect: '16 / 9',
  graphic: true,
  modes: ['paper', 'sun', 'ink'],
  fields: [{
    key: 'title',
    label: 'Header (* = accent)',
    value: 'Category *chips*',
    big: true
  }, {
    key: 'c1',
    label: 'Chip 1',
    value: 'ESSAY'
  }, {
    key: 'c2',
    label: 'Chip 2',
    value: 'DOCUMENTARY'
  }, {
    key: 'c3',
    label: 'Chip 3',
    value: 'PHOTOGRAPHY'
  }, {
    key: 'c4',
    label: 'Chip 4',
    value: 'GUIDE'
  }, {
    key: 'c5',
    label: 'Chip 5',
    value: 'RECIPE'
  }, {
    key: 'c6',
    label: 'Chip 6',
    value: 'MARKET'
  }],
  render: s => `
      <div class="t-g-chips mode-${s.mode}">
        <div class="hd">${emph(s.title)}</div>
        <div class="chips">
          <span class="c fill">${esc(s.c1)}</span>
          <span class="c">${esc(s.c2)}</span>
          <span class="c fill alt">${esc(s.c3)}</span>
          <span class="c">${esc(s.c4)}</span>
          <span class="c fill">${esc(s.c5)}</span>
          <span class="c">${esc(s.c6)}</span>
        </div>
        <div class="rule"></div>
        <div class="foot"><img src="${LOGO}" alt=""/><span>NO MAD CORNER · LABEL SYSTEM</span></div>
      </div>`
}, /* ---------- G6 · Quote plate ---------- */
{
  id: 'g-plate',
  name: 'Quote plate',
  platform: 'Graphic',
  format: '4:5',
  aspect: '4 / 5',
  graphic: true,
  modes: ['sun', 'paper', 'ink', 'black'],
  fields: [{
    key: 'num',
    label: 'Number',
    value: 'N°14'
  }, {
    key: 'quote',
    label: 'Quote (* = accent, / = line)',
    value: 'Food is never / *just* food.',
    big: true
  }, {
    key: 'attr',
    label: 'Attribution',
    value: 'J.C. TAME · FOUNDER'
  }],
  render: s => `
      <div class="t-g-plate mode-${s.mode}">
        <div class="top"><span class="num">${esc(s.num)}</span><img src="${LOGO}" alt=""/></div>
        <div class="q">${emph(s.quote)}</div>
        <div class="attr"><span class="line"></span><span>${esc(s.attr)}</span></div>
      </div>`
}];
window.NMC_TEMPLATES = TEMPLATES;
window.NMC_PHOTOS = PHOTOS;
window.NMC_MODE_LABELS = MODE_LABELS;
})(); } catch (e) { __ds_ns.__errors.push({ path: "studio/templates.js", error: String((e && e.message) || e) }); }

__ds_ns.CityCard = __ds_scope.CityCard;

__ds_ns.Dispatch = __ds_scope.Dispatch;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.Header = __ds_scope.Header;

__ds_ns.Hero = __ds_scope.Hero;

__ds_ns.Stamp = __ds_scope.Stamp;

__ds_ns.Ticket = __ds_scope.Ticket;

})();
