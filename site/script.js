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

// Draw irregular crema rings once. CSS moves the two prints, not individual points.
function makeBloom(side, phase) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('viewBox', '-240 -240 480 480');
  svg.classList.add('bloom', `bloom-${side}`);

  for (let ring = 0; ring < 15; ring++) {
    const contour = document.createElementNS(svg.namespaceURI, 'polygon');
    const points = [];
    for (let step = 0; step < 144; step++) {
      const angle = step * Math.PI / 72;
      const swirl = Math.sin(3 * angle + ring * 0.18 + phase);
      const ripple = Math.cos(5 * angle - ring * 0.12);
      const radius = (42 + ring * 11) * (1 + 0.1 * swirl + 0.04 * ripple);
      const x = radius * Math.cos(angle);
      const y = radius * Math.sin(angle) * 0.88;
      points.push(`${x.toFixed(2)},${y.toFixed(2)}`);
    }
    contour.setAttribute('points', points.join(' '));
    svg.append(contour);
  }
  document.body.prepend(svg);
}

makeBloom('left', 0);
makeBloom('right', Math.PI);
