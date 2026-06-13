/* =========================================================
   LEDOMANIJA — i18n  (SR primary, EN toggle)
   Live string swap, no reload. Serbian is canonical.
   ========================================================= */
(function () {
  const DICT = {
    sr: {
      "loader.word": "LEDOMANIJA",

      "nav.akcija": "Akcija",
      "nav.zasto": "Zašto mi",
      "nav.pokrivenost": "Pokrivenost",
      "nav.proizvodi": "Proizvodi",
      "nav.cta": "Poruči led",

      "topbar.label": "AKCIJA · LETO STIŽE",
      "topbar.in": "Leto stiže za",
      "cd.d": "d", "cd.h": "h", "cd.m": "m", "cd.s": "s",

      "hero.eyebrow": '<span class="dotline" aria-hidden="true"></span>NOVI BEOGRAD · NAJJEFTINIJI LED',
      "hero.t1": "Ludilo",
      "hero.t2": "od leda",
      "hero.sub": "Najjeftiniji led na Novom Beogradu. Bez konkurencije. Dostavljamo blok po blok.",
      "hero.cta1": "Poruči led",
      "hero.cta2": "Pogledaj akciju",
      "hero.s1": "jeftinije od proseka",
      "hero.s2": "prosečna dostava",
      "hero.s3": "blokova pokriveno",
      "hero.scroll": "Skroluj",

      "mq.summer": "Leto stiže",
      "mq.cheapest": "Najjeftiniji led",

      "camp.eyebrow": "01 — Akcija",
      "camp.t1": "Leto",
      "camp.t2": "stiže",
      "camp.lead": "Temperature rastu. Naše cene padaju. Pokrećemo najveću letnju akciju na Novom Beogradu — led po ceni koja se ne odbija.",
      "camp.p1": "Fiksne akcijske cene celog leta — bez skrivenih troškova.",
      "camp.p2": "Besplatna dostava na Novom Beogradu iznad 10 kg.",
      "camp.p3": "Količinski popusti za kafiće, restorane i žurke.",
      "camp.heat": "Toplotni talas",

      "why.eyebrow": "02 — Zašto mi",
      "why.title": "Najjeftiniji led. Tačka.",
      "why.note": "Ne prodajemo priču. Prodajemo led — po ceni koju niko na Novom Beogradu ne može da prati.",
      "why.c1t": "Cena bez premca",
      "why.c1d": "Do 40% ispod tržišnog proseka. Garantovano najniža cena leda na Novom Beogradu.",
      "why.c2t": "Rođeni na Novom Beogradu",
      "why.c2d": "Lokalni smo. Znamo svaki blok, svaki kafić i svaku žurku — i stižemo brže od svih.",
      "why.c3t": "Dostava za 20 minuta",
      "why.c3d": "Svež led na tvojim vratima dok je još savršeno hladan. Prosečno 20 minuta po bloku.",

      "compare.eyebrow": "Cena · din/kg",
      "compare.title": "Uporedi i sam.",
      "compare.market": "Tržišni prosek",
      "compare.foot": "* Prosečna maloprodajna cena kockica leda, Novi Beograd, leto 2026.",

      "cov.eyebrow": "03 — Pokrivenost",
      "cov.title": "Preuzimamo Novi Beograd",
      "cov.note": "Blok po blok. Pomeri kursor preko mreže — svaki upaljeni blok je već u dometu naše dostave.",
      "cov.blocks": "pokrivenih blokova",
      "cov.readout": "Pokrivenost",
      "cov.l1": "Aktivna dostava",
      "cov.l2": "Ledomanija hub",
      "cov.hint": "Pređi preko bloka za detalje.",
      "cov.hub": "Ledomanija hub · centrala dostave",
      "cov.active": "Aktivna dostava · ~20 min",

      "prod.eyebrow": "04 — Proizvodi",
      "prod.title": "Izaberi svoj led",
      "prod.note": "Količinski popusti za kafiće, restorane i događaje. Pitaj nas za ponudu.",
      "prod.from": "od",
      "prod.unit": "din/kg",
      "prod.t1": "Kockice leda", "prod.t1tag": "Najtraženije",
      "prod.d1": "Kristalno bistre kockice za pića, kafiće i restorane.",
      "prod.t2": "Drobljeni led", "prod.t2tag": "Za koktele",
      "prod.d2": "Sitno drobljen za koktele, frapee i izloge ribarnica.",
      "prod.t3": "Blokovi leda", "prod.t3tag": "Najpovoljnije",
      "prod.d3": "Veliki blokovi za transport, ribarnice i dugo hlađenje.",
      "prod.t4": "Suvi led", "prod.t4tag": "Za događaje",
      "prod.d4": "Dimni efekti, hlađenje i transport. Dostupno na poziv.",

      "cta.call": "Pozovi",
      "cta.callnow": "Pozovi",
      "order.eyebrow": "05 — Poruči",
      "order.title": "Led je na jedan poziv",
      "order.lead": "Bez formulara i čekanja. Pozovi ili piši na Viber/WhatsApp — led stiže na tvoj blok za ~20 minuta.",
      "order.callnow": "Pozovi odmah",
      "order.formtitle": "Ili pošalji detalje porudžbine",
      "order.hours": "Svaki dan, 07—23h · Novi Beograd",
      "order.name": "Ime", "order.name_ph": "Tvoje ime",
      "order.phone": "Telefon", "order.phone_ph": "06x xxx xxxx",
      "order.block": "Blok / adresa", "order.block_ph": "npr. Blok 45",
      "order.prod": "Proizvod",
      "order.qty": "Količina (kg)",
      "order.msg": "Poruka", "order.msg_ph": "Vreme dostave, posebne želje…",
      "order.submit": "Pošalji upit",
      "order.fine": "Otvara mejl sa popunjenom porudžbinom.",
      "order.toast": "Otvaramo tvoj mejl klijent…",
      "order.invalid": "Popuni ime i telefon.",

      "footer.big": "Ludilo od leda",
      "footer.tag": "Najjeftiniji led na Novom Beogradu. Dostava blok po blok.",
      "footer.nav": "Navigacija",
      "footer.contact": "Kontakt",
      "footer.area": "Novi Beograd · 07—23h",
      "footer.rights": "Sva prava zadržana.",
      "footer.made": "Dizajnirano na ledu. ❄"
    },

    en: {
      "loader.word": "LEDOMANIJA",

      "nav.akcija": "Campaign",
      "nav.zasto": "Why us",
      "nav.pokrivenost": "Coverage",
      "nav.proizvodi": "Products",
      "nav.cta": "Order ice",

      "topbar.label": "CAMPAIGN · SUMMER IS COMING",
      "topbar.in": "Summer comes in",
      "cd.d": "d", "cd.h": "h", "cd.m": "m", "cd.s": "s",

      "hero.eyebrow": '<span class="dotline" aria-hidden="true"></span>NEW BELGRADE · CHEAPEST ICE',
      "hero.t1": "Ice",
      "hero.t2": "madness",
      "hero.sub": "The most affordable ice in New Belgrade. No competition. Delivered block by block.",
      "hero.cta1": "Order ice",
      "hero.cta2": "See the campaign",
      "hero.s1": "below market average",
      "hero.s2": "average delivery",
      "hero.s3": "blocks covered",
      "hero.scroll": "Scroll",

      "mq.summer": "Summer is coming",
      "mq.cheapest": "Cheapest ice",

      "camp.eyebrow": "01 — Campaign",
      "camp.t1": "Summer",
      "camp.t2": "is coming",
      "camp.lead": "Temperatures rising. Our prices falling. We're launching New Belgrade's biggest summer campaign — ice at a price you can't refuse.",
      "camp.p1": "Fixed promo prices all summer — no hidden costs.",
      "camp.p2": "Free delivery across New Belgrade over 10 kg.",
      "camp.p3": "Bulk discounts for cafés, restaurants and parties.",
      "camp.heat": "Heatwave",

      "why.eyebrow": "02 — Why us",
      "why.title": "The cheapest ice. Period.",
      "why.note": "We don't sell stories. We sell ice — at a price no one in New Belgrade can match.",
      "why.c1t": "Unbeatable price",
      "why.c1d": "Up to 40% below the market average. Guaranteed lowest ice price in New Belgrade.",
      "why.c2t": "Born in New Belgrade",
      "why.c2d": "We're local. We know every block, every café and every party — and we arrive faster than anyone.",
      "why.c3t": "Delivered in 20 minutes",
      "why.c3d": "Fresh ice at your door while it's still perfectly cold. 20 minutes per block on average.",

      "compare.eyebrow": "Price · RSD/kg",
      "compare.title": "Compare for yourself.",
      "compare.market": "Market average",
      "compare.foot": "* Average retail price of ice cubes, New Belgrade, summer 2026.",

      "cov.eyebrow": "03 — Coverage",
      "cov.title": "Taking over New Belgrade",
      "cov.note": "Block by block. Move your cursor across the grid — every lit block is already within our delivery range.",
      "cov.blocks": "blocks covered",
      "cov.readout": "Coverage",
      "cov.l1": "Active delivery",
      "cov.l2": "Ledomanija hub",
      "cov.hint": "Hover a block for details.",
      "cov.hub": "Ledomanija hub · delivery HQ",
      "cov.active": "Active delivery · ~20 min",

      "prod.eyebrow": "04 — Products",
      "prod.title": "Pick your ice",
      "prod.note": "Bulk discounts for cafés, restaurants and events. Ask us for a quote.",
      "prod.from": "from",
      "prod.unit": "RSD/kg",
      "prod.t1": "Ice cubes", "prod.t1tag": "Most wanted",
      "prod.d1": "Crystal-clear cubes for drinks, cafés and restaurants.",
      "prod.t2": "Crushed ice", "prod.t2tag": "For cocktails",
      "prod.d2": "Finely crushed for cocktails, frappés and fishmonger displays.",
      "prod.t3": "Ice blocks", "prod.t3tag": "Best value",
      "prod.d3": "Large blocks for transport, fishmongers and long cooling.",
      "prod.t4": "Dry ice", "prod.t4tag": "For events",
      "prod.d4": "Smoke effects, cooling and transport. Available on call.",

      "cta.call": "Call",
      "cta.callnow": "Call",
      "order.eyebrow": "05 — Order",
      "order.title": "Ice is one call away",
      "order.lead": "No forms, no waiting. Call or message us on Viber/WhatsApp — ice reaches your block in ~20 minutes.",
      "order.callnow": "Call now",
      "order.formtitle": "Or send your order details",
      "order.hours": "Every day, 07—23h · New Belgrade",
      "order.name": "Name", "order.name_ph": "Your name",
      "order.phone": "Phone", "order.phone_ph": "+381 6x xxx xxxx",
      "order.block": "Block / address", "order.block_ph": "e.g. Block 45",
      "order.prod": "Product",
      "order.qty": "Quantity (kg)",
      "order.msg": "Note", "order.msg_ph": "Delivery time, special requests…",
      "order.submit": "Send inquiry",
      "order.fine": "Opens an email with your order pre-filled.",
      "order.toast": "Opening your email client…",
      "order.invalid": "Please fill in name and phone.",

      "footer.big": "Ludilo od leda",
      "footer.tag": "The most affordable ice in New Belgrade. Delivered block by block.",
      "footer.nav": "Navigation",
      "footer.contact": "Contact",
      "footer.area": "New Belgrade · 07—23h",
      "footer.rights": "All rights reserved.",
      "footer.made": "Designed on ice. ❄"
    },

    cir: {
      "loader.word": "ЛЕДОМАНИЈА",

      "nav.akcija": "Акција",
      "nav.zasto": "Зашто ми",
      "nav.pokrivenost": "Покривеност",
      "nav.proizvodi": "Производи",
      "nav.cta": "Поручи лед",

      "topbar.label": "АКЦИЈА · ЛЕТО СТИЖЕ",
      "topbar.in": "Лето стиже за",
      "cd.d": "д", "cd.h": "ч", "cd.m": "м", "cd.s": "с",

      "hero.eyebrow": '<span class="dotline" aria-hidden="true"></span>НОВИ БЕОГРАД · НАЈЈЕФТИНИЈИ ЛЕД',
      "hero.t1": "Лудило",
      "hero.t2": "од леда",
      "hero.sub": "Најјефтинији лед на Новом Београду. Без конкуренције. Достављамо блок по блок.",
      "hero.cta1": "Поручи лед",
      "hero.cta2": "Погледај акцију",
      "hero.s1": "јефтиније од просека",
      "hero.s2": "просечна достава",
      "hero.s3": "блокова покривено",
      "hero.scroll": "Скролуј",

      "mq.summer": "Лето стиже",
      "mq.cheapest": "Најјефтинији лед",

      "camp.eyebrow": "01 — Акција",
      "camp.t1": "Лето",
      "camp.t2": "стиже",
      "camp.lead": "Температуре расту. Наше цене падају. Покрећемо највећу летњу акцију на Новом Београду — лед по цени која се не одбија.",
      "camp.p1": "Фиксне акцијске цене целог лета — без скривених трошкова.",
      "camp.p2": "Бесплатна достава на Новом Београду изнад 10 kg.",
      "camp.p3": "Количински попусти за кафиће, ресторане и журке.",
      "camp.heat": "Топлотни талас",

      "why.eyebrow": "02 — Зашто ми",
      "why.title": "Најјефтинији лед. Тачка.",
      "why.note": "Не продајемо причу. Продајемо лед — по цени коју нико на Новом Београду не може да прати.",
      "why.c1t": "Цена без премца",
      "why.c1d": "До 40% испод тржишног просека. Гарантовано најнижа цена леда на Новом Београду.",
      "why.c2t": "Рођени на Новом Београду",
      "why.c2d": "Локални смо. Знамо сваки блок, сваки кафић и сваку журку — и стижемо брже од свих.",
      "why.c3t": "Достава за 20 минута",
      "why.c3d": "Свеж лед на твојим вратима док је још савршено хладан. Просечно 20 минута по блоку.",

      "compare.eyebrow": "Цена · дин/kg",
      "compare.title": "Упореди и сам.",
      "compare.market": "Тржишни просек",
      "compare.foot": "* Просечна малопродајна цена коцкица леда, Нови Београд, лето 2026.",

      "cov.eyebrow": "03 — Покривеност",
      "cov.title": "Преузимамо Нови Београд",
      "cov.note": "Блок по блок. Помери курсор преко мреже — сваки упаљени блок је већ у домету наше доставе.",
      "cov.blocks": "покривених блокова",
      "cov.readout": "Покривеност",
      "cov.l1": "Активна достава",
      "cov.l2": "Ледоманија хаб",
      "cov.hint": "Пређи преко блока за детаље.",
      "cov.hub": "Ледоманија хаб · централа доставе",
      "cov.active": "Активна достава · ~20 мин",

      "prod.eyebrow": "04 — Производи",
      "prod.title": "Изабери свој лед",
      "prod.note": "Количински попусти за кафиће, ресторане и догађаје. Питај нас за понуду.",
      "prod.from": "од",
      "prod.unit": "дин/kg",
      "prod.t1": "Коцкице леда", "prod.t1tag": "Најтраженије",
      "prod.d1": "Кристално бистре коцкице за пића, кафиће и ресторане.",
      "prod.t2": "Дробљени лед", "prod.t2tag": "За коктеле",
      "prod.d2": "Ситно дробљен за коктеле, фрапее и излоге рибарница.",
      "prod.t3": "Блокови леда", "prod.t3tag": "Најповољније",
      "prod.d3": "Велики блокови за транспорт, рибарнице и дуго хлађење.",
      "prod.t4": "Суви лед", "prod.t4tag": "За догађаје",
      "prod.d4": "Димни ефекти, хлађење и транспорт. Доступно на позив.",

      "cta.call": "Позови",
      "cta.callnow": "Позови",
      "order.eyebrow": "05 — Поручи",
      "order.title": "Лед је на један позив",
      "order.lead": "Без формулара и чекања. Позови или пиши на Viber/WhatsApp — лед стиже на твој блок за ~20 минута.",
      "order.callnow": "Позови одмах",
      "order.formtitle": "Или пошаљи детаље поруџбине",
      "order.hours": "Сваки дан, 07—23ч · Нови Београд",
      "order.name": "Име", "order.name_ph": "Твоје име",
      "order.phone": "Телефон", "order.phone_ph": "06x xxx xxxx",
      "order.block": "Блок / адреса", "order.block_ph": "нпр. Блок 45",
      "order.prod": "Производ",
      "order.qty": "Количина (kg)",
      "order.msg": "Порука", "order.msg_ph": "Време доставе, посебне жеље…",
      "order.submit": "Пошаљи упит",
      "order.fine": "Отвара мејл са попуњеном поруџбином.",
      "order.toast": "Отварамо твој мејл клијент…",
      "order.invalid": "Попуни име и телефон.",

      "footer.big": "Лудило од леда",
      "footer.tag": "Најјефтинији лед на Новом Београду. Достава блок по блок.",
      "footer.nav": "Навигација",
      "footer.contact": "Контакт",
      "footer.area": "Нови Београд · 07—23ч",
      "footer.rights": "Сва права задржана.",
      "footer.made": "Дизајнирано на леду. ❄"
    }
  };

  let current = "sr";

  function t(key) {
    return (DICT[current] && DICT[current][key]) ?? (DICT.sr[key] ?? key);
  }

  const HTMLLANG = { sr: "sr-Latn", cir: "sr-Cyrl", en: "en" };

  function apply(lang) {
    current = DICT[lang] ? lang : "sr";
    document.documentElement.setAttribute("lang", HTMLLANG[current] || current);
    document.documentElement.setAttribute("data-lang", current);

    // text / html content
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = t(el.getAttribute("data-i18n"));
      if (v != null) el.innerHTML = v;
    });

    // attributes:  data-i18n-attr="placeholder:order.name_ph"  (supports multiple, comma-separated)
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.getAttribute("data-i18n-attr").split(",").forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s.trim());
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });

    // toggle buttons active state
    document.querySelectorAll("[data-lang-btn]").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-lang-btn") === current);
    });

    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: current } }));
  }

  // expose
  window.LEDO_I18N = { apply, t, get lang() { return current; } };

  // wire toggle buttons
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-lang-btn]");
    if (!btn) return;
    apply(btn.getAttribute("data-lang-btn"));
    try { localStorage.setItem("ledo-lang", current); } catch (_) {}
  });

  // Serbian is the canonical default. Only an explicit saved choice overrides it.
  let initial = "sr";
  try {
    const saved = localStorage.getItem("ledo-lang");
    if (saved && DICT[saved]) initial = saved;
  } catch (_) {}

  if (document.readyState !== "loading") apply(initial);
  else document.addEventListener("DOMContentLoaded", () => apply(initial));
})();
