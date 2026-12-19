(() => {
  const nav = document.querySelector(".btf-nav");
  if (!nav) return;

  const linksContainer = nav.querySelector(".btf-nav-links");
  const toggle = nav.querySelector(".btf-nav-menu-toggle");
  const currentPage = linksContainer?.dataset.page;

  nav.querySelectorAll(".btf-nav-link").forEach(link => {
    const active = link.dataset.nav === currentPage;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  const isMobile = () => window.matchMedia("(max-width: 700px)").matches;
  const setMobileExpanded = expanded => {
    nav.classList.toggle("mobile-expanded", expanded);
    nav.setAttribute("aria-expanded", String(expanded));
  };

  // On phones the first tap expands the compact rail.
  // A second tap on a destination follows its link.
  nav.querySelectorAll(".btf-nav-link").forEach(link => {
    link.addEventListener("click", event => {
      if (!isMobile()) return;

      if (!nav.classList.contains("mobile-expanded")) {
        event.preventDefault();
        setMobileExpanded(true);
      } else {
        setMobileExpanded(false);
      }
    });
  });

  // Tapping the empty rail area also opens/closes it.
  nav.addEventListener("click", event => {
    if (!isMobile()) return;
    if (event.target.closest(".btf-nav-link")) return;
    if (event.target.closest(".btf-nav-menu-toggle")) return;
    setMobileExpanded(!nav.classList.contains("mobile-expanded"));
  });

  // Close when tapping outside or pressing Escape.
  document.addEventListener("click", event => {
    if (isMobile() && !nav.contains(event.target)) {
      setMobileExpanded(false);
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMobileExpanded(false);
  });

  // Reset to compact mode when crossing back to desktop.
  window.addEventListener("resize", () => {
    if (!isMobile()) setMobileExpanded(false);
  });

  const updateScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 24);
  updateScroll();
  window.addEventListener("scroll", updateScroll, { passive: true });
})();
