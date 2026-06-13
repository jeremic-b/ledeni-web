# Ledomanija — _Ludilo od leda_

Landing site for **Ledomanija**, ice delivery taking over Novi Beograd.
Campaign: _Leto stiže / Summer is coming_.

**Live preview:** https://jeremic-b.github.io/ledeni-web/

Trilingual (Latinica · Ћирилица · English — Latin default), phone-first contact,
a 3D refractive ice-cube hero (Three.js) and GSAP + Lenis scroll motion.
Pure static site — no build step.

## Local preview

Open `index.html` directly, or serve the folder:

```bash
npx http-server . -p 4321
```

## Structure

```
index.html        markup + content (data-i18n hooks)
css/style.css     glacial-luxe design system
js/i18n.js        SR / Ћир / EN dictionary + live toggle
js/main.js        Lenis, GSAP/ScrollTrigger, takeover map, contact form
js/ice.js         Three.js ice-cube hero
```

## Before launch

- Phone number `064-000 000` (and the `tel:` / Viber / WhatsApp links) and the
  prices are **placeholders** — replace with real values.
- Contact: info@ledomanija.rs
