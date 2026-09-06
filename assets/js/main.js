(() => {
  const revealSelector = [
    ".irrigation-hero .hero-copy > *",
    ".page-hero > .eyebrow",
    ".page-hero > h1",
    ".page-hero > .lede",
    ".section-heading > *",
    ".system-overview > *",
    ".survey-note > *",
    ".repairs-intro > *",
    ".quote-section > *",
    ".about-grid > *",
    ".booking-summary > *",
    ".contact-layout > *",
    ".faq > *",
    ".survey-cta > *",
    ".safety-grid > *",
    ".system-detail > *",
    ".system-feature-image",
    ".benefit-grid > article",
    ".repair-grid > article",
    ".values-grid > article",
    ".detailed-process li",
    ".legal > *",
    ".final-cta > *",
    ".footer-grid > *",
    ".footer-bottom > *",
  ].join(",");

  const start = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.body.classList.add("scroll-reveal-ready");

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }, {
      rootMargin: "0px 0px -9%",
      threshold: 0.08,
    });

    const prepare = (root = document) => {
      const targets = root.querySelectorAll?.(revealSelector) ?? [];
      for (const target of targets) {
        if (target.dataset.scrollRevealReady === "true") continue;

        const siblings = [...target.parentElement.children].filter((item) => item.matches(revealSelector));
        const siblingIndex = Math.max(0, siblings.indexOf(target));

        target.dataset.scrollRevealReady = "true";
        target.classList.add("scroll-reveal");
        target.style.setProperty("--reveal-delay", `${Math.min(siblingIndex, 5) * 70}ms`);
        observer.observe(target);
      }
    };

    prepare();

    new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE) prepare(node);
        }
      }
    }).observe(document.body, { childList: true, subtree: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
