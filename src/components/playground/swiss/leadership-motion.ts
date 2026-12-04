import { expressions, formations, initialDots, initialExpression, matrixSize } from './leadership-formations';
import type { Expression } from './leadership-formations';

const fadeDuration = 540;
const holdDuration = 1900;
const shadeSteps = 48;

interface Transition {
  from: Float32Array;
  target: Uint8Array;
  delays: Float32Array;
  duration: number;
  emphasize: boolean;
  elapsed: number;
}

function eased(progress: number) {
  const t = Math.max(0, Math.min(1, progress));
  return t * t * (3 - 2 * t);
}

export function connectLeadershipMatrix(section: HTMLElement) {
  const matrix = section.querySelector<SVGSVGElement>('[data-leadership-matrix]');
  const topics = section.querySelector<HTMLElement>('.focus-register');
  const pause = section.querySelector<HTMLButtonElement>('[data-matrix-pause]');
  if (!matrix || !topics || !pause) return;

  const dots = [...matrix.querySelectorAll('circle')];
  const tones = Float32Array.from(dots, (_, index) => Number(initialDots.has(index)));
  const painted = Uint8Array.from(tones, tone => tone * shadeSteps);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  let expression: Expression = initialExpression;
  let variant = 0;
  let selected: Expression | null = null;
  let hovered: Expression | null = null;
  let focused: Expression | null = null;
  let touched: Expression | null = null;
  let transition: Transition | null = null;
  let held = 0;
  let frame = 0;
  let lastTime = 0;
  let paused = false;
  let inView = false;

  function paint(index: number, tone: number) {
    tones[index] = tone;
    const shade = Math.round(tone * shadeSteps);
    if (painted[index] === shade) return;
    painted[index] = shade;
    dots[index].style.setProperty('--dot-tone', String(shade / shadeSteps));
  }

  function updateClock() {
    const hasMotion = transition || !selected || expression === 'reconfiguration';
    if (paused || reduced.matches || !inView || document.hidden || !hasMotion) {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    } else if (!frame) {
      frame = requestAnimationFrame(tick);
    }
  }

  function show(next: Expression, nextVariant = 0, emphasize = false) {
    expression = next;
    variant = nextVariant;
    matrix!.dataset.expression = next;
    held = 0;

    const steps = formations[next][nextVariant];
    const target = new Uint8Array(dots.length);
    const delays = new Float32Array(dots.length);
    const spread = next === 'reconfiguration' ? 1450 : 1800;

    steps.forEach((step, index) => {
      for (const dot of step) {
        if (target[dot]) continue;
        target[dot] = 1;
        delays[dot] = spread * index / (steps.length - 1);
      }
    });

    if (reduced.matches || paused) {
      transition = null;
      target.forEach((tone, index) => paint(index, tone));
    } else {
      for (let index = 0; index < dots.length; index++) {
        if (target[index]) continue;
        const row = Math.floor(index / matrixSize);
        const column = index % matrixSize;
        delays[index] = spread * .78 * (row + column) / (2 * (matrixSize - 1));
      }
      transition = { from: tones.slice(), target, delays, duration: spread + fadeDuration, emphasize, elapsed: 0 };
    }
    updateClock();
  }

  function paintTransition(motion: Transition, delta: number) {
    motion.elapsed += delta;
    for (let index = 0; index < dots.length; index++) {
      const from = motion.from[index];
      const to = motion.target[index];
      const progress = (motion.elapsed - motion.delays[index]) / fadeDuration;

      if (motion.emphasize && to && from > .65) {
        const low = .28;
        const tone = progress < .42
          ? from + (low - from) * eased(progress / .42)
          : low + (1 - low) * eased((progress - .42) / .58);
        paint(index, tone);
      } else if (from !== to) {
        paint(index, from + (to - from) * eased(progress));
      }
    }
    if (motion.elapsed >= motion.duration) transition = null;
  }

  function nextExpression() {
    return expressions[(expressions.indexOf(expression) + 1) % expressions.length];
  }

  function tick(now: number) {
    frame = 0;
    const delta = lastTime ? Math.min(now - lastTime, 80) : 0;
    lastTime = now;

    if (transition) {
      paintTransition(transition, delta);
    } else {
      held += delta;
      if (held >= holdDuration) {
        if (selected === 'reconfiguration') {
          show(expression, (variant + 1) % formations.reconfiguration.length);
        } else if (!selected) {
          if (expression === 'reconfiguration' && variant === 0) show(expression, 1);
          else show(nextExpression());
        }
      }
    }
    updateClock();
  }

  function topicAt(target: EventTarget | null): Expression | null {
    if (!(target instanceof Element)) return null;
    const topic = target.closest<HTMLElement>('[data-leadership-expression]');
    return topics!.contains(topic) ? topic?.dataset.leadershipExpression as Expression : null;
  }

  function updateSelection() {
    const next = hovered ?? touched ?? focused;
    if (next === selected) return;
    selected = next;
    show(next ?? nextExpression(), 0, Boolean(next && next !== 'reconfiguration'));
  }

  topics.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch') return;
    hovered = topicAt(event.target);
    updateSelection();
  });
  topics.addEventListener('pointerout', event => {
    if (event.pointerType === 'touch') return;
    hovered = topicAt(event.relatedTarget);
    updateSelection();
  });
  topics.addEventListener('focusin', event => {
    focused = topicAt(event.target);
    if (event.target instanceof Element && event.target.matches(':focus-visible')) touched = null;
    updateSelection();
  });
  topics.addEventListener('focusout', event => {
    focused = topicAt(event.relatedTarget);
    updateSelection();
  });
  document.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch') return;
    touched = topicAt(event.target);
    updateSelection();
  });

  pause.addEventListener('click', () => {
    paused = !paused;
    pause.textContent = paused ? 'Resume animation' : 'Pause animation';
    updateClock();
  });
  pause.hidden = reduced.matches;
  reduced.addEventListener('change', () => {
    pause.hidden = reduced.matches;
    if (reduced.matches) show(expression, variant);
    else updateClock();
  });
  document.addEventListener('visibilitychange', updateClock);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    updateClock();
  }).observe(matrix);
}
