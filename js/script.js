/* =========================================
   AEGIS VOICE
   MAIN JAVASCRIPT
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");

      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // CLOSE MENU AFTER CLICKING A LINK
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    // CLOSE MENU WHEN CLICKING OUTSIDE
    document.addEventListener("click", event => {
      if (
        !menuToggle.contains(event.target) &&
        !navLinks.contains(event.target)
      ) {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

  }


  // AUTOMATIC COPYRIGHT YEAR
  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  // SCROLL REVEAL ANIMATION
  const revealElements = document.querySelectorAll(
    ".section-heading, .feature-card, .step-card, .use-card, .status-card, .goal-content"
  );

  revealElements.forEach(element => {
    element.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }


  // NAVBAR SCROLL EFFECT
  const navbar = document.querySelector(".navbar");

  function updateNavbar() {
    if (!navbar) return;

    navbar.classList.toggle(
      "scrolled",
      window.scrollY > 30
    );
  }

  updateNavbar();

  window.addEventListener("scroll", updateNavbar, {
    passive: true
  });


  // ACTIVE NAVIGATION LINK
  const sections = document.querySelectorAll(
    "main section[id]"
  );

  const navItems = document.querySelectorAll(
    '.nav-links a[href^="#"]'
  );

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            const activeId = entry.target.id;

            navItems.forEach(link => {

              const isActive =
                link.getAttribute("href") === "#" + activeId;

              link.classList.toggle("active-link", isActive);

            });

          }

        });

      },
      {
        threshold: 0.35
      }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

  }


  // HERO TAGLINE ANIMATION
  const heroTitle = document.querySelector(".hero h1");

  if (heroTitle) {
    heroTitle.classList.add("hero-loaded");
  }


  // EXTERNAL LINKS SECURITY
  document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.setAttribute("rel", "noopener noreferrer");
  });


  // CONSOLE BRANDING
  console.log(
    "%c AEGIS VOICE ",
    "background:#FF7138;color:#151515;padding:8px 14px;font-weight:bold;border-radius:5px;"
  );

  console.log(
    "%c Your Voice. Your Shield.",
    "color:#F5BD55;font-size:14px;font-weight:bold;"
  );

});
