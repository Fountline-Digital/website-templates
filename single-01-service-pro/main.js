// Reads window.SITE_CONFIG (config.js) and fills in the page.
// No dependencies. All text is set with textContent, so config values cannot inject HTML.
(function () {
  var c = window.SITE_CONFIG;
  if (!c) { return; }
  var doc = document;

  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, c);
  }
  function el(tag, cls, text) {
    var n = doc.createElement(tag);
    if (cls) { n.className = cls; }
    if (text != null) { n.textContent = text; }
    return n;
  }
  function byId(id) { return doc.getElementById(id); }
  function clear(n) { while (n && n.firstChild) { n.removeChild(n.firstChild); } }
  function setMeta(selector, attr, value) {
    var m = doc.querySelector(selector);
    if (m && value) { m.setAttribute(attr, value); }
  }
  // Only allow safe link targets from config.
  function safeHref(h) {
    return /^(https?:|tel:|mailto:|#|\/|[a-z0-9_.\-\/]+$)/i.test(h || "") ? h : "#";
  }

  // 1. Theme colors
  var t = c.theme || {};
  var root = doc.documentElement.style;
  var vars = { background: "--bg", surface: "--surface", text: "--text", muted: "--muted", accent: "--accent", accentText: "--accent-text" };
  Object.keys(vars).forEach(function (k) { if (t[k]) { root.setProperty(vars[k], t[k]); } });
  if (t.background) { setMeta('meta[name="theme-color"]', "content", t.background); }

  // 2. Simple bindings
  doc.querySelectorAll("[data-text]").forEach(function (n) {
    var v = get(n.getAttribute("data-text"));
    if (v != null) { n.textContent = v; }
    if (n.classList.contains("eyebrow") && !v) { n.hidden = true; }
  });
  doc.querySelectorAll("[data-href]").forEach(function (n) {
    var v = get(n.getAttribute("data-href"));
    if (v) { n.setAttribute("href", safeHref(v)); }
  });

  // 3. Head / SEO
  var seo = c.seo || {};
  if (seo.title) {
    doc.title = seo.title;
    setMeta('meta[property="og:title"]', "content", seo.title);
  }
  setMeta('meta[name="description"]', "content", seo.description);
  setMeta('meta[property="og:description"]', "content", seo.description);
  setMeta('meta[property="og:image"]', "content", seo.ogImage);

  // 4. Images
  var a = c.assets || {};
  var logo = byId("logo");
  if (logo && a.logo) { logo.src = a.logo; logo.alt = a.logoAlt || ""; logo.hidden = false; }
  var hero = byId("hero-image");
  if (hero && a.heroImage) { hero.src = a.heroImage; hero.alt = a.heroImageAlt || ""; hero.hidden = false; }

  // 5. Hero buttons
  var h = c.hero || {};
  [["cta-primary", h.primaryCta], ["cta-secondary", h.secondaryCta]].forEach(function (p) {
    var n = byId(p[0]);
    if (!n) { return; }
    if (p[1] && p[1].label) { n.textContent = p[1].label; n.setAttribute("href", safeHref(p[1].href)); } else { n.hidden = true; }
  });

  // 6. Services + contact select
  var services = c.services || [];
  var sl = byId("services-list");
  if (sl) {
    clear(sl);
    services.forEach(function (s) {
      var li = el("li", "card");
      li.appendChild(el("h3", null, s.title));
      li.appendChild(el("p", null, s.text));
      sl.appendChild(li);
    });
  }
  var sel = byId("f-service");
  if (sel) {
    clear(sel);
    services.map(function (s) { return s.title; }).concat(["Something else"]).forEach(function (name) {
      var o = el("option", null, name);
      o.value = name;
      sel.appendChild(o);
    });
  }

  // 7. About
  var ab = byId("about-body");
  if (ab && c.about) {
    clear(ab);
    (c.about.paragraphs || []).forEach(function (p) { ab.appendChild(el("p", null, p)); });
  }

  // 8. Reviews (hide the section if there are none)
  var reviews = c.reviews || [];
  var rl = byId("reviews-list");
  if (rl) {
    clear(rl);
    reviews.forEach(function (r) {
      var bq = el("blockquote", "card");
      bq.appendChild(el("p", null, "\u201C" + r.quote + "\u201D"));
      bq.appendChild(el("footer", null, "\u2014 " + r.name + (r.town ? ", " + r.town : "")));
      rl.appendChild(bq);
    });
    if (!reviews.length) {
      byId("reviews").hidden = true;
      var rn = doc.querySelector('.nav a[href="#reviews"]');
      if (rn) { rn.hidden = true; }
    }
  }

  // 9. Service area + hours
  var b = c.business || {};
  var al = byId("area-list");
  if (al) {
    clear(al);
    (b.serviceArea || []).forEach(function (town) { al.appendChild(el("li", null, town)); });
  }
  var hl = byId("hours-list");
  if (hl) {
    clear(hl);
    (b.hours || []).forEach(function (r) {
      hl.appendChild(el("dt", null, r.days));
      hl.appendChild(el("dd", null, r.time));
    });
  }

  // 10. Footer
  var ad = b.address || {};
  var fa = byId("footer-address");
  if (fa) { fa.textContent = [ad.street, ad.city, (ad.state || "") + " " + (ad.zip || "")].filter(Boolean).join(", "); }
  var fe = byId("footer-email");
  if (fe && b.email) { fe.textContent = b.email; fe.setAttribute("href", "mailto:" + b.email); }
  var fl = byId("footer-license");
  if (fl && b.license) { fl.textContent = b.license + " \u00B7 "; }
  var yr = byId("year");
  if (yr) { yr.textContent = new Date().getFullYear(); }

  // 11. Local business structured data (reviews are not included on purpose)
  if (byId("contact")) {
    var ld = {
      "@context": "https://schema.org",
      "@type": seo.businessType || "LocalBusiness",
      name: b.name,
      url: seo.url,
      telephone: b.phone,
      email: b.email,
      description: seo.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: ad.street,
        addressLocality: ad.city,
        addressRegion: ad.state,
        postalCode: ad.zip,
        addressCountry: "US"
      },
      areaServed: (b.serviceArea || []).map(function (n) { return { "@type": "City", name: n }; })
    };
    if (seo.ogImage) { ld.image = seo.ogImage; }
    var s = doc.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(ld);
    doc.head.appendChild(s);
  }
})();
