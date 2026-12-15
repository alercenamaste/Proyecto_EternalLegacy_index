/**
 * Centralized destination hooks for EternalLegacyQR actions.
 * URLs are intentionally left undefined until final production endpoints are connected.
 * Keeping this structure allows wiring future destinations without modifying UI components.
 */
export type EternalLegacyActionKey = "start" | "createMemorial" | "exploreExamples";

export const ETERNAL_LEGACY_ACTION_URLS: Record<EternalLegacyActionKey, string | undefined> = {
  start: undefined,
  createMemorial: undefined,
  exploreExamples: undefined,
};

export function triggerEternalLegacyAction(action: EternalLegacyActionKey): void {
  const targetUrl = ETERNAL_LEGACY_ACTION_URLS[action];
  if (targetUrl) {
    window.location.assign(targetUrl);
  }
}
