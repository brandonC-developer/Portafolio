import type { ProjectStatus } from '../../data/projects';

export interface ArchiveFilterState {
  status: ProjectStatus | 'all';
  technologies: Set<string>;
}

/**
 * Pure predicate used to evaluate whether a project row matches the active filters.
 */
export function matchesArchiveFilters(
  rowStatus: string,
  rowTechnologies: readonly string[],
  state: ArchiveFilterState,
): boolean {
  const statusMatches = state.status === 'all' || rowStatus === state.status;
  if (!statusMatches) {
    return false;
  }

  if (state.technologies.size === 0) {
    return true;
  }

  return rowTechnologies.some((tech) => state.technologies.has(tech));
}

function syncUrlParams(state: ArchiveFilterState): void {
  const url = new URL(window.location.href);

  if (state.status === 'all') {
    url.searchParams.delete('estado');
  } else {
    url.searchParams.set('estado', state.status);
  }

  if (state.technologies.size === 0) {
    url.searchParams.delete('tech');
  } else {
    url.searchParams.set('tech', Array.from(state.technologies).join(','));
  }

  window.history.replaceState(null, '', url.toString());
}

function readStateFromUrl(
  validStatuses: ReadonlySet<string>,
  validTechnologies: ReadonlySet<string>,
): ArchiveFilterState {
  const params = new URLSearchParams(window.location.search);
  const statusParam = params.get('estado');
  const techParam = params.get('tech');

  const status: ProjectStatus | 'all' =
    statusParam && validStatuses.has(statusParam)
      ? (statusParam as ProjectStatus)
      : 'all';

  const technologies = new Set<string>();
  if (techParam) {
    for (const raw of techParam.split(',')) {
      const trimmed = raw.trim();
      if (validTechnologies.has(trimmed)) {
        technologies.add(trimmed);
      }
    }
  }

  return { status, technologies };
}

/**
 * Initializes the /proyectos archive filter controls and binds them to table rows.
 * Safe to invoke on both initial load and Astro ClientRouter `astro:page-load`.
 */
export function initArchiveFilters(root: Document | HTMLElement = document): void {
  const container = root.querySelector<HTMLElement>('[data-archive-root]');
  if (!container || container.dataset.filtersInitialized === 'true') {
    return;
  }
  container.dataset.filtersInitialized = 'true';

  const statusButtons = Array.from(
    container.querySelectorAll<HTMLButtonElement>('[data-filter-status]'),
  );
  const techButtons = Array.from(
    container.querySelectorAll<HTMLButtonElement>('[data-filter-tech]'),
  );
  const resetButtons = Array.from(
    container.querySelectorAll<HTMLButtonElement>('[data-filter-reset]'),
  );
  const rows = Array.from(
    container.querySelectorAll<HTMLTableRowElement>('[data-project-row]'),
  );
  const emptyRow = container.querySelector<HTMLTableRowElement>('[data-archive-empty]');
  const liveCount = container.querySelector<HTMLElement>('[data-archive-count]');

  const validStatuses = new Set<string>(
    statusButtons
      .map((btn) => btn.dataset.filterStatus ?? '')
      .filter((val) => val !== '' && val !== 'all'),
  );
  const validTechnologies = new Set<string>(
    techButtons
      .map((btn) => btn.dataset.filterTech ?? '')
      .filter((val) => val !== ''),
  );

  const state = readStateFromUrl(validStatuses, validTechnologies);

  const applyFilters = (shouldSyncUrl: boolean): void => {
    let visibleCount = 0;

    for (const row of rows) {
      const rowStatus = row.dataset.status ?? '';
      const rowTechs = (row.dataset.techs ?? '')
        .split('|')
        .map((item) => item.trim())
        .filter(Boolean);

      const visible = matchesArchiveFilters(rowStatus, rowTechs, state);
      row.hidden = !visible;
      if (visible) {
        visibleCount += 1;
      }
    }

    if (emptyRow) {
      emptyRow.hidden = visibleCount > 0;
    }

    for (const btn of statusButtons) {
      const targetStatus = btn.dataset.filterStatus ?? 'all';
      const isActive = state.status === targetStatus;
      btn.setAttribute('aria-pressed', String(isActive));
      btn.classList.toggle('is-active', isActive);
    }

    for (const btn of techButtons) {
      const targetTech = btn.dataset.filterTech ?? '';
      const isActive = state.technologies.has(targetTech);
      btn.setAttribute('aria-pressed', String(isActive));
      btn.classList.toggle('is-active', isActive);
    }

    const hasActiveFilters = state.status !== 'all' || state.technologies.size > 0;
    for (const btn of resetButtons) {
      if (btn.closest('[data-archive-empty]') === null) {
        btn.hidden = !hasActiveFilters;
      }
    }

    if (liveCount) {
      const empty = liveCount.dataset.msgEmpty ?? '';
      const count = liveCount.dataset.msgCount ?? '';
      liveCount.textContent =
        visibleCount === 0
          ? empty
          : count.replace('{visible}', String(visibleCount)).replace('{total}', String(rows.length));
    }

    if (shouldSyncUrl) {
      syncUrlParams(state);
    }
  };

  for (const btn of statusButtons) {
    btn.addEventListener('click', () => {
      const nextStatus = btn.dataset.filterStatus ?? 'all';
      if (nextStatus === 'all' || state.status === nextStatus) {
        state.status = 'all';
      } else if (validStatuses.has(nextStatus)) {
        state.status = nextStatus as ProjectStatus;
      }
      applyFilters(true);
    });
  }

  for (const btn of techButtons) {
    btn.addEventListener('click', () => {
      const tech = btn.dataset.filterTech ?? '';
      if (!tech) return;

      if (state.technologies.has(tech)) {
        state.technologies.delete(tech);
      } else {
        state.technologies.add(tech);
      }
      applyFilters(true);
    });
  }

  for (const btn of resetButtons) {
    btn.addEventListener('click', () => {
      state.status = 'all';
      state.technologies.clear();
      applyFilters(true);
    });
  }

  applyFilters(false);
}
