import implementationCoverage from './implementationCoverage.json';
import legacyClinicalHolds from './legacyClinicalHolds.json';
// Generated from static routing audit. NEVER treat "connected" as clinical validation.
export type ImplementationState = 'v27-explicit' | 'specific-react-component' | 'GENERIC_FALLBACK';
const coverage: Record<string, ImplementationState> = implementationCoverage as Record<string, ImplementationState>;
export const getImplementationState = (slug: string): ImplementationState => coverage[slug] ?? 'GENERIC_FALLBACK';
export const hasSpecificInterface = (slug: string): boolean => getImplementationState(slug) !== 'GENERIC_FALLBACK';
export const implementationCounts = {
  catalog: Object.keys(coverage).length,
  connected: Object.values(coverage).filter(v => v !== 'GENERIC_FALLBACK').length,
  pending: Object.values(coverage).filter(v => v === 'GENERIC_FALLBACK').length,
};

/** Beta listing status. A working component is NOT an independently validated medical tool. */
const heldClinicalSlugs = new Set(Object.keys(legacyClinicalHolds));
export const isReleaseCandidate = (slug: string): boolean => hasSpecificInterface(slug) && !heldClinicalSlugs.has(slug);
export const releaseCandidateCounts = {
  candidate: Object.keys(coverage).filter(isReleaseCandidate).length,
  suspended: heldClinicalSlugs.size,
  postponed: implementationCounts.pending,
};
