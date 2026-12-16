// Only animate on entry; nothing is hidden while waiting for the observer.
if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      target.classList.add('reveal');
    }
  });

  const sections = document.querySelectorAll('.features article, .section-heading, .menu-card, .about');
  for (const section of sections) {
    // Leave already-visible content alone, including on deep links.
    if (section.getBoundingClientRect().top >= window.innerHeight) observer.observe(section);
  }
}
