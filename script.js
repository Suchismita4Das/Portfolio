const navigationLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id], footer[id]");
const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");
const sidebarClose = document.querySelector(".sidebar-close");
const navBackdrop = document.querySelector(".nav-backdrop");
const themeToggle = document.querySelector(".theme-toggle");
const contactForm = document.querySelector("#contact-form");
const emailCopyButton = document.querySelector(".email-copy");
const typedText = document.querySelector(".typed-text");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setActiveLink(sectionId) {
  navigationLinks.forEach((link) => {
    if (link.getAttribute("href") === `#${sectionId}`) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visibleSection = entries.find((entry) => entry.isIntersecting);
    if (visibleSection) setActiveLink(visibleSection.target.id);
  }, { rootMargin: "-20% 0px -65% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));

  if (!reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".section-block, .contact-section .section-heading, .contact-grid").forEach((item) => {
      item.classList.add("reveal-on-scroll");
      revealObserver.observe(item);
    });
  }
}

function closeMobileMenu({ restoreFocus = false } = {}) {
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  updateSidebarAccess();
  if (restoreFocus) menuToggle.focus();
}

function updateSidebarAccess() {
  const isMobile = window.matchMedia("(max-width: 760px)").matches;
  const isHidden = isMobile && !document.body.classList.contains("menu-open");
  sidebar.inert = isHidden;
  sidebar.setAttribute("aria-hidden", String(isHidden));
}

menuToggle.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  updateSidebarAccess();
  if (isOpen) sidebar.querySelector(".nav-links a").focus();
});

navigationLinks.forEach((link) => link.addEventListener("click", () => closeMobileMenu()));
sidebarClose.addEventListener("click", () => closeMobileMenu({ restoreFocus: true }));
navBackdrop.addEventListener("click", () => closeMobileMenu({ restoreFocus: true }));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
    closeMobileMenu({ restoreFocus: true });
  }
});
window.addEventListener("resize", updateSidebarAccess);
updateSidebarAccess();

function setTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light", isLight);
  themeToggle.innerHTML = isLight
    ? "<span aria-hidden=\"true\">◐</span> Dark mode"
    : "<span aria-hidden=\"true\">☼</span> Light mode";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
}

themeToggle.addEventListener("click", () => {
  setTheme(document.body.classList.contains("light") ? "dark" : "light");
});
setTheme(localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark");

emailCopyButton.addEventListener("click", async () => {
  const email = emailCopyButton.dataset.email;
  const copyStatus = document.querySelector(".copy-status");
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = "Email copied to clipboard.";
  } catch {
    copyStatus.textContent = `Email: ${email}`;
  }
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const subject = encodeURIComponent(`Portfolio message from ${formData.get("name")}`);
  const body = encodeURIComponent(
    `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`,
  );
  window.location.href = `mailto:30942724036.bca@ticollege.org?subject=${subject}&body=${body}`;
});

if (typedText && !reducedMotion) {
  const phrases = ["a BCA student", "an aspiring IT professional", "always learning"];
  let phraseIndex = 0;
  let characterIndex = phrases[0].length;
  let deleting = true;

  function typeNextCharacter() {
    const phrase = phrases[phraseIndex];
    characterIndex += deleting ? -1 : 1;
    typedText.textContent = phrase.slice(0, characterIndex);

    if (characterIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    } else if (characterIndex === phrases[phraseIndex].length) {
      deleting = true;
      window.setTimeout(typeNextCharacter, 1500);
      return;
    }

    window.setTimeout(typeNextCharacter, deleting ? 55 : 90);
  }

  window.setTimeout(typeNextCharacter, 1800);
}
