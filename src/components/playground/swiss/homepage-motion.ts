import { lineMaskBands } from './line-mask';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const page = document.documentElement;

async function revealHero() {
  const title = document.querySelector<HTMLElement>('.hero h1');
  const mask = document.querySelector<SVGClipPathElement>('#hero-line-mask');
  if (!title || !mask || page.dataset.heroMotion !== 'pending') return;

  await document.fonts.ready;
  if (reducedMotion.matches || page.dataset.heroMotion !== 'pending') return;

  const bounds = title.getBoundingClientRect();
  const bands = lineMaskBands(title);
  if (!bands.length) {
    delete page.dataset.heroMotion;
    return;
  }

  bands.forEach((band, index) => band.style.setProperty('--line-delay', `${index * 85}ms`));
  mask.replaceChildren(...bands);

  const resize = new ResizeObserver(() => {
    const current = title.getBoundingClientRect();
    if (current.width !== bounds.width || current.height !== bounds.height) finish();
  });
  function finish() {
    resize.disconnect();
    reducedMotion.removeEventListener('change', finish);
    delete page.dataset.heroMotion;
    mask?.replaceChildren();
  }

  bands[bands.length - 1].addEventListener('animationend', finish, { once: true });
  reducedMotion.addEventListener('change', finish, { once: true });
  resize.observe(title);
  page.dataset.heroMotion = 'playing';
}

void revealHero();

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
