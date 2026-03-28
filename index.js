document.addEventListener("DOMContentLoaded", () => {
  // Asignar clases de animación dinámicamente
  const elementosARevelar = [
    ".section-label",
    ".section-title",
    ".concepto-item",
    ".color-block",
    ".tipo-block",
    ".flyer-1",
    ".flyer-2",
    ".flyer-3",
    ".flyer-meta-item",
    ".voz-block",
    ".cierre-title",
    ".cierre-sub",
  ];

  elementosARevelar.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, index) => {
      el.classList.add("reveal");
      if (selector !== ".section-label" && selector !== ".section-title") {
        const delay = (index % 4) + 1;
        el.classList.add(`delay-${delay}`);
      }
    });
  });

  // Intersection Observer para revelar al hacer scroll
  const reveals = document.querySelectorAll(".reveal");
  const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  reveals.forEach((element) => {
    revealOnScroll.observe(element);
  });
});
