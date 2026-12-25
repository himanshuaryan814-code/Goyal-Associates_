"use strict";
(() => {
  const locations = [
    { id: "noida", name: "Noida", image: "6.webp", description: "Explore residential plots, independent homes, builder flats and industrial property options across Noida." },
    { id: "yamuna-expressway", name: "Yamuna Expressway", image: "hero.webp", description: "Explore land parcels and property opportunities along the Yamuna Expressway corridor." },
    { id: "noida-extension", name: "Noida Extension", image: "hero.webp", description: "Discover residential options, builder flats and homes in Noida Extension." },
    { id: "greater-noida", name: "Greater Noida", image: "7.webp", description: "Explore residential plots, industrial properties and independent homes across Greater Noida." },
    { id: "new-noida", name: "New Noida", image: "hero.webp", description: "Discuss your land and property requirements with our team for the New Noida region." },
    { id: "baghpat", name: "Baghpat", image: "5.webp", description: "Explore agricultural land parcels and other property options in the Baghpat region." },
  ];
  const categories = [
    { id: "kothis", name: "Kothis", detail: "Premium independent living", image: "2.webp" },
    { id: "built-up-houses", name: "Built-Up Houses", detail: "Homes for everyday living", image: "2.webp" },
    { id: "residential-plots", name: "Residential Plots", detail: "Build your dream home", image: "0.webp" },
    { id: "industrial-plots", name: "Industrial Plots", detail: "Space for business expansion", image: "hero.webp" },
    { id: "industrial-sheds", name: "Industrial Sheds", detail: "Flexible industrial spaces", image: "hero.webp" },
    { id: "factories", name: "Factories", detail: "Manufacturing and production facilities", image: "hero.webp" },
    { id: "builder-flats", name: "Builder Flats", detail: "Modern residential living", image: "4.webp" },
    { id: "kissan-quota-plots-5-6-7", name: "5%, 6% & 7% Kissan Quota Plots", detail: "Explore farmer quota plot options", image: "0.webp" },
    { id: "agricultural-land-parcels", name: "Agricultural Land Parcels", detail: "Land for agricultural purposes", image: "5.webp" },
  ];
  const locationsById = new Map(locations.map((location) => [location.id, location]));
  const categoriesById = new Map(categories.map((category) => [category.id, category]));
  const officialLocations = locations.map(({ id, name }) => ({ id, name }));
  const businessDescription = "Helping buyers, sellers and investors explore residential, industrial and agricultural properties since 1999.";
  let filterState = { location: "", type: "", budget: "", min: "", max: "", search: "" };

  const slugify = (value) => String(value || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const basePath = () => {
    const base = document.querySelector("base");
    return base ? new URL(base.href).pathname : "/";
  };
  const assetUrl = (file) => `${basePath()}assets/${file}`;
  const toPropertiesUrl = (values = {}) => {
    const params = new URLSearchParams();
    if (values.location) params.set("locationId", values.location);
    if (values.type) params.set("typeId", values.type);
    if (values.budget) params.set("budgetId", values.budget);
    if (values.enquiry) params.set("enquiry", values.enquiry);
    const query = params.toString();
    return `${basePath()}properties/${query ? `?${query}` : ""}`;
  };
  const toContactUrl = (values = {}) => {
    const params = new URLSearchParams();
    if (values.location) params.set("location", values.location);
    if (values.type) params.set("type", values.type);
    params.set("enquiry", "general");
    return `${basePath()}contact/?${params}#enquiry`;
  };
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const link = (text, href, className) => {
    const node = element("a", className, text);
    node.href = href;
    return node;
  };
  const updateMeta = (selector, attribute, value) => {
    let node = document.head.querySelector(selector);
    if (!node) {
      node = document.createElement("meta");
      const [key, name] = selector.match(/\[(name|property)="([^"]+)"\]/).slice(1);
      node.setAttribute(key, name);
      document.head.append(node);
    }
    node.setAttribute(attribute, value);
  };

  function pageMetadata() {
    const route = document.querySelector("#config")?.textContent;
    let routeName = "";
    try {
      routeName = route ? JSON.parse(route).route : "";
    } catch (error) {
      console.warn("Goyal Associates page metadata could not read the page route.", error);
    }
    const paths = {
      "": ["Goyal Associates | Properties & Builders in Noida", "Explore homes, residential plots, industrial properties, Kissan Quota Plots and agricultural land across Noida, Greater Noida, Yamuna Expressway and nearby areas."],
      properties: ["Properties | Goyal Associates", "Explore illustrative property examples and enquire about residential, industrial and agricultural property options across our service locations."],
      areas: ["Areas We Serve | Goyal Associates", "Explore Goyal Associates service locations: Noida, Yamuna Expressway, Noida Extension, Greater Noida, New Noida and Baghpat."],
      about: ["About Goyal Associates | Properties & Builders", "Meet Goyal Associates, a Noida-based real estate and construction company established in 1999."],
      services: ["Real Estate Services | Goyal Associates", "Explore our residential, industrial, Kissan Quota Plot and agricultural property services, plus buying, selling and construction enquiries."],
      contact: ["Contact Goyal Associates | Noida", "Contact Goyal Associates in Sector 18, Noida, to discuss property enquiries, visits, selling or construction."],
      faqs: ["FAQs | Goyal Associates", "Answers to common questions about Goyal Associates property categories, service locations and enquiries."],
    };
    const [title, description] = paths[routeName] || [`${document.title.split("|")[0].trim()} | Goyal Associates`, businessDescription];
    document.title = title;
    updateMeta('meta[name="description"]', "content", description);
    updateMeta('meta[property="og:title"]', "content", title);
    updateMeta('meta[property="og:description"]', "content", description);
    updateMeta('meta[name="robots"]', "content", routeName === "404" ? "noindex,nofollow" : "index,follow");
    const structuredData = document.querySelector('script[type="application/ld+json"]');
    if (structuredData) {
      try {
        const data = JSON.parse(structuredData.textContent);
        data.name = "GOYAL ASSOCIATES";
        data.description = "Properties & Builders. Your Trusted Real Estate Partner.";
        data.foundingDate = "1999";
        data.areaServed = officialLocations.map(({ name }) => ({ "@type": "AdministrativeArea", name }));
        structuredData.textContent = JSON.stringify(data);
      } catch (error) {
        console.warn("Goyal Associates structured data could not be updated.", error);
      }
    }
  }

  function brandLink(anchor) {
    if (!anchor || anchor.dataset.gaBrand === "true") return;
    const logo = anchor.querySelector(".logo__mark");
    anchor.replaceChildren();
    if (logo) anchor.append(logo);
    const copy = element("span", "ga-brand-copy");
    copy.append(element("strong", "", "GOYAL ASSOCIATES"), element("small", "", "Properties & Builders"));
    anchor.append(copy);
    anchor.dataset.gaBrand = "true";
    anchor.setAttribute("aria-label", "GOYAL ASSOCIATES — Properties & Builders");
  }

  function updateBranding() {
    document.querySelectorAll("header .logo, footer .logo").forEach(brandLink);
    const preloader = document.querySelector(".home-preloader__content");
    if (preloader && preloader.dataset.gaBrand !== "true") {
      const name = preloader.querySelector(".home-preloader__name");
      const rule = preloader.querySelector(".home-preloader__rule");
      if (name) name.textContent = "GOYAL ASSOCIATES";
      const subtitle = element("p", "home-preloader__subtitle", "Properties & Builders");
      if (rule) rule.before(subtitle);
      preloader.dataset.gaBrand = "true";
    }
    const footer = document.querySelector("footer .wrap");
    const description = footer?.querySelector(":scope > p:not(.ga-tagline)");
    if (description) {
      if (!footer.querySelector(".ga-tagline")) description.before(element("p", "ga-tagline", "Your Trusted Real Estate Partner"));
      if (description.textContent !== businessDescription) description.textContent = businessDescription;
    }
  }

  function addStyle() {
    if (document.getElementById("ga-business-styles")) return;
    const style = element("style");
    style.id = "ga-business-styles";
    style.textContent = `
      .ga-brand-copy{display:flex;flex-direction:column;align-items:flex-start;gap:1px;line-height:1.08;letter-spacing:0}
      .ga-brand-copy strong{font:500 19px/1.05 Newsreader,Georgia,serif;letter-spacing:-.02em}
      .ga-brand-copy small{color:inherit;font:500 11px/1.25 Manrope,Arial,sans-serif;letter-spacing:.055em;opacity:.82}
      footer .ga-brand-copy strong{font-size:17px}
      footer .ga-tagline{margin:12px 0 0;font:500 13px/1.5 Manrope,Arial,sans-serif;letter-spacing:.02em;color:#d4c39d}
      .home-preloader__subtitle{margin:5px 0 0;color:#d4c39d;font:500 12px/1.4 Manrope,Arial,sans-serif;letter-spacing:.14em}
      .home-preloader__rule{margin-top:13px}
      .ga-category-links{display:grid;grid-template-columns:1fr;gap:0}
      .ga-category-previews{position:relative;min-height:320px;overflow:hidden;border-radius:8px}
      .ga-category-preview{position:absolute;inset:0;opacity:0;transition:opacity .3s ease}
      .ga-category-preview.is-active{opacity:1}
      .ga-category-preview img{width:100%;height:100%;object-fit:cover}
      .ga-category-links .line{min-height:62px;gap:14px}
      .ga-category-links .line > span{flex:none}
      .ga-category-links .line > span:last-child{min-width:0;flex:1}
      .ga-category-links .ga-category-name{display:block;overflow-wrap:anywhere}
      .ga-category-links .line small{margin-top:2px}
      .ga-category-mobile-image{display:none}
      .ga-location-tabs{flex-wrap:nowrap;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin;padding:4px 2px 10px}
      .ga-location-tabs button{flex:none;white-space:nowrap;min-height:44px;padding:0 12px;border-radius:4px}
      .ga-location-tabs button[aria-pressed="true"],.ga-filter-types button[aria-pressed="true"]{background:var(--ink);color:var(--paper)}
      .ga-location-panel img{width:100%;height:auto;object-fit:cover;border-radius:8px;aspect-ratio:1.28}
      .ga-location-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:18px}
      .ga-area-cards .ga-area-card{padding:24px;border:1px solid var(--line);border-radius:8px;background:#fff}
      .ga-area-card img{display:block;width:100%;aspect-ratio:1.5;object-fit:cover;border-radius:6px;margin-bottom:16px}
      .ga-area-card h3{margin:0 0 8px}
      .ga-area-card p{margin-bottom:18px}
      .ga-service-group{padding:22px;border:1px solid var(--line);border-radius:8px;background:#fff}
      .ga-service-group h3{margin:0 0 12px}
      .ga-service-group a{display:block;padding:6px 0}
      .ga-filter-panel{display:grid;gap:16px;padding:20px}
      .ga-filter-panel label{display:grid;gap:7px}
      .ga-filter-panel select,.ga-filter-panel input{width:100%;min-height:44px;padding:8px 10px;border:1px solid var(--line);border-radius:4px;background:white;color:var(--ink)}
      .ga-filter-types{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
      .ga-filter-types button{min-height:44px;padding:8px 10px;border:1px solid var(--line);border-radius:4px;text-align:left;line-height:1.35}
      .ga-filter-range{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
      .ga-empty-state{margin:24px 0;padding:32px;border:1px solid var(--line);border-radius:8px;background:#fff}
      .ga-empty-state h2{font-size:clamp(25px,3vw,34px);margin:0 0 10px}
      .ga-empty-state p{margin:0 0 18px}
      .ga-footer-columns{grid-template-columns:repeat(4,minmax(0,1fr))}
      .ga-footer-group h3{font:600 13px/1.4 Manrope,Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase;margin:0 0 14px;color:#d4c39d}
      .ga-footer-group a{overflow-wrap:anywhere}
      .ga-contact-preferences{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:12px 0}
      .ga-contact-preferences label{display:grid;gap:5px}
      .ga-contact-preferences select{min-height:44px;padding:8px;border:1px solid var(--line);border-radius:4px;background:white;color:var(--ink)}
      .ga-desktop-category-menu{max-width:min(780px,90vw);white-space:normal}
      .ga-desktop-category-menu a{min-width:0}
      .ga-category-image-missing{background:linear-gradient(135deg,#10263a,#586572)}
      @media(max-width:760px){
        .ga-brand-copy strong{font-size:14px;letter-spacing:-.01em}
        .ga-brand-copy small{font-size:9px;letter-spacing:.03em}
        header > .wrap .logo{gap:6px;max-width:calc(100vw - 130px)}
        header .logo__mark{width:42px;height:42px}
        .ga-category-previews{display:none}
        .ga-category-links .line{min-height:74px;padding:8px 0}
        .ga-category-mobile-image{display:block;width:72px;height:56px;flex:none;overflow:hidden;border-radius:5px}
        .ga-category-mobile-image img{width:100%;height:100%;object-fit:cover}
        .ga-location-panel{grid-template-columns:1fr;gap:20px}
        .ga-location-panel img{aspect-ratio:1.5}
        .ga-area-cards{grid-template-columns:1fr}
        .ga-footer-columns{grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 20px}
        .ga-contact-preferences{grid-template-columns:1fr}
        .inner > .actions{align-items:stretch}
        .inner > .actions > *{flex:1 1 190px}
        .ga-filter-types{grid-template-columns:1fr}
      }
      @media(max-width:380px){
        header > .wrap .logo{max-width:calc(100vw - 112px)}
        header .logo__mark{width:36px;height:36px}
        .ga-brand-copy strong{font-size:12px}
        .ga-brand-copy small{font-size:8px}
        .ga-footer-columns{grid-template-columns:1fr}
      }
    `;
    document.head.append(style);
  }

  function setSelectOptions(select, options, selectedId) {
    const fragment = document.createDocumentFragment();
    options.forEach((option, index) => {
      const node = element("option", "", option.label);
      node.value = option.value;
      if (index === 0 && !selectedId || option.value === selectedId) node.selected = true;
      fragment.append(node);
    });
    select.replaceChildren(fragment);
    select.value = selectedId || options[0].value;
  }

  function updateHeroAndSearch() {
    const hero = document.querySelector(".hero");
    if (!hero) return;
    if (hero.dataset.gaHero !== "true") {
      const eyebrow = hero.querySelector(".eyebrow");
      const heading = hero.querySelector("h1");
      const description = hero.querySelector("p");
      if (eyebrow) eyebrow.replaceChildren(
        element("span", "", "GOYAL ASSOCIATES"),
        element("span", "ga-eyebrow-divider", "/"),
        element("span", "", "PROPERTIES & BUILDERS"),
        element("span", "ga-eyebrow-divider", "/"),
        element("span", "", "EST. 1999"),
      );
      if (heading) {
        heading.replaceChildren(document.createTextNode("Your Trusted"), document.createElement("br"));
        heading.append(element("em", "", "Real Estate Partner"));
      }
      if (description) description.textContent = "Explore residential, industrial and agricultural properties across Noida, Greater Noida, Yamuna Expressway and beyond.";
      hero.dataset.gaHero = "true";
    }
    const selects = document.querySelectorAll(".finder select");
    if (selects.length < 3) return;
    const params = new URLSearchParams(location.search);
    const locationOptions = [{ value: "", label: "All Locations" }, ...officialLocations.map(({ id, name }) => ({ value: id, label: name }))];
    const categoryOptions = [{ value: "", label: "All Property Types" }, ...categories.map(({ id, name }) => ({ value: id, label: name }))];
    const oldCity = slugify(params.get("city"));
    const selectedLocation = locationsById.has(params.get("location")) ? params.get("location") : (locationsById.has(oldCity) ? oldCity : "");
    const selectedType = categoriesById.has(params.get("type")) ? params.get("type") : "";
    if (selects[0].dataset.gaOptions !== "true") {
      setSelectOptions(selects[0], locationOptions, selectedLocation);
      selects[0].dataset.gaOptions = "true";
    }
    if (selects[1].dataset.gaOptions !== "true") {
      setSelectOptions(selects[1], categoryOptions, selectedType);
      selects[1].dataset.gaOptions = "true";
    }
    const searchLink = document.querySelector(".finder a");
    const budget = selects[2];
    const updateSearchLink = () => {
      const budgetSlug = budget.selectedIndex > 0 ? `budget-${budget.selectedIndex}` : "";
      searchLink.href = toPropertiesUrl({
        location: selects[0].value,
        type: selects[1].value,
        budget: budgetSlug,
      });
    };
    [selects[0], selects[1], budget].forEach((select) => {
      if (select.dataset.gaSearchHook === "true") return;
      select.addEventListener("change", (event) => {
        updateSearchLink();
        event.stopPropagation();
      }, true);
      select.dataset.gaSearchHook = "true";
    });
    if (searchLink && searchLink.dataset.gaSearch !== "true") {
      searchLink.addEventListener("click", (event) => {
        event.preventDefault();
        location.assign(toPropertiesUrl({
          location: selects[0].value,
          type: selects[1].value,
          budget: budget.selectedIndex > 0 ? `budget-${budget.selectedIndex}` : "",
        }));
      });
      searchLink.dataset.gaSearch = "true";
    }
    updateSearchLink();
  }

  function updateCategorySection() {
    const heading = [...document.querySelectorAll("h2")].find((item) => item.textContent.trim() === "What are you looking for?");
    const section = heading?.closest("section");
    if (!heading || !section || section.dataset.gaCategories === "true") return;
    const list = heading.parentElement;
    const oldLinks = [...list.querySelectorAll("a.line")];
    const previewRoot = [...section.querySelectorAll("div")].find((node) => node.querySelectorAll(":scope > div > img").length >= 5);
    const previews = element("div", "ga-category-previews");
    categories.forEach((category, index) => {
      const frame = element("div", `ga-category-preview${index === 0 ? " is-active" : ""}`);
      const image = element("img");
      image.src = assetUrl(category.image);
      image.alt = category.image === "hero.webp" ? "Illustrative regional aerial view" : `${category.name} — illustrative image`;
      image.loading = "lazy";
      frame.append(image);
      previews.append(frame);
    });
    if (previewRoot) previewRoot.replaceWith(previews);
    const links = element("div", "ga-category-links");
    categories.forEach((category, index) => {
      const item = link("", toPropertiesUrl({ type: category.id }), "line");
      item.setAttribute("aria-label", `${String(index + 1).padStart(2, "0")} ${category.name}: ${category.detail}`);
      const number = element("span", "desktop", String(index + 1).padStart(2, "0"));
      const mobileImage = element("span", "ga-category-mobile-image");
      const image = element("img");
      image.src = assetUrl(category.image);
      image.alt = "";
      image.loading = "lazy";
      mobileImage.append(image);
      const copy = element("span");
      copy.append(element("span", "ga-category-name", category.name), element("small", "", category.detail));
      item.append(number, mobileImage, copy);
      item.addEventListener("mouseenter", () => {
        previews.querySelectorAll(".ga-category-preview").forEach((frame, position) => frame.classList.toggle("is-active", position === index));
      });
      links.append(item);
    });
    oldLinks.forEach((item) => item.remove());
    heading.after(links);
    section.dataset.gaCategories = "true";
  }

  function updateAboutSection() {
    const homeAbout = [...document.querySelectorAll("h2")].find((heading) => heading.textContent.trim() === "Local knowledge, since 1999.");
    if (homeAbout) {
      const container = homeAbout.parentElement;
      const paragraphs = container.querySelectorAll("p");
      const firstText = "Established in 1999, Goyal Associates – Properties & Builders is a real estate and construction company based in Sector 18, Noida. We help buyers, sellers and investors explore residential, industrial and agricultural properties across Noida, Yamuna Expressway, Noida Extension, Greater Noida, New Noida and Baghpat.";
      const secondText = "From independent Kothis and builder flats to industrial plots, factories, Kissan Quota Plots and agricultural land parcels, we help you find options that match your needs.";
      if (paragraphs[0] && paragraphs[0].textContent !== firstText) paragraphs[0].textContent = firstText;
      if (paragraphs[0] && paragraphs.length < 2) paragraphs[0].after(element("p", "", secondText));
      else if (paragraphs[1] && paragraphs[1].textContent !== secondText) paragraphs[1].textContent = secondText;
    }
    const config = readConfig();
    if (config.route !== "about") return;
    const intro = document.querySelector("main.inner > section.pair");
    if (!intro || intro.dataset.gaAbout === "true") return;
    const copy = intro.querySelector(":scope > div");
    if (!copy) return;
    copy.replaceChildren();
    copy.append(
      element("h2", "", "GOYAL ASSOCIATES"),
      element("p", "ga-about-subtitle", "Properties & Builders — Your Trusted Real Estate Partner"),
      element("p", "", "Established in 1999, Goyal Associates – Properties & Builders is a Noida-based real estate and construction company serving buyers, sellers and investors across six key locations in Uttar Pradesh."),
      element("p", "", "Our work covers residential, industrial and agricultural properties, including independent Kothis, built-up houses, residential plots, builder flats, industrial plots, sheds, factories, Kissan Quota Plots and agricultural land parcels."),
      element("p", "", "From understanding your requirements to arranging property visits, our team helps you explore your options and make informed decisions."),
    );
    intro.dataset.gaAbout = "true";
  }

  function updateStats() {
    document.querySelectorAll(".stats").forEach((stats) => {
      if (stats.dataset.gaStats === "true") return;
      const wrap = stats.querySelector(".wrap");
      if (!wrap) return;
      const item = element("div");
      item.append(element("h2", "", "Since 1999"), document.createTextNode("Years of Experience"));
      wrap.replaceChildren(item);
      stats.dataset.gaStats = "true";
    });
  }

  function locationPanel(locationData) {
    const panel = element("div", "pair ga-location-panel");
    const image = element("img");
    image.src = assetUrl(locationData.image);
    image.alt = `${locationData.name} — illustrative regional view`;
    image.loading = "lazy";
    const content = element("div");
    content.append(element("h3", "", locationData.name), element("p", "", locationData.description));
    const actions = element("div", "ga-location-actions");
    actions.append(
      link(`Explore ${locationData.name}`, toPropertiesUrl({ location: locationData.id }), "btn"),
      link("Enquire Now", toContactUrl({ location: locationData.id }), "text"),
    );
    content.append(actions);
    panel.append(image, content);
    return panel;
  }

  function updateLocationExplorer() {
    const heading = [...document.querySelectorAll("h2")].find((item) => item.textContent.trim() === "Where would you like to look?");
    const section = heading?.closest("section");
    if (!heading || !section || section.dataset.gaLocations === "true") return;
    const tabs = element("div", "tabs ga-location-tabs");
    const panel = locationPanel(locations[0]);
    locations.forEach((locationData, index) => {
      const tab = element("button", "", locationData.name);
      tab.type = "button";
      tab.setAttribute("aria-pressed", index === 0 ? "true" : "false");
      tab.addEventListener("click", () => {
        tabs.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", button === tab ? "true" : "false"));
        panel.replaceWith(locationPanel(locationData));
      });
      tabs.append(tab);
    });
    const compareLink = [...section.querySelectorAll("a")].find((anchor) => anchor.textContent.includes("Compare the two areas"));
    const oldTabs = section.querySelector(".tabs");
    const oldPanel = section.querySelector(".pair");
    oldTabs?.replaceWith(tabs);
    oldPanel?.replaceWith(panel);
    if (compareLink) compareLink.textContent = "Explore all locations";
    section.dataset.gaLocations = "true";
  }

  function updateAreasPage() {
    if (readConfig().route !== "areas") return;
    const main = document.querySelector("main.inner");
    const intro = main?.querySelector(":scope > section.wrap");
    if (!intro || intro.dataset.gaAreaCards === "true") return;
    const oldTitle = intro.querySelector("h2");
    if (oldTitle) oldTitle.textContent = "Explore all locations";
    const oldParagraph = intro.querySelector(":scope > p");
    if (oldParagraph) oldParagraph.textContent = "Goyal Associates serves buyers, sellers and investors across six locations. Explore the regions below and share your requirements with our team.";
    const oldActions = intro.querySelector(":scope > .actions");
    oldActions?.remove();
    const cards = element("div", "grid ga-area-cards");
    locations.forEach((locationData) => {
      const card = element("article", "ga-area-card");
      const image = element("img");
      image.src = assetUrl(locationData.image);
      image.alt = `${locationData.name} — illustrative regional view`;
      image.loading = "lazy";
      card.append(image, element("h3", "", locationData.name), element("p", "", locationData.description));
      const actions = element("div", "ga-location-actions");
      actions.append(
        link("Explore", toPropertiesUrl({ location: locationData.id }), "btn"),
        link("Enquire", toContactUrl({ location: locationData.id }), "text"),
      );
      card.append(actions);
      cards.append(card);
    });
    if (oldParagraph) oldParagraph.after(cards);
    else oldTitle?.after(cards);
    intro.dataset.gaAreaCards = "true";
  }

  function updateAboutCategories() {
    if (readConfig().route !== "about") return;
    const section = document.querySelector("#gallery");
    const grid = section?.querySelector(".grid");
    if (!grid || grid.dataset.gaCategories === "true") return;
    grid.replaceChildren();
    categories.forEach((category) => {
      const card = link("", toPropertiesUrl({ type: category.id }), "photo");
      const image = element("img");
      image.src = assetUrl(category.image);
      image.alt = category.image === "hero.webp" ? "Illustrative regional aerial view" : `${category.name} — illustrative image`;
      image.loading = "lazy";
      card.append(image, document.createTextNode(category.name));
      grid.append(card);
    });
    grid.dataset.gaCategories = "true";
  }

  function updateServices() {
    if (readConfig().route !== "services") return;
    const main = document.querySelector("main.inner");
    if (!main || main.querySelector(".ga-service-groups")) return;
    const groups = [
      ["Residential Properties", ["kothis", "built-up-houses", "residential-plots", "builder-flats"]],
      ["Industrial Properties", ["industrial-plots", "industrial-sheds", "factories"]],
      ["Specialised Plots", ["kissan-quota-plots-5-6-7"]],
      ["Agricultural Properties", ["agricultural-land-parcels"]],
    ];
    const section = element("section", "wrap ga-service-groups");
    section.append(element("h2", "", "Property categories"));
    const grid = element("div", "grid");
    groups.forEach(([title, ids]) => {
      const group = element("div", "ga-service-group");
      group.append(element("h3", "", title));
      ids.forEach((id) => {
        const category = categoriesById.get(id);
        group.append(link(category.name, toPropertiesUrl({ type: id })));
      });
      grid.append(group);
    });
    section.append(grid);
    const heading = main.querySelector(":scope > h1");
    (heading || main.firstElementChild)?.after(section);
  }

  function faqAnswer(question) {
    const answers = {
      "Which areas do you cover?": "We serve Noida, Yamuna Expressway, Noida Extension, Greater Noida, New Noida and Baghpat. Share your preferred location and property requirements with our team.",
      "What types of properties do you deal in?": "We deal in Kothis, built-up houses, residential plots, industrial plots, sheds, factories, builder flats, 5%, 6% and 7% Kissan Quota Plots, and agricultural land parcels.",
      "Do you deal in Kissan Quota Plots?": "Yes, we handle enquiries for 5%, 6% and 7% Kissan Quota Plots. Contact our team to discuss available options and property-specific details.",
      "Do you deal in industrial properties?": "Yes, we handle enquiries for industrial plots, sheds and factories. Share your preferred location, required area and budget with our team.",
      "Do you deal in agricultural land?": "Yes, we help clients explore agricultural land parcels based on their location, area and intended use.",
    };
    return answers[question];
  }

  function updateFaqs() {
    document.querySelectorAll(".faq details").forEach((detail) => {
      const summary = detail.querySelector("summary");
      if (!summary) return;
      let question = summary.childNodes[0]?.textContent?.trim() || summary.textContent.trim();
      if (question === "What types of property can I ask about?") {
        summary.childNodes[0].textContent = "What types of properties do you deal in?";
        question = "What types of properties do you deal in?";
      }
      const answer = faqAnswer(question);
      const paragraph = detail.querySelector("p");
      if (answer && paragraph && paragraph.textContent !== answer) paragraph.textContent = answer;
    });
    const faqSection = document.querySelector("main .faq");
    if (!faqSection || faqSection.dataset.gaFaqs === "true") return;
    const firstDetails = faqSection.querySelector("details");
    if (!firstDetails) return;
    const parent = firstDetails.parentElement;
    ["Do you deal in Kissan Quota Plots?", "Do you deal in industrial properties?", "Do you deal in agricultural land?"].forEach((question) => {
      if ([...parent.querySelectorAll("summary")].some((summary) => summary.textContent.trim().startsWith(question))) return;
      const detail = element("details");
      const summary = element("summary", "", question);
      detail.append(summary, element("p", "", faqAnswer(question)));
      parent.append(detail);
    });
    faqSection.dataset.gaFaqs = "true";
  }

  function footerLinks() {
    const footer = document.querySelector("footer");
    const grid = footer?.querySelector(".wrap > .grid");
    if (!grid || grid.dataset.gaLinks === "true") return;
    const groups = [
      ["Properties", [
        ["All Properties", "properties/"],
        ...categories.map(({ id, name }) => [name, toPropertiesUrl({ type: id })]),
      ]],
      ["Areas We Serve", [
        ["All Areas", "areas/"],
        ...locations.map(({ id, name }) => [name, toPropertiesUrl({ location: id })]),
      ]],
      ["Explore", [
        ["Services", "services/"], ["About", "about/"], ["Areas", "areas/"],
        ["EMI calculator", "calculators/"], ["Area converter", "calculators/?tool=area"],
        ["Guides", "guides/"], ["Reviews", "about/#reviews"], ["FAQs", "faqs/"],
      ]],
      ["Contact", [
        ["Contact", "contact/"], ["+91 96540 98838", "tel:+919654098838"],
        ["View on Google Maps", "https://maps.app.goo.gl/rcfygj1LZTZZhkfZ6"],
        ["Privacy Policy", "privacy/"], ["Terms and Conditions", "terms/"],
      ]],
    ];
    grid.replaceChildren();
    grid.classList.add("ga-footer-columns");
    groups.forEach(([title, items]) => {
      const column = element("div", "ga-footer-group");
      column.append(element("h3", "", title));
      items.forEach(([text, href]) => column.append(link(text, href)));
      if (title === "Contact") {
        const address = element("p", "", "First Floor, J-55, near Gurudwara, Pocket J, Sector 18, Noida, Uttar Pradesh 201301");
        column.append(address);
      }
      grid.append(column);
    });
    grid.dataset.gaLinks = "true";
  }

  function patchMenus() {
    document.querySelectorAll('dialog,[role="dialog"]').forEach((dialog) => {
      const heading = dialog.querySelector("h2,h3");
      if (heading?.textContent.trim() === "Menu") {
        const body = [...dialog.children].find((child) => child !== heading.parentElement && child.querySelector("a"));
        if (body && body.dataset.gaMenu !== "true") {
          body.querySelectorAll('a[href*="residential-plots"],a[href*="commercial-land-and-plots"],a[href*="houses-and-villas"],a[href*="cottages"],a[href*="flats-and-apartments"],a[href*="agricultural-land"]').forEach((anchor) => anchor.remove());
          const anchor = [...body.querySelectorAll("a")].find((item) => item.textContent.toLowerCase().includes("list your property"));
          const categoryLinks = document.createDocumentFragment();
          categories.forEach((category) => categoryLinks.append(link(category.name, toPropertiesUrl({ type: category.id }))));
          if (anchor) anchor.after(categoryLinks);
          else body.append(categoryLinks);
          body.dataset.gaMenu = "true";
        }
      }
    });
    document.querySelectorAll("nav .drop").forEach((drop) => {
      const trigger = drop.parentElement?.querySelector("button");
      if (!trigger?.textContent.trim().startsWith("Properties") || drop.dataset.gaCategories === "true") return;
      drop.replaceChildren(link("All Properties", `${basePath()}properties/`));
      categories.forEach((category) => drop.append(link(category.name, toPropertiesUrl({ type: category.id }))));
      drop.classList.add("ga-desktop-category-menu");
      drop.dataset.gaCategories = "true";
    });
  }

  function readConfig() {
    try {
      return JSON.parse(document.querySelector("#config")?.textContent || "{}");
    } catch (error) {
      console.warn("Goyal Associates property data could not be read.", error);
      return {};
    }
  }

  function listingCategory(item) {
    const type = String(item.type || "").toLowerCase();
    if (type === "residential plot") return "residential-plots";
    if (type === "agricultural land") return "agricultural-land-parcels";
    if (type === "house / villa" && item.basis === "built-up") return "built-up-houses";
    if (type === "flat / apartment" || /apartment/.test(String(item.name || "").toLowerCase())) return "builder-flats";
    return "";
  }

  function dataForListings() {
    const items = readConfig().list || [];
    const bySlug = new Map(items.map((item) => [item.slug, item]));
    document.querySelectorAll("main article.card").forEach((card) => {
      const anchor = card.querySelector('a[href*="properties/"]');
      const slug = anchor?.getAttribute("href")?.match(/properties\/([^/?#]+)/)?.[1];
      const item = bySlug.get(slug);
      if (!item) return;
      card.dataset.gaLocation = slugify(item.city);
      card.dataset.gaType = listingCategory(item);
      card.dataset.gaPrice = String(item.price || 0);
      card.dataset.gaSearchText = `${item.name || ""} ${item.place || ""} ${item.city || ""} ${item.id || ""} ${item.type || ""}`.toLowerCase();
    });
  }

  function queryFilterState() {
    const params = new URLSearchParams(location.search);
    const locationId = params.get("locationId") || params.get("location") || slugify(params.get("city"));
    const legacyType = slugify(params.get("type"));
    const legacyTypes = {
      "residential-plot": "residential-plots",
      "houses-and-villas": "built-up-houses",
      "flats-and-apartments": "builder-flats",
      "agricultural-land": "agricultural-land-parcels",
    };
    const typeId = params.get("typeId") || (categoriesById.has(params.get("type")) ? params.get("type") : legacyTypes[legacyType] || "");
    const budget = params.get("budgetId") || params.get("budget") || "";
    filterState = {
      ...filterState,
      location: locationsById.has(locationId) ? locationId : "",
      type: categoriesById.has(typeId) ? typeId : "",
      budget,
    };
  }

  function matchesBudget(price, budget, min, max) {
    const ranges = {
      "budget-1": [0, 5000000],
      "budget-2": [5000000, 10000000],
      "budget-3": [10000000, 20000000],
      "budget-4": [20000000, 50000000],
      "budget-5": [50000000, Infinity],
    };
    const range = ranges[budget];
    if (range && !(price >= range[0] && price < range[1])) return false;
    if (min !== "" && price < Number(min)) return false;
    if (max !== "" && price > Number(max)) return false;
    return true;
  }

  function applyPropertyFilters() {
    const main = document.querySelector("main.inner");
    if (!main) return 0;
    const cards = [...main.querySelectorAll("article.card")];
    if (!cards.length) {
      const count = main.querySelector(".row b");
      if (count && count.textContent !== "0 properties") count.textContent = "0 properties";
      let empty = main.querySelector(".ga-empty-state");
      if (!empty) {
        empty = element("section", "ga-empty-state");
        empty.append(element("h2", "", "No matching properties are currently displayed."));
        empty.append(element("p", "", "Share your requirements with our team to enquire about current options."));
        empty.append(link("Enquire Now", toContactUrl({ location: filterState.location, type: filterState.type }), "btn"));
        main.querySelector(".grid")?.after(empty);
      }
      empty.hidden = false;
      return 0;
    }
    const params = new URLSearchParams(location.search);
    const savedOnly = params.get("saved") === "yes";
    let visible = 0;
    cards.forEach((card) => {
      const searchMatch = !filterState.search || card.dataset.gaSearchText?.includes(filterState.search.toLowerCase());
      const locationMatch = !filterState.location || card.dataset.gaLocation === filterState.location;
      const typeMatch = !filterState.type || card.dataset.gaType === filterState.type;
      const price = Number(card.dataset.gaPrice || 0);
      const budgetMatch = matchesBudget(price, filterState.budget, filterState.min, filterState.max);
      const savedMatch = !savedOnly || card.querySelector(".save")?.getAttribute("aria-pressed") === "true";
      const show = searchMatch && locationMatch && typeMatch && budgetMatch && savedMatch;
      card.hidden = !show;
      if (show) visible += 1;
    });
    const count = main.querySelector(".row b");
    const countText = `${visible} ${visible === 1 ? "property" : "properties"}`;
    if (count && count.textContent !== countText) count.textContent = countText;
    const grid = cards[0].parentElement;
    let empty = main.querySelector(".ga-empty-state");
    if (!visible) {
      if (!empty) {
        empty = element("section", "ga-empty-state");
        empty.append(
          element("h2", "", "No matching properties are currently displayed."),
          element("p", "", "Share your requirements with our team to enquire about current options."),
        );
        const enquire = link("Enquire Now", toContactUrl({ location: filterState.location, type: filterState.type }), "btn");
        enquire.dataset.gaEnquire = "true";
        empty.append(enquire);
        grid.after(empty);
      }
      const enquire = empty.querySelector("[data-ga-enquire]");
      if (enquire) enquire.href = toContactUrl({ location: filterState.location, type: filterState.type });
      empty.hidden = false;
    } else if (empty) {
      empty.hidden = true;
    }
    updateFilterChips();
    return visible;
  }

  function updateFilterChips() {
    const chips = document.querySelector("main.inner .chips");
    if (!chips) return;
    const values = [];
    if (filterState.location) values.push(["location", locationsById.get(filterState.location)?.name]);
    if (filterState.type) values.push(["type", categoriesById.get(filterState.type)?.name]);
    if (filterState.budget) values.push(["budget", filterState.budget.replace("budget-", "Budget option ")]);
    const activeValues = values.filter(([, value]) => value);
    const existing = [...chips.querySelectorAll("button[data-ga-filter]")];
    if (existing.length === activeValues.length && existing.every((button, index) => button.dataset.gaFilter === activeValues[index][0] && button.dataset.gaLabel === activeValues[index][1])) return;
    chips.replaceChildren();
    activeValues.forEach(([key, value]) => {
      const chip = element("button", "chip", `${value} ×`);
      chip.type = "button";
      chip.dataset.gaFilter = key;
      chip.dataset.gaLabel = value;
      chip.addEventListener("click", () => {
        if (key === "location") filterState.location = "";
        else if (key === "type") filterState.type = "";
        else filterState.budget = "";
        updateFilterUrl();
        applyPropertyFilters();
      });
      chips.append(chip);
    });
  }

  function selectedBudgetId(select) {
    const selected = select?.selectedIndex || 0;
    return selected > 0 ? `budget-${selected}` : "";
  }

  function patchFilterDialog() {
    const dialog = [...document.querySelectorAll('dialog,[role="dialog"]')].find((item) => item.querySelector("h2,h3")?.textContent.trim() === "Filters");
    if (!dialog || dialog.dataset.gaFilters === "true") return;
    const header = [...dialog.children].find((child) => child.querySelector("h2,h3") && child.querySelector("button"));
    const closeButton = header?.querySelector("button");
    const panel = element("div", "ga-filter-panel");
    const locationLabel = element("label", "", "Location");
    const locationSelect = element("select");
    locationSelect.setAttribute("aria-label", "Location");
    setSelectOptions(locationSelect, [{ value: "", label: "All Locations" }, ...officialLocations.map(({ id, name }) => ({ value: id, label: name }))], filterState.location);
    locationLabel.append(locationSelect);
    const categoryLabel = element("div");
    categoryLabel.append(element("strong", "", "Property type"));
    const typeGroup = element("div", "ga-filter-types");
    const typeButtons = new Map();
    categories.forEach((category) => {
      const button = element("button", "", category.name);
      button.type = "button";
      button.setAttribute("aria-pressed", filterState.type === category.id ? "true" : "false");
      button.addEventListener("click", () => {
        filterState.type = filterState.type === category.id ? "" : category.id;
        typeButtons.forEach((item, id) => item.setAttribute("aria-pressed", filterState.type === id ? "true" : "false"));
        updateShowCount();
      });
      typeButtons.set(category.id, button);
      typeGroup.append(button);
    });
    categoryLabel.append(typeGroup);
    const budgetLabel = element("label", "", "Budget");
    const budgetSelect = element("select");
    budgetSelect.setAttribute("aria-label", "Budget");
    const budgetOptions = [
      { value: "", label: "Any budget" },
      { value: "budget-1", label: "Under ₹50 lakh" },
      { value: "budget-2", label: "₹50 lakh to < ₹1 Cr" },
      { value: "budget-3", label: "₹1 Cr to < ₹2 Cr" },
      { value: "budget-4", label: "₹2 Cr to < ₹5 Cr" },
      { value: "budget-5", label: "₹5 Cr and above" },
    ];
    setSelectOptions(budgetSelect, budgetOptions, filterState.budget);
    budgetLabel.append(budgetSelect);
    const ranges = element("div", "ga-filter-range");
    const minLabel = element("label", "", "Minimum price ₹");
    const minInput = element("input");
    minInput.type = "number";
    minInput.min = "0";
    minInput.inputMode = "numeric";
    minInput.value = filterState.min;
    minInput.setAttribute("aria-label", "Minimum price");
    minLabel.append(minInput);
    const maxLabel = element("label", "", "Maximum price ₹");
    const maxInput = element("input");
    maxInput.type = "number";
    maxInput.min = "0";
    maxInput.inputMode = "numeric";
    maxInput.value = filterState.max;
    maxInput.setAttribute("aria-label", "Maximum price");
    maxLabel.append(maxInput);
    ranges.append(minLabel, maxLabel);
    const actions = element("div", "actions");
    const reset = element("button", "", "Reset filters");
    reset.type = "button";
    const show = element("button", "btn", "Show properties");
    show.type = "button";
    actions.append(reset, show);
    panel.append(locationLabel, categoryLabel, budgetLabel, ranges, actions);
    dialog.replaceChildren(...(header ? [header, panel] : [panel]));
    if (closeButton) closeButton.addEventListener("click", () => setTimeout(applyPropertyFilters, 0), { once: true });
    const updateState = () => {
      filterState.location = locationSelect.value;
      filterState.budget = budgetSelect.value;
      filterState.min = minInput.value;
      filterState.max = maxInput.value;
      updateShowCount();
    };
    locationSelect.addEventListener("change", updateState);
    budgetSelect.addEventListener("change", updateState);
    minInput.addEventListener("input", updateState);
    maxInput.addEventListener("input", updateState);
    reset.addEventListener("click", () => {
      filterState = { location: "", type: "", budget: "", min: "", max: "", search: "" };
      setSelectOptions(locationSelect, [{ value: "", label: "All Locations" }, ...officialLocations.map(({ id, name }) => ({ value: id, label: name }))], "");
      budgetSelect.value = "";
      minInput.value = "";
      maxInput.value = "";
      const search = document.querySelector('main.inner input[aria-label="Search properties"]');
      if (search) search.value = "";
      typeButtons.forEach((button) => button.setAttribute("aria-pressed", "false"));
      updateShowCount();
    });
    show.addEventListener("click", () => {
      updateState();
      updateFilterUrl();
      applyPropertyFilters();
      closeButton?.click();
    });
    function updateShowCount() {
      const previous = filterState;
      updateStateValuesOnly();
      const count = applyPropertyFilters();
      show.textContent = `Show ${count} ${count === 1 ? "property" : "properties"}`;
      filterState = previous;
    }
    function updateStateValuesOnly() {
      filterState.location = locationSelect.value;
      filterState.budget = budgetSelect.value;
      filterState.min = minInput.value;
      filterState.max = maxInput.value;
    }
    updateShowCount();
    dialog.dataset.gaFilters = "true";
  }

  function updateFilterUrl() {
    const url = new URL(location.href);
    ["location", "type", "budget", "city", "locationId", "typeId", "budgetId"].forEach((key) => url.searchParams.delete(key));
    if (filterState.location) url.searchParams.set("locationId", filterState.location);
    if (filterState.type) url.searchParams.set("typeId", filterState.type);
    if (filterState.budget) url.searchParams.set("budgetId", filterState.budget);
    history.replaceState(null, "", url);
  }

  function setupPropertySearch() {
    if (readConfig().route !== "properties") return;
    dataForListings();
    queryFilterState();
    const search = document.querySelector('main.inner input[aria-label="Search properties"]');
    if (search && search.dataset.gaSearch !== "true") {
      filterState.search = search.value;
      const datalist = element("datalist");
      datalist.id = "ga-property-suggestions";
      const config = readConfig();
      const suggestions = new Set((config.list || []).flatMap((item) => [item.name, item.place, item.city, item.type]).filter(Boolean));
      suggestions.forEach((suggestion) => {
        const option = element("option");
        option.value = suggestion;
        datalist.append(option);
      });
      document.body.append(datalist);
      search.setAttribute("list", datalist.id);
      search.addEventListener("input", () => {
        filterState.search = search.value.trim();
        applyPropertyFilters();
      });
      search.dataset.gaSearch = "true";
    }
    document.querySelectorAll("main.inner .actions select[aria-label='Sort']").forEach((select) => {
      if (select.dataset.gaSort === "true") return;
      select.addEventListener("change", () => {
        const grid = document.querySelector("main.inner article.card")?.parentElement;
        const cards = [...(grid?.querySelectorAll(":scope > article.card") || [])];
        const direction = select.selectedIndex === 1 ? 1 : select.selectedIndex === 2 ? -1 : 0;
        if (direction) cards.sort((a, b) => direction * (Number(a.dataset.gaPrice) - Number(b.dataset.gaPrice))).forEach((card) => grid.append(card));
        applyPropertyFilters();
      });
      select.dataset.gaSort = "true";
    });
    patchFilterDialog();
    applyPropertyFilters();
  }

  function populateEnquiryPreferences(dialog) {
    if (dialog.dataset.gaPreferences === "true") return;
    const fields = [...dialog.querySelectorAll("input,textarea")];
    const inputLabel = (field) => [
      field.getAttribute("aria-label"),
      field.name,
      field.labels ? [...field.labels].map((label) => label.textContent).join(" ") : "",
      field.parentElement?.textContent,
    ].filter(Boolean).join(" ");
    const textFields = fields.filter((field) => field.tagName === "TEXTAREA" || (field.tagName === "INPUT" && !["checkbox", "radio", "submit"].includes(field.type)));
    const requirement = textFields.find((field) => /requirement/i.test(inputLabel(field))) || textFields[2];
    const message = textFields.find((field) => /message/i.test(inputLabel(field))) || textFields[3];
    if (!requirement || !message) return;
    const preferenceGroup = element("div", "ga-contact-preferences");
    const locationLabel = element("label", "", "Preferred location (optional)");
    const locationSelect = element("select");
    locationSelect.setAttribute("aria-label", "Preferred location");
    setSelectOptions(locationSelect, [{ value: "", label: "Choose a location" }, ...officialLocations.map(({ id, name }) => ({ value: id, label: name }))], "");
    locationLabel.append(locationSelect);
    const typeLabel = element("label", "", "Property type (optional)");
    const typeSelect = element("select");
    typeSelect.setAttribute("aria-label", "Property type");
    setSelectOptions(typeSelect, [{ value: "", label: "Choose a property type" }, ...categories.map(({ id, name }) => ({ value: id, label: name }))], "");
    typeLabel.append(typeSelect);
    preferenceGroup.append(locationLabel, typeLabel);
    (message.parentElement || requirement.parentElement).before(preferenceGroup);
    const params = new URLSearchParams(location.search);
    const locationId = params.get("location");
    const typeId = params.get("type");
    if (locationsById.has(locationId)) locationSelect.value = locationId;
    if (categoriesById.has(typeId)) typeSelect.value = typeId;
    const appendPreferences = () => {
      const notes = [
        locationSelect.value && `Preferred location: ${locationsById.get(locationSelect.value).name}`,
        typeSelect.value && `Property type: ${categoriesById.get(typeSelect.value).name}`,
      ].filter(Boolean);
      const original = message.value.split("\n").filter((line) => !line.startsWith("Preferred location:") && !line.startsWith("Property type:")).join("\n").trim();
      setNativeValue(message, [original, ...notes].filter(Boolean).join("\n"));
    };
    locationSelect.addEventListener("change", appendPreferences);
    typeSelect.addEventListener("change", appendPreferences);
    if (locationSelect.value || typeSelect.value) appendPreferences();
    dialog.dataset.gaPreferences = "true";
  }

  function setNativeValue(field, value) {
    const prototype = field instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(prototype, "value")?.set;
    if (setter) setter.call(field, value);
    else field.value = value;
    field.dispatchEvent(new Event("input", { bubbles: true }));
    field.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function patchEnquiryDialog() {
    document.querySelectorAll('dialog,[role="dialog"]').forEach((dialog) => {
      const heading = dialog.querySelector("h2,h3")?.textContent.trim();
      if (heading === "Enquiry") populateEnquiryPreferences(dialog);
    });
  }

  function autoOpenPrefilledEnquiry() {
    const params = new URLSearchParams(location.search);
    if (params.get("enquiry") !== "general" || readConfig().route !== "contact") return;
    if (document.querySelector('dialog,[role="dialog"]')) return;
    const button = [...document.querySelectorAll("main button")].find((item) => item.textContent.toLowerCase().includes("general enquiry"));
    button?.click();
  }

  function patchPrimaryLinks() {
    document.querySelectorAll("a").forEach((anchor) => {
      const href = anchor.getAttribute("href") || "";
      const label = anchor.textContent.trim().toLowerCase();
      const oldRoute = href.match(/^(?:\.\.\/)?(residential-plots|commercial-land-and-plots|houses-and-villas|cottages|flats-and-apartments|agricultural-land)\/?$/);
      if (oldRoute) {
        const map = {
          "residential-plots": "residential-plots",
          "commercial-land-and-plots": "",
          "houses-and-villas": "built-up-houses",
          cottages: "",
          "flats-and-apartments": "builder-flats",
          "agricultural-land": "agricultural-land-parcels",
        };
        if (map[oldRoute[1]]) anchor.href = toPropertiesUrl({ type: map[oldRoute[1]] });
      }
      if (label === "compare the two areas") anchor.textContent = "Explore all locations";
    });
  }

  function boot() {
    addStyle();
    pageMetadata();
    updateBranding();
    updateHeroAndSearch();
    updateCategorySection();
    updateAboutSection();
    updateStats();
    updateLocationExplorer();
    updateAreasPage();
    updateAboutCategories();
    updateServices();
    updateFaqs();
    footerLinks();
    patchMenus();
    patchFilterDialog();
    setupPropertySearch();
    patchEnquiryDialog();
    autoOpenPrefilledEnquiry();
    patchPrimaryLinks();
  }

  let started = false;
  const startAfterHydration = () => {
    if (started) return;
    started = true;
    document.addEventListener("click", () => {
      setTimeout(() => {
        patchMenus();
        patchFilterDialog();
        patchEnquiryDialog();
      }, 50);
    }, true);
    boot();
  };
  const isHydrated = () => {
    if (document.readyState !== "complete") return false;
    const root = document.querySelector("#root");
    const containerKey = root && Object.getOwnPropertyNames(root).find((key) => key.startsWith("__reactContainer$"));
    const rootFiber = containerKey && root[containerKey]?.stateNode;
    const current = rootFiber?.current;
    if (!current || current.memoizedState?.isDehydrated !== false || rootFiber.pendingLanes !== 0) return false;
    let hydrating = false;
    const visit = (fiber) => {
      if (!fiber || hydrating) return;
      if (fiber.flags & 4096) {
        hydrating = true;
        return;
      }
      visit(fiber.child);
      visit(fiber.sibling);
    };
    visit(current);
    return !hydrating;
  };
  const waitForHydration = () => {
    let stableChecks = 0;
    const check = () => {
      if (started) return;
      stableChecks = isHydrated() ? stableChecks + 1 : 0;
      if (stableChecks >= 3) {
        startAfterHydration();
        return;
      }
      setTimeout(check, 75);
    };
    check();
  };
  if (document.readyState === "complete") waitForHydration();
  else window.addEventListener("load", waitForHydration, { once: true });
})();
