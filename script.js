// Fill these in to show contact buttons on the site.
const CONTACT = {
  phone: "+96181015277",
  phoneDisplay: "+961 81 015 277",
  email: "",
  instagram: "",
  linkedin: "",
  behance: "",
};

const ROLES = ["UI/UX designer", "graphic designer", "digital media creative", "freelance designer"];

function renderContact() {
  const container = document.getElementById("contact-actions");
  const phoneDigits = CONTACT.phone.replace(/\D/g, "");
  const links = [
    CONTACT.phone && { href: `https://wa.me/${phoneDigits}`, label: "WhatsApp me", primary: true },
    CONTACT.phone && { href: `tel:${CONTACT.phone}`, label: `Call ${CONTACT.phoneDisplay}` },
    CONTACT.email && { href: `mailto:${CONTACT.email}`, label: "Email me" },
    CONTACT.instagram && { href: CONTACT.instagram, label: "Instagram" },
    CONTACT.linkedin && { href: CONTACT.linkedin, label: "LinkedIn" },
    CONTACT.behance && { href: CONTACT.behance, label: "Behance" },
  ].filter(Boolean);

  if (links.length === 0) {
    container.innerHTML = '<span class="contact__soon">Contact details coming soon ✦</span>';
    return;
  }

  container.innerHTML = links
    .map(({ href, label, primary }) => {
      const external = href.startsWith("http") ? ' target="_blank" rel="noopener"' : "";
      const cls = primary ? "btn btn--light" : "btn btn--outline-light";
      return `<a class="${cls}" href="${href}"${external}>${label} <span class="btn__arrow">→</span></a>`;
    })
    .join("");
}

function setupRotator() {
  const word = document.querySelector(".rotator__word");
  if (!word || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let index = 0;
  setInterval(() => {
    word.classList.add("is-out");
    setTimeout(() => {
      index = (index + 1) % ROLES.length;
      word.textContent = ROLES[index];
      word.classList.remove("is-out");
      word.classList.add("is-in");
      requestAnimationFrame(() => requestAnimationFrame(() => word.classList.remove("is-in")));
    }, 450);
  }, 2600);
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    observer.observe(el);
  });
}

function setupNav() {
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.getElementById("mobile-menu");

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setOpen(menu.hidden));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));
}

function setupCursor() {
  const cursor = document.querySelector(".cursor");
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  let x = 0, y = 0, cx = 0, cy = 0;
  window.addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; });
  const loop = () => {
    cx += (x - cx) * 0.2;
    cy += (y - cy) * 0.2;
    cursor.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(loop);
  };
  loop();
  document.querySelectorAll("a, button, .card, .project").forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
  });
}

function setupCardGlow() {
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("mouseenter", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
renderContact();
setupRotator();
setupReveal();
setupNav();
setupCursor();
setupCardGlow();
