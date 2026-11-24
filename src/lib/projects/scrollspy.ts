/**
 * Initializes scrollspy behavior for the dossier section navigation.
 * Uses CSS `scroll-target-group: auto` + `:target-current` when supported,
 * with `IntersectionObserver` fallback for browsers without native support.
 */
export function initDossierScrollspy(): void {
  const nav = document.querySelector<HTMLElement>('[data-dossier-nav]');
  if (!nav || nav.dataset.scrollspyReady === 'true') {
    return;
  }
  nav.dataset.scrollspyReady = 'true';

  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
  if (links.length === 0) {
    return;
  }

  const supportsNative =
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('scroll-target-group: auto');

  if (supportsNative) {
    const syncAriaCurrent = () => {
      const currentLink = nav.querySelector<HTMLAnchorElement>('a:target-current');
      for (const link of links) {
        link.setAttribute('aria-current', link === currentLink ? 'true' : 'false');
      }
    };

    syncAriaCurrent();
    document.addEventListener('scrollend', syncAriaCurrent, { passive: true });
    return;
  }

  const sections = links
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter((section): section is HTMLElement => section !== null);

  if (sections.length === 0) {
    return;
  }

  const setActive = (activeId: string) => {
    for (const link of links) {
      const isActive = link.getAttribute('href') === `#${activeId}`;
      link.classList.toggle('target-current', isActive);
      link.setAttribute('aria-current', isActive ? 'true' : 'false');
    }
  };

  // Initialize first section as active on load
  setActive(sections[0].id);

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      }
    },
    {
      rootMargin: '-25% 0px -60% 0px',
      threshold: 0,
    },
  );

  for (const section of sections) {
    observer.observe(section);
  }
}
