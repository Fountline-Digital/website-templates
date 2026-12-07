// Reads window.SITE_CONFIG (config.js) and fills in the page.
// No dependencies. All text is set with textContent, so config values cannot inject HTML.
//
// Markup hooks used in the HTML:
//   data-text="path"          sets text from config (e.g. "business.name")
//   data-href="path"          sets a link from config
//   data-src="path"           sets an image; data-alt="path" sets its alt text. Hidden when empty.
//   data-cta="path"           a button from { label, href }. Hidden when missing.
//   data-list="path"          repeats the <template> inside it once per item in an array
//     data-field="key"        inside a list item: text from that item ("." = the item itself)
//     data-field-href="key"   inside a list item: link from that item
//     data-field-src="key"    inside a list item: image (data-field-alt="key" for alt text)
//     data-field-id="key"     inside a list item: sets an id (for #links) from that item
//     data-list-field="key"   inside a list item: a nested list
//   data-hide-empty="path"    hides the element when that config value is empty
//   data-options="path"       fills a <select>; data-options-key picks the label field,
//                             data-options-extra adds a last option (e.g. "Something else")
(function () {
  var c = window.SITE_CONFIG;
  if (!c) { return; }
  var doc = document;

  function get(obj, path) {
    if (path === ".") { return obj; }
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
  }
  function isEmpty(v) {
    return v == null || v === "" || (Array.isArray(v) && v.length === 0);
  }
  function el(tag, cls, text) {
    var n = doc.createElement(tag);
    if (cls) { n.className = cls; }
    if (text != null) { n.textContent = text; }
    return n;
  }
  function clear(n) { while (n && n.firstChild) { n.removeChild(n.firstChild); } }
  function setMeta(selector, attr, value) {
    var m = doc.querySelector(selector);
    if (m && value) { m.setAttribute(attr, value); }
  }
  // Only allow safe link targets from config.
  function safeHref(h) {
    return /^(https?:|tel:|mailto:|#|\/|[a-z0-9_.\-\/#?=&]+$)/i.test(h || "") ? h : "#";
  }
  // Every element in a node (including the node itself), skipping <template> contents.
  function all(root, selector) {
    var out = [];
    if (root.nodeType === 1 && root.matches(selector)) { out.push(root); }
    root.querySelectorAll(selector).forEach(function (n) { out.push(n); });
    return out;
  }

  // 0. Derived values, so the HTML can bind to them
  var b = c.business = c.business || {};
  var ad = b.address || {};
  b.addressLine = [ad.street, ad.city, ((ad.state || "") + " " + (ad.zip || "")).trim()].filter(Boolean).join(", ");
  if (!b.mapUrl && b.addressLine) { b.mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(b.name + " " + b.addressLine); }
  if (b.email && !b.emailHref) { b.emailHref = "mailto:" + b.email; }
  c.year = String(new Date().getFullYear());

  // 1. Theme colors
  var t = c.theme || {};
  var root = doc.documentElement.style;
  var vars = { background: "--bg", surface: "--surface", text: "--text", muted: "--muted", accent: "--accent", accentText: "--accent-text", border: "--border" };
  Object.keys(vars).forEach(function (k) { if (t[k]) { root.setProperty(vars[k], t[k]); } });
  if (t.background) { setMeta('meta[name="theme-color"]', "content", t.background); }

  // 2. Bindings. "data" is the config (page level) or one list item.
  function bind(node, data, prefix) {
    var p = prefix || "";
    all(node, "[data-" + p + "text]").forEach(function (n) {
      var v = get(data, n.getAttribute("data-" + p + "text"));
      if (!isEmpty(v)) { n.textContent = v; } else if (n.hasAttribute("data-optional")) { n.hidden = true; }
    });
    all(node, "[data-" + p + "href]").forEach(function (n) {
      var v = get(data, n.getAttribute("data-" + p + "href"));
      if (v) { n.setAttribute("href", safeHref(v)); } else if (n.hasAttribute("data-optional")) { n.hidden = true; }
    });
    all(node, "[data-" + p + "src]").forEach(function (n) {
      var v = get(data, n.getAttribute("data-" + p + "src"));
      var altKey = n.getAttribute("data-" + p + "alt");
      if (v) {
        n.setAttribute("src", v);
        n.setAttribute("alt", (altKey && get(data, altKey)) || "");
        n.hidden = false;
      } else { n.hidden = true; }
    });
  }
  // The page-level bindings use data-text/href/src; list items use data-field/-href/-src.
  function bindItem(node, item) {
    all(node, "[data-field]").forEach(function (n) {
      var v = get(item, n.getAttribute("data-field"));
      if (!isEmpty(v)) { n.textContent = v; } else { n.hidden = true; }
    });
    all(node, "[data-field-href]").forEach(function (n) {
      var v = get(item, n.getAttribute("data-field-href"));
      if (v) { n.setAttribute("href", safeHref(v)); } else if (n.tagName === "A") { n.removeAttribute("href"); n.hidden = n.hasAttribute("data-optional"); }
    });
    all(node, "[data-field-src]").forEach(function (n) {
      var v = get(item, n.getAttribute("data-field-src"));
      var altKey = n.getAttribute("data-field-alt");
      if (v) { n.setAttribute("src", v); n.setAttribute("alt", (altKey && get(item, altKey)) || ""); } else { n.hidden = true; }
    });
    all(node, "[data-field-id]").forEach(function (n) {
      var v = get(item, n.getAttribute("data-field-id"));
      if (v) { n.id = String(v).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
    });
    all(node, "[data-list-field]").forEach(function (n) {
      fill(n, get(item, n.getAttribute("data-list-field")));
    });
  }
  function fill(container, items) {
    var tpl = container.querySelector(":scope > template");
    if (!tpl) { return; }
    Array.prototype.slice.call(container.childNodes).forEach(function (ch) { if (ch !== tpl) { container.removeChild(ch); } });
    (items || []).forEach(function (item) {
      var frag = tpl.content.cloneNode(true);
      Array.prototype.slice.call(frag.children).forEach(function (child) { bindItem(child, item); });
      container.appendChild(frag);
    });
  }

  // Lists first (their templates are inert), then page-level text.
  doc.querySelectorAll("[data-list]").forEach(function (n) { fill(n, get(c, n.getAttribute("data-list"))); });
  bind(doc.body, c);
  doc.querySelectorAll("[data-cta]").forEach(function (n) {
    var v = get(c, n.getAttribute("data-cta"));
    if (v && v.label) { n.textContent = v.label; n.setAttribute("href", safeHref(v.href)); } else { n.hidden = true; }
  });
  doc.querySelectorAll("[data-hide-empty]").forEach(function (n) {
    if (isEmpty(get(c, n.getAttribute("data-hide-empty")))) {
      n.hidden = true;
      if (n.id) {
        doc.querySelectorAll('a[href="#' + n.id + '"]').forEach(function (a) { a.hidden = true; });
      }
    }
  });
  doc.querySelectorAll("select[data-options]").forEach(function (sel) {
    var key = sel.getAttribute("data-options-key");
    var extra = sel.getAttribute("data-options-extra");
    var names = (get(c, sel.getAttribute("data-options")) || []).map(function (o) { return key ? o[key] : o; });
    if (extra) { names.push(extra); }
    if (!names.length) { return; }
    clear(sel);
    names.forEach(function (name) {
      var o = el("option", null, name);
      o.value = name;
      sel.appendChild(o);
    });
  });

  // 3. Head / SEO. A page can set <body data-page="menu"> and config seo.pages.menu = { title, description }.
  var seo = c.seo || {};
  var pageKey = doc.body.getAttribute("data-page");
  var pageSeo = (pageKey && seo.pages && seo.pages[pageKey]) || {};
  var title = pageSeo.title || (pageKey && pageKey !== "home" ? null : seo.title);
  var desc = pageSeo.description || seo.description;
  if (title) { doc.title = title; setMeta('meta[property="og:title"]', "content", title); }
  setMeta('meta[name="description"]', "content", desc);
  setMeta('meta[property="og:description"]', "content", desc);
  setMeta('meta[property="og:image"]', "content", seo.ogImage);

  // 4. Navigation: mark the current page, and the mobile menu button
  var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  doc.querySelectorAll(".nav a[href]").forEach(function (a) {
    var target = (a.getAttribute("href") || "").split("#")[0].toLowerCase();
    if (target && target === here) { a.setAttribute("aria-current", "page"); }
  });
  var toggle = doc.getElementById("nav-toggle");
  var nav = doc.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { toggle.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); }
    });
  }

  // 5. Structured data for Google, on pages with <body data-ld>. Reviews are not included on purpose.
  if (doc.body.hasAttribute("data-ld") && seo.businessType) {
    var ld = {
      "@context": "https://schema.org",
      "@type": seo.businessType,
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
      }
    };
    if (seo.ogImage) { ld.image = seo.ogImage; }
    if (b.serviceArea && b.serviceArea.length) {
      ld.areaServed = b.serviceArea.map(function (n) { return { "@type": "City", name: n }; });
    }
    if (seo.extra) { Object.keys(seo.extra).forEach(function (k) { ld[k] = seo.extra[k]; }); }
    var s = doc.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(ld);
    doc.head.appendChild(s);
  }
})();
