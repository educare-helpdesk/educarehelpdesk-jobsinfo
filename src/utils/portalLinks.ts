export const SCHOOL_SYSTEM_TAB = 'school-system';
export const ADMISSION_FORM_TAB = 'school-admission-form';

const TAB_ALIASES: Record<string, string> = {
  school: SCHOOL_SYSTEM_TAB,
  'school-portal': SCHOOL_SYSTEM_TAB,
  'school-system': SCHOOL_SYSTEM_TAB,
  ekgs: SCHOOL_SYSTEM_TAB,
  admission: ADMISSION_FORM_TAB,
  admissions: ADMISSION_FORM_TAB,
  'admission-form': ADMISSION_FORM_TAB,
  'online-admission': ADMISSION_FORM_TAB,
  'school-admission': ADMISSION_FORM_TAB,
  'school-admission-form': ADMISSION_FORM_TAB,
};

export function resolveTabId(raw: string | null | undefined, validIds: Set<string>): string | null {
  if (!raw) return null;
  const cleaned = raw.trim().toLowerCase();
  if (!cleaned) return null;
  if (validIds.has(cleaned)) return cleaned;
  const aliased = TAB_ALIASES[cleaned];
  if (aliased && validIds.has(aliased)) return aliased;
  return null;
}

export function resolveInitialTabFromLocation(validIds: string[], fallback = 'programs'): string {
  if (typeof window === 'undefined') return fallback;
  const idSet = new Set(validIds);
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = resolveTabId(params.get('tab'), idSet);
    if (fromQuery) return fromQuery;

    const hashRaw = window.location.hash.replace(/^#\/?/, '');
    const fromHash = resolveTabId(hashRaw, idSet);
    if (fromHash) return fromHash;
  } catch {
    // Ignore malformed URLs and fall back to default tab
  }
  return fallback;
}

export function buildPortalTabHref(tabId: string): string {
  return `?tab=${encodeURIComponent(tabId)}`;
}

export function buildPortalTabUrl(tabId: string): string {
  const query = buildPortalTabHref(tabId);
  if (typeof window === 'undefined') return `/${query}`;
  try {
    const origin = window.location.origin;
    const pathname = window.location.pathname || '/';
    return `${origin}${pathname}${query}`;
  } catch {
    return `/${query}`;
  }
}

export function syncUrlWithTab(tabId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const url = new URL(window.location.href);
    if (tabId === 'programs') {
      url.searchParams.delete('tab');
    } else {
      url.searchParams.set('tab', tabId);
    }
    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== current) {
      window.history.replaceState({ tab: tabId }, '', next);
    }
  } catch {
    // Ignore history API restrictions
  }
}
