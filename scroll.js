const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !motionPreference.matches) {
  const revealGroups = [
    '.intro-inner > *',
    '.section-heading',
    '.experience',
    '.story > .section > .eyebrow, .story > .section > h2',
    '.story-panel',
    '.menu-grid article',
    '.gallery-grid figure',
    '.visit-inner > div',
  ];

  const observer = new IntersectionObserver((entries) => {
    let order = 0;

    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      const element = entry.target;
      element.style.setProperty('--reveal-delay', `${Math.min(order++, 3) * 55}ms`);
      element.classList.add('scroll-reveal');
      observer.unobserve(element);
    }
  }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });

  for (const element of document.querySelectorAll(revealGroups.join(', '))) {
    // Animate incoming content only. Deep links and restored scroll positions stay settled.
    if (element.getBoundingClientRect().top >= window.innerHeight) {
      observer.observe(element);
    }
  }

  motionPreference.addEventListener('change', ({ matches }) => {
    if (matches) observer.disconnect();
  });
}
