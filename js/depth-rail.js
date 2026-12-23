/** Marks the year of the layer on screen. Returns a function that stops watching. */
export function initRail(rail, layers) {
  const links = [...rail.querySelectorAll('a')];
  const mark = (current) => {
    rail.style.setProperty('--i', current);
    links.forEach((link, i) => (i === current ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current')));
  };
  // A thin line near the top: only one layer crosses it, and it is the one a year link jumps to
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) mark(layers.indexOf(entry.target));
  }, { rootMargin: '-15% 0px -84% 0px' });
  layers.forEach((layer) => observer.observe(layer));
  rail.style.setProperty('--n', links.length);
  mark(0);
  return () => observer.disconnect();
}
