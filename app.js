(function renderPortfolio() {
  "use strict";
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)];
  const p = portfolio,
    n = p.nav,
    headings = p.headings;
  const escape = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  const icons = {
    mail: '<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
    compass: '<circle cx="12" cy="12" r="9.8"/><path d="m16.8 7.2-3 6.6-6.6 3 3-6.6z"/>',
    star: '<path fill="currentColor" stroke="none" d="M12 0C13.5 9 15 10.5 24 12 15 13.5 13.5 15 12 24 10.5 15 9 13.5 0 12 9 10.5 10.5 9 12 0"/>',
    GitHub:
      '<path d="M9 22v-4.2c-3.7 1-4.3-1.6-4.3-1.6-.5-1.2-1.2-1.5-1.2-1.5M15 22v-4c0-1-.2-1.8-.9-2.4 3.4-.4 6.7-1.6 6.7-6.8a5.3 5.3 0 0 0-1.5-3.7 5.1 5.1 0 0 0-.1-3.7s-1.2-.4-4.1 1.4a14 14 0 0 0-6.2 0C6 1 4.8 1.4 4.8 1.4a5 5 0 0 0-.1 3.7 5.3 5.3 0 0 0-1.5 3.7c0 5.2 3.3 6.4 6.7 6.8a3 3 0 0 0-.9 2.2"/>',
    X: '<path d="M3 3h5.1L21 21h-5.1L3 3ZM21 3l-7.5 8.4M3 21l7.5-8.4" stroke-width="1.7"/>',
    Instagram:
      '<rect x="2" y="2" width="20" height="20" rx="5.4"/><circle cx="12" cy="12" r="4.7"/><circle cx="18" cy="6" r=".6"/>',
    LinkedIn:
      '<path fill="currentColor" stroke="none" d="M4.2 2a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4M2.3 8h3.9v13H2.3zm6.6 0h3.8v1.8h.1a4.2 4.2 0 0 1 3.9-2.1c4.1 0 4.9 2.6 4.9 6V21h-4v-6.5c0-1.6 0-3.5-2.1-3.5s-2.5 1.6-2.5 3.4V21H8.9z"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    menu: '<path d="M3 8h18M3 16h18"/>',
    close: '<path d="m5 5 14 14M19 5 5 19"/>',
    pause: '<path d="M9 6v12m6-12v12" stroke-width="3"/>',
    play: '<path d="m7 5 11 7-11 7z" fill="currentColor"/>',
    // Lucide 1.96.0 · see assets/lucide-license.txt
    code: '<path d="m18 16 4-4-4-4" /><path d="m6 8-4 4 4 4" /><path d="m14.5 4-5 16" />',
    spark:
      '<path d="M12 13h4" /><path d="M12 18h6a2 2 0 0 1 2 2v1" /><path d="M12 8h8" /><path d="M12 9a4.17 4.17 0 0 1-3 4" /><path d="M16 8V5a2 2 0 0 1 2-2" /><path d="M6 18a4 4 0 0 1-2-7.465" /><path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" /><path d="M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518" /><circle cx="16" cy="13" r=".5" fill="currentColor" /><circle cx="18" cy="3" r=".5" fill="currentColor" /><circle cx="20" cy="21" r=".5" fill="currentColor" /><circle cx="20" cy="8" r=".5" fill="currentColor" />',
    pen: '<path d="m18 13-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18" /><path d="M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704z" /><path d="m3 3 6.586 6.586" /><circle cx="11" cy="11" r="2" />',
    camera:
      '<circle cx="12" cy="12" r="10" /><path d="m14.31 8 5.74 9.94" /><path d="M9.69 8h11.48" /><path d="m7.38 12 5.74-9.94" /><path d="M9.69 16 3.95 6.06" /><path d="M14.31 16H2.83" /><path d="m16.62 12-5.74 9.94" />',
    education:
      '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />',
    experience:
      '<path d="M12 12h.01" /><path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /><path d="M22 13a18.15 18.15 0 0 1-20 0" /><rect width="20" height="14" x="2" y="6" rx="2" />',
    awards:
      '<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" /><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" /><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" /><path d="M4 22h16" /><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" /><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />',
    fitness:
      '<path d="m3 13 8 8M1 17l6 6M13 3l8 8M17 1l6 6M6 16 16 6M8 18 18 8M4 14l-2 3m8 3-3 2m7-18 3-2m3 8 2-3"/>',
    map: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    pulse: '<path d="M2 12h5l3-8 4 16 3-8h5"/>',
    expand: '<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',
    check: '<path d="m3 12 6 6 12-13"/>',
  };
  const icon = (id) =>
    `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${icons[id] || icons.star}</svg>`;
  const ext = (url, label, cls = "", a11y = "") =>
    !url?.trim()
      ? ""
      : `<a class="${cls}" href="${escape(url)}" target="_blank" rel="noopener noreferrer" ${a11y ? `aria-label="${escape(a11y)}"` : ""}>${label}</a>`;
  const logo = `<a class="logo" href="#home" aria-label="${escape(p.name)} home"><img src="${escape(p.portrait)}" width="1150" height="1536" alt=""></a>`;
  const socials = `<div class="socials">${Object.entries(p.socials)
    .map(([key, url]) => ext(url, icon(key), "", key === "X" ? "X (Twitter)" : key))
    .join("")}</div>`;
  const resume = !p.resume
    ? ""
    : `<a class="button" href="${escape(p.resume)}" download>${icon("download")}Download Resume</a>`;
  const chips = (items) =>
    `<ul class="chips">${items.map((t) => `<li>${escape(t)}</li>`).join("")}</ul>`;
  const linkRow = (...links) => {
    const contents = links.join("");
    return contents ? `<div class="links">${contents}</div>` : "";
  };
  const links = (project) =>
    linkRow(
      ext(project?.live, `${icon("compass")} Live demo`),
      ext(project?.code, `${icon("GitHub")} Code`),
    );
  const instagram = p.socials.Instagram?.trim();
  const galleries = { photos: p.photos, designs: p.designs };
  function dashboard(project) {
    if (!project.dashboard?.src) return "";
    const key = "dashboard-" + project.project;
    galleries[key] = [project.dashboard];
    return `<div class="dashboard">${mediaButton(key, project.dashboard, 0)}</div>`;
  }
  const section = (id, body) =>
    `<section id="${id}" class="page shell" tabindex="-1">${body}</section>`;
  const label = (str) => `<div class="label">${icon("star")}${escape(str)}</div>`;
  const title = (small, big) => `<div class="reveal">${label(small)}<h2>${escape(big)}</h2></div>`;
  const mediaButton = (group, item, i) =>
    `<button data-group="${group}" data-index="${i}" class="media" aria-label="Enlarge ${escape(item.alt)}"><img loading="lazy" decoding="async" alt="${escape(item.alt)}" src="${escape(item.thumb || item.src)}" ${item.w ? `width="${item.w}" height="${item.h}"` : ""}><span>${icon("expand")}</span></button>`;
  const featured = p.photos.filter((photo) => photo.featured);
  const photoFilters = [
    ...(featured.length ? [{ title: "Featured", photos: featured }] : []),
    ...[...new Set(p.photos.map((photo) => photo.category).filter(Boolean))].map((title) => ({
      title,
      photos: p.photos.filter((photo) => photo.category === title),
    })),
    { title: "All", photos: p.photos },
  ];
  const photoGrid = () =>
    galleries.photos.map((item, i) => mediaButton("photos", item, i)).join("");
  galleries.photos = photoFilters[0].photos;
  function journeyPanel(group) {
    return `<article class="milestone glass reveal ${escape(group.icon)}">
      <h3>${icon(group.icon)}${escape(group.title)}</h3>
      <ol>${group.entries
        .map(
          (entry) => `<li>
        <small>${escape(entry.date)}</small>
        <h4>${escape(entry.title)}</h4>
        ${entry.organization ? `<div class="employer">${[escape(entry.organization), entry.country && `<strong>${escape(entry.country)}</strong>`, escape(entry.arrangement)].filter(Boolean).join(" · ")}</div>` : ""}
        <p>${escape(entry.detail)}</p>
        ${ext(entry.certificate, "View certificate")}
      </li>`,
        )
        .join("")}</ol>
      ${group.logo ? `<div class="journey-art" aria-hidden="true"><img src="${escape(group.logo)}" loading="lazy" width="460" height="460" alt=""></div>` : ""}
    </article>`;
  }
  document.title = p.name + " · Portfolio";
  $("meta[name=description]").content = p.name + " · " + p.roles.join(" · ");
  $("header").innerHTML = `<div class="shell bar">${logo}
    <button class="menu" aria-expanded="false" aria-controls="nav" aria-label="Menu">${icon("menu")}</button><nav id="nav" aria-label="Main">
    ${["home", "about", "sides"].map((id) => `<a href="#${id}">${escape(n[id])}</a>`).join("")}
    <div class="work"><button aria-expanded="false" aria-controls="work-list">${escape(n.work)} ${icon("down")}</button>
    <div id="work-list" hidden>${p.sides.map((s) => `<a href="#${s.id}">${icon(s.icon)} ${escape(s.title)}</a>`).join("")}</div></div>
    <a href="#journey">${escape(n.journey)}</a></nav>
    <a class="talk button" href="#contact">${icon("mail")}${escape(n.contact)}</a>
    </div>`;
  const [first, ...last] = p.name.split(" ");
  $("main").innerHTML =
    `<section id="home" tabindex="-1" class="shell">
    <div class="intro">${label(p.greeting)}
      <h1>${escape(first)}<br><span>${escape(last.join(" "))}</span><b>.</b></h1>
      <div class="role"><span aria-hidden="true" id="role">${escape(p.roles[0])}</span><span class="sr">${escape(p.roles.join(", "))}</span></div>
      <div class="actions"><a class="button primary" href="#sides">${icon("compass")}Explore My Work</a>${resume}</div>
    </div>
    <div class="base">${socials}<a class="scroll" href="#about"><i></i>Scroll to explore</a>
      <button class="motion circle" aria-label="Pause motion">${icon("pause")}</button></div>
    </section>` +
    section(
      "about",
      `<div class="about">${title(...headings.about)}<div class="bio reveal">${p.about.map((v) => `<p>${escape(v)}</p>`).join("")}</div></div>
      <div class="skills glass reveal"><h3>${escape(headings.skills)}</h3><div class="tabs">${Object.keys(
        p.skills,
      )
        .map((key, i) => `<button aria-pressed="${!i}">${escape(key)}</button>`)
        .join(
          "",
        )}</div><div aria-live="polite" id="skills">${chips(Object.values(p.skills)[0])}</div></div>`,
    ) +
    section(
      "sides",
      `${title(...headings.sides)}<div class="side-grid">${p.sides.map((s) => `<a href="#${s.id}" class="side glass lift reveal" style="--accent:${escape(s.accent)}"><div class="field-symbol">${icon(s.icon)}</div><h3>${escape(s.title)}</h3></a>`).join("")}</div>`,
    ) +
    section(
      "web",
      `${title(headings.web, p.sides[0].title)}<div class="project-grid">${p.web
        .map(
          (x) => `<article class="project glass lift reveal">
      <div class="art" style="--accent:${escape(x.color || "#b49cff")}"><i></i>${icon(x.icon)}</div>
      <div class="project-text"><h3>${escape(x.name)}</h3><p>${escape(x.description)}</p>${chips(x.tools)}${links(x)}</div></article>`,
        )
        .join("")}</div>`,
    ) +
    section(
      "ai",
      `${title(headings.ai, p.sides[1].title)}${p.ai
        .map(
          (
            x,
          ) => `<article class="ai glass reveal"><div><h3>${escape(x.title)}</h3><p class="subtitle">${escape(x.subtitle)}</p>
      ${["problem", "approach", "result"].map((k) => `<h4>${k}</h4><p>${escape(x[k])}</p>`).join("")}${chips(x.tools)}${links(p.web.find((z) => z.id === x.project))}</div>
      ${dashboard(x)}</article>`,
        )
        .join("")}`,
    ) +
    section(
      "design",
      `${title(headings.design, p.sides[2].title)}<div class="design-grid">${p.designs
        .map(
          (d, i) => `<article class="design glass reveal">${mediaButton("designs", d, i)}
      <div class="project-text"><small>${escape(d.type)}</small><h3>${escape(d.title)}</h3><p>${escape(d.detail)}</p>${d.process ? `<p>${escape(d.process)}</p>` : ""}
      ${linkRow(ext(d.file || p.designFolder, "View on Drive"), ext(d.figma, "Figma"), ext(d.behance, "Behance"))}</div></article>`,
        )
        .join("")}</div>`,
    ) +
    section(
      "photos",
      `<div class="photos-heading">${title(headings.photos, p.sides[3].title)}${ext(instagram, icon("Instagram") + " @" + escape(instagram?.split("/").filter(Boolean).pop()), "button")}</div>
      <div class="photo-filters" role="group" aria-label="Photography collections">${photoFilters.map((item, i) => `<button aria-pressed="${i === 0}" aria-controls="photographs">${escape(item.title)}</button>`).join("")}</div>
      <div id="photographs" class="masonry reveal">${photoGrid()}</div>
      <span role="status" class="sr" id="photo-status"></span>`,
    ) +
    section(
      "journey",
      `${title(...headings.journey)}<div class="journey-grid">${p.journey.map(journeyPanel).join("")}</div>`,
    ) +
    section(
      "contact",
      `<div class="reveal">${title(...headings.contact)}<p>${escape(p.contact)}</p>
      <div class="email"><a href="mailto:${escape(p.email)}">${escape(p.email)}</a><button aria-label="Copy email" class="circle">${icon("copy")}</button><span class="sr" role="status"></span></div>
      <div class="actions"><a href="mailto:${escape(p.email)}" class="button primary">${icon("mail")}Email me</a>${resume}</div></div>
      <footer>${logo}<span>© ${new Date().getFullYear()} ${escape(p.name)}</span>${socials}</footer>`,
    );
  $$(".tabs button").forEach(
    (btn, i) =>
      (btn.onclick = () => {
        $$(".tabs button").forEach((x) => x.setAttribute("aria-pressed", x === btn));
        $("#skills").innerHTML = chips(Object.values(p.skills)[i]);
      }),
  );
  $(".email button").onclick = async (e) => {
    const btn = e.currentTarget,
      status = $(".email [role=status]");
    try {
      await navigator.clipboard.writeText(p.email);
      btn.innerHTML = icon("check");
      status.textContent = "Email copied";
      setTimeout(() => {
        btn.innerHTML = icon("copy");
        status.textContent = "";
      }, 1800);
    } catch {
      window.prompt("Copy this email address", p.email);
    }
  };

  const nav = $("nav"),
    menu = $(".menu"),
    work = $(".work button"),
    list = $("#work-list");
  function expandWork(open) {
    list.hidden = !open;
    work.setAttribute("aria-expanded", open);
  }
  function expandNav(open) {
    menu.setAttribute("aria-expanded", open);
    menu.innerHTML = icon(open ? "close" : "menu");
    nav.classList.toggle("open", open);
    if (!open) expandWork(false);
  }
  work.onclick = () => expandWork(list.hidden);
  menu.onclick = () => expandNav(!nav.classList.contains("open"));
  document.addEventListener("click", (e) => {
    if (
      (e.target.closest("a") || !e.composedPath().includes(header)) &&
      nav.classList.contains("open")
    )
      expandNav(false);
    else if (e.target.closest("a")) expandWork(false);
    else if (!e.target.closest(".work")) expandWork(false);
  });
  document.addEventListener("focusin", (e) => {
    if (!e.target.closest(".work")) expandWork(false);
    if (!e.target.closest("header")) expandNav(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!list.hidden) {
      expandWork(false);
      work.focus();
    } else if (nav.classList.contains("open")) {
      expandNav(false);
      menu.focus();
    }
  });
  const sections = $$("main section");
  const header = $("header");
  function spy() {
    header.classList.toggle("scrolled", scrollY > 20);
    let current =
      sections.filter((s) => s.getBoundingClientRect().top <= innerHeight * 0.36).pop() ||
      sections[0];
    if (document.documentElement.scrollHeight - scrollY - innerHeight < 4)
      current = sections.at(-1);
    if (header.dataset.section === current.id) return;
    header.dataset.section = current.id;
    $$("header [aria-current]").forEach((el) => el.removeAttribute("aria-current"));
    $(`header a[href="#${current.id}"]:not(.logo)`)?.setAttribute("aria-current", "location");
    if (p.sides.some((x) => x.id === current.id)) work.setAttribute("aria-current", "location");
  }
  addEventListener("scroll", spy, { passive: true });
  addEventListener("resize", spy);
  spy();

  const dialog = $("dialog");
  let index, group;
  dialog.innerHTML = `<button class="close circle" aria-label="Close viewer" autofocus>${icon("close")}</button>
    <button class="prev circle" aria-label="Previous image">${icon("down")}</button>
    <figure><img alt=""><figcaption aria-live="polite"></figcaption></figure>
    <button class="next circle" aria-label="Next image">${icon("down")}</button>`;
  function display(offset) {
    const items = galleries[group];
    index = (index + offset + items.length) % items.length;
    const photo = items[index],
      img = $("figure img");
    img.alt = photo.alt;
    img.src = photo.src;
    if (group === "photos" && photo.thumb) {
      img.style.background = "url(" + JSON.stringify(photo.thumb) + ") center / contain no-repeat";
      img.onload = () => {
        img.style.background = "";
      };
    } else img.style.background = "";
    const link =
      photo.post && instagram
        ? instagram.replace(/\/$/, "") + "/p/" + photo.post + "/"
        : photo.file;
    $("figcaption").innerHTML =
      `${group === "photos" ? `<small>${index + 1} / ${items.length}</small>` : ""}${escape(photo.title || photo.alt)}${link ? ext(link, photo.post ? "Instagram" : "Drive") : ""}`;
    $$(".prev,.next").forEach((btn) => (btn.hidden = items.length < 2));
  }
  $$(".photo-filters button").forEach(
    (btn, i) =>
      (btn.onclick = () => {
        if (btn.getAttribute("aria-pressed") === "true") return;
        $$(".photo-filters button").forEach((button) =>
          button.setAttribute("aria-pressed", button === btn),
        );
        const filter = photoFilters[i];
        galleries.photos = filter.photos;
        const grid = $("#photographs");
        grid.innerHTML = photoGrid();
        $("#photo-status").textContent = filter.title + ", " + filter.photos.length + " photos";
        if (!document.documentElement.classList.contains("still"))
          grid.animate(
            [
              { opacity: 0.35, transform: "translateY(5px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 260 },
          );
        spy();
      }),
  );
  $("main").addEventListener("click", (e) => {
    const btn = e.target.closest(".media");
    if (!btn) return;
    index = Number(btn.dataset.index);
    group = btn.dataset.group;
    display(0);
    dialog.showModal();
    dispatchEvent(new Event("vieweropen"));
    document.body.classList.add("locked");
  });
  $(".close").onclick = () => dialog.close();
  dialog.onclose = () => document.body.classList.remove("locked");
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
  $(".prev").onclick = () => display(-1);
  $(".next").onclick = () => display(1);
  dialog.onkeydown = (e) => {
    if (e.key === "ArrowRight") display(1);
    if (e.key === "ArrowLeft") display(-1);
  };
  let start;
  dialog.ontouchstart = (e) => (start = e.touches[0].clientX);
  dialog.ontouchend = (e) => {
    const d = e.changedTouches[0].clientX - start;
    if (Math.abs(d) > 65 && e.target.tagName === "IMG") display(d < 0 ? 1 : -1);
  };

  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const motion = $(".motion");
  let paused = false,
    role = 0,
    timer;
  function updateMotion() {
    const still = paused || reduce.matches;
    document.documentElement.classList.toggle("still", still);
    motion.hidden = reduce.matches;
    motion.innerHTML = icon(still ? "play" : "pause");
    motion.setAttribute("aria-label", still ? "Resume motion" : "Pause motion");
    clearInterval(timer);
    if (!still)
      timer = setInterval(() => {
        if (document.hidden || scrollY > innerHeight) return;
        role = (role + 1) % p.roles.length;
        const el = $("#role");
        el.textContent = p.roles[role];
        el.animate(
          [
            { opacity: 0.68, transform: "translateY(4px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 300, easing: "ease-out" },
        );
      }, p.roleInterval);
    dispatchEvent(new Event("motionchange"));
  }
  motion.onclick = () => {
    paused = !paused;
    updateMotion();
  };
  reduce.addEventListener("change", updateMotion);
  updateMotion();
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove("waiting");
            observer.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px 5% 0px" },
    );
    $$(".reveal").forEach((el) => {
      el.classList.add("waiting");
      observer.observe(el);
    });
  }
  if (location.hash)
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
})();
