import { useEffect } from 'react';

/**
 * Re-creates the original vanilla-JS "scroll reveal" behaviour:
 * any element with the (module-scoped) "reveal" class inside `containerRef`
 * fades/slides into view (with an optional data-delay) the first time it
 * enters the viewport, then stops being observed.
 *
 * Also fills any "skill-fill" bars using their --pct CSS variable,
 * matching the original about-script.js behaviour.
 *
 * `styles` must be the CSS-module object for the page calling this hook,
 * since with CSS Modules the real class names are hashed at build time
 * (e.g. "reveal" -> "About_reveal__a1b2c") and a plain ".reveal" selector
 * would never match anything.
 */
export default function useReveal(containerRef, styles, deps = []) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const revealClass = styles.reveal;
    const visibleClass = styles.visible;
    const skillFillClass = styles['skill-fill'];

    const revealEls = revealClass ? root.querySelectorAll('.' + CSS.escape(revealClass)) : [];
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = parseInt(el.dataset.delay || '0', 10);
          setTimeout(() => el.classList.add(visibleClass), delay);
          revealObserver.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const skillFills = skillFillClass ? root.querySelectorAll('.' + CSS.escape(skillFillClass)) : [];
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const fill = entry.target;
          const pct = fill.style.getPropertyValue('--pct') || '0%';
          setTimeout(() => {
            fill.style.width = pct;
          }, 200);
          skillObserver.unobserve(fill);
        });
      },
      { threshold: 0.3 }
    );
    skillFills.forEach((fill) => skillObserver.observe(fill));

    return () => {
      revealObserver.disconnect();
      skillObserver.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
