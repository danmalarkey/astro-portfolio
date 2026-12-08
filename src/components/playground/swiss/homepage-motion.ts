const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const artwork = document.querySelectorAll<SVGSVGElement | HTMLElement>('.approach-art, .shelf-cover');
  const observer = new IntersectionObserver(entries => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio < .25 || reducedMotion.matches) continue;

      observer.unobserve(target);
      (target as SVGSVGElement | HTMLElement).dataset.entrance = 'playing';
    }
  }, { threshold: .25 });

  for (const element of artwork) {
    element.dataset.entrance = 'pending';
    observer.observe(element);
  }

  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;

    observer.disconnect();
    artwork.forEach(element => delete element.dataset.entrance);
  });
}
