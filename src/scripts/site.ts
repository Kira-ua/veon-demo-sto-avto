// Page behaviour: header state, mobile menu, service index (switcher on desktop, accordion on phone), call bar.
// Everything works on top of content that is already visible without scripts.

const desktop = window.matchMedia("(min-width: 60rem)");

/* Header: hairline after scrolling */
const header = document.querySelector<HTMLElement>("[data-header]");
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* Mobile menu */
const toggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
const nav = document.querySelector<HTMLElement>("[data-nav]");
if (toggle && nav) {
  const setOpen = (open: boolean, returnFocus = false) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    nav.style.overscrollBehavior = "contain";
    if (open) nav.querySelector<HTMLElement>("a, [tabindex='0']")?.focus();
    else if (returnFocus) toggle.focus();
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => {
    const link = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href^='#']");
    if (!link) return;
    const id = link.getAttribute("href")?.slice(1) ?? "";
    const target = id ? document.getElementById(id) : null;
    const wasOpen = nav.classList.contains("is-open");
    if (!target || !wasOpen) return;
    // Close the menu first, then scroll once the layout has settled (scroll-margin-top handles the header).
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        target.scrollIntoView({ block: "start" });
        history.pushState(null, "", `#${id}`);
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      });
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setOpen(false, true);
  });
  desktop.addEventListener("change", (e) => { if (e.matches) setOpen(false); });
}

/* Service index: one group open; on desktop one always stays open */
const index = document.querySelector<HTMLElement>("[data-svc]");
if (index) {
  const items = Array.from(index.querySelectorAll<HTMLElement>("[data-svc-item]"));
  const open = (target: HTMLElement | null) => {
    for (const item of items) {
      const on = item === target;
      item.classList.toggle("is-open", on);
      item.querySelector("button")?.setAttribute("aria-expanded", String(on));
    }
  };
  for (const item of items) {
    const btn = item.querySelector<HTMLButtonElement>("button");
    btn?.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      if (isOpen && desktop.matches) return;
      open(isOpen ? null : item);
      if (!desktop.matches && !isOpen) {
        const top = btn.getBoundingClientRect().top;
        if (top < 0) btn.scrollIntoView({ block: "start" });
      }
    });
  }
  desktop.addEventListener("change", (e) => {
    if (e.matches && !items.some((i) => i.classList.contains("is-open"))) open(items[0] ?? null);
  });
}

/* Call bar (phone): shown once the hero call band has left the screen */
const bar = document.querySelector<HTMLElement>("[data-call-bar]");
const band = document.querySelector<HTMLElement>("[data-hero-band]");
if (bar && band && "IntersectionObserver" in window) {
  bar.classList.add("is-hidden");
  const io = new IntersectionObserver(([entry]) => {
    if (!entry) return;
    const passed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    bar.classList.toggle("is-hidden", !passed);
  }, { rootMargin: "-72px 0px 0px 0px" }); // the band hidden behind the sticky header counts as passed
  io.observe(band);
}
