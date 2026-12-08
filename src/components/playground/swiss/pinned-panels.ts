export function setupPinnedPanels(section: HTMLElement) {
  const run = section.querySelector<HTMLElement>('.engagement-panels-run');
  const stage = section.querySelector<HTMLElement>('.engagement-panels-stage');
  const track = section.querySelector<HTMLElement>('.engagement-panel-track');
  const controls = section.querySelector<HTMLElement>('[data-panel-controls]');
  const previous = controls?.querySelector<HTMLButtonElement>('[data-panel-previous]');
  const next = controls?.querySelector<HTMLButtonElement>('[data-panel-next]');

  if (run && stage && track && controls) {
    const panels = [...track.querySelectorAll<HTMLElement>('.engagement-panel')];
    const rails = [...section.querySelectorAll<HTMLButtonElement>('.engagement-panel-number')];
    const actions = [...track.querySelectorAll<HTMLElement>('[data-panel-focus], .engagement-panel-action')];
    if (!rails.length) return;
    const desktop = matchMedia('(width > 57rem) and (height > 43.75rem) and (prefers-reduced-motion: no-preference)');

    interface Layout {
      inset: number;
      travel: number;
      hold: number;
      range: number;
      stops: number[];
    }

    let layout: Layout | undefined;
    let scrollOffset = 0;
    let previousIndex = -1;
    let nextIndex = -1;
    let frame = 0;
    let transferringFocus = false;

    const clampProgress = (value: number) => Math.max(0, Math.min(1, value));
    const startAt = (inset: number) => window.scrollY + run.getBoundingClientRect().top - inset;
    const focusWithoutNavigation = (element: HTMLElement) => {
      transferringFocus = true;
      element.focus({ preventScroll: true });
      transferringFocus = false;
    };

    const updateProgress = () => {
      if (!layout) return;
      const { inset, travel, range, stops } = layout;
      scrollOffset = inset - run.getBoundingClientRect().top;
      const position = clampProgress(scrollOffset / travel) * range;
      track.scrollLeft = position;
      previousIndex = stops.findLastIndex(stop => stop < position - 1);
      nextIndex = stops.findIndex(stop => stop > position + 1);
      previous?.setAttribute('aria-disabled', String(previousIndex < 0));
      next?.setAttribute('aria-disabled', String(nextIndex < 0));

      rails.forEach((rail, index) => {
        const span = stops[index + 1] - stops[index];
        const fold = span > 1 ? clampProgress((position - stops[index]) / (span - 1)) : 0;
        panels[index].style.setProperty('--panel-fold', String(fold));

        const action = actions[index];
        if (fold === 1 && rail.disabled) {
          rail.disabled = false;
          rail.removeAttribute('aria-hidden');
          action.tabIndex = -1;
          if (document.activeElement === action) focusWithoutNavigation(rail);
        } else if (fold < 1 && !rail.disabled) {
          if (action instanceof HTMLAnchorElement) action.removeAttribute('tabindex');
          if (document.activeElement === rail) focusWithoutNavigation(action);
          rail.disabled = true;
          rail.setAttribute('aria-hidden', 'true');
        }
      });
    };

    const navigate = (index: number, behavior: ScrollBehavior) => {
      if (!layout || index < 0) return;
      const offset = layout.stops[index] / layout.range * layout.travel;
      window.scrollTo({ top: startAt(layout.inset) + offset, behavior });
      if (behavior === 'instant') updateProgress();
    };

    const showStatic = () => {
      const oldLayout = layout;
      const active = document.activeElement;
      layout = undefined;
      delete section.dataset.pinned;
      controls.hidden = true;
      track.scrollLeft = 0;
      rails.forEach((rail, index) => {
        rail.disabled = true;
        rail.setAttribute('aria-hidden', 'true');
        panels[index].style.removeProperty('--panel-fold');
        if (actions[index] instanceof HTMLAnchorElement) actions[index].removeAttribute('tabindex');
      });
      if (oldLayout && scrollOffset >= 0 && scrollOffset <= oldLayout.travel + oldLayout.hold) {
        const position = clampProgress(scrollOffset / oldLayout.travel) * oldLayout.range;
        const index = oldLayout.stops.findLastIndex(stop => stop <= position + 1);
        const panelTop = panels[index].getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: panelTop - oldLayout.inset, behavior: 'instant' });
        if (active && (controls.contains(active) || rails.some(rail => rail === active))) {
          focusWithoutNavigation(actions[index]);
        }
      }
    };

    const measure = () => {
      if (!desktop.matches) {
        if (section.hasAttribute('data-pinned')) showStatic();
        return;
      }

      const oldLayout = layout;
      const height = window.innerHeight;
      const readingLine = height * .35;
      const staticIndex = !oldLayout && run.getBoundingClientRect().top < 0
        ? panels.findIndex(panel => {
            const { top, bottom } = panel.getBoundingClientRect();
            return top <= readingLine && bottom > readingLine;
          })
        : -1;

      section.dataset.pinned = '';
      controls.hidden = false;
      const stageHeight = stage.getBoundingClientRect().height;
      const range = track.scrollWidth - track.clientWidth;
      if (stageHeight >= height || range <= 0) {
        showStatic();
        return;
      }

      const interval = section.closest<HTMLElement>('.interval') ?? section;
      const sectionPadding = parseFloat(getComputedStyle(interval).paddingBlockStart);
      const inset = Math.min((height - stageHeight) / 2, sectionPadding);
      const travel = Math.min(range, height * 1.5);
      const hold = height * .45;
      const railWidth = rails[0].getBoundingClientRect().width;
      const panelWidth = panels[0].getBoundingClientRect().width;
      const stops = rails.map((_, index) => index * (panelWidth - railWidth));
      if (panels.length === rails.length) stops[stops.length - 1] = range;
      else stops.push(range);
      layout = { inset, travel, hold, range, stops };
      section.style.setProperty('--panel-stage-height', `${stageHeight}px`);
      section.style.setProperty('--panel-viewport-inset', `${inset}px`);
      section.style.setProperty('--panel-scroll-distance', `${travel + hold}px`);

      if (oldLayout && scrollOffset >= 0 && scrollOffset <= oldLayout.travel + oldLayout.hold) {
        // Preserve the reading position through changes in viewport dimensions.
        const progress = clampProgress(scrollOffset / oldLayout.travel);
        const endProgress = clampProgress((scrollOffset - oldLayout.travel) / oldLayout.hold);
        const top = startAt(inset) + progress * travel + endProgress * hold;
        if (Math.abs(top - window.scrollY) > 1) window.scrollTo({ top, behavior: 'instant' });
      } else if (staticIndex > 0) {
        navigate(staticIndex, 'instant');
      }

      updateProgress();
    };

    previous?.addEventListener('click', () => navigate(previousIndex, 'smooth'));
    next?.addEventListener('click', () => navigate(nextIndex, 'smooth'));
    rails.forEach((rail, index) => {
      rail.addEventListener('click', event => {
        navigate(index, event.detail === 0 ? 'instant' : 'smooth');
        focusWithoutNavigation(actions[index]);
      });
    });

    track.addEventListener('focusin', event => {
      if (transferringFocus || !(event.target instanceof HTMLAnchorElement) || !event.target.matches(':focus-visible')) return;
      navigate(actions.indexOf(event.target), 'instant');
    });

    window.addEventListener('scroll', () => {
      if (!layout || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        updateProgress();
      });
    }, { passive: true });
    window.addEventListener('resize', measure);
    desktop.addEventListener('change', measure);
    new ResizeObserver(measure).observe(stage);
    measure();
  }
}
