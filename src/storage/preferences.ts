/**
 * Preferences kept on this phone in localStorage (ADR-0002), remembered
 * between Games. Storage failures fall back to the default.
 */

const SHOW_TIMES_KEY = "bgt.showTimes";

/** Whether clocks are shown during a Game; off by default (names only). */
export function loadShowTimes(): boolean {
  try {
    return localStorage.getItem(SHOW_TIMES_KEY) === "true";
  } catch {
    return false;
  }
}

/** Remember the Show times choice for future Games. */
export function saveShowTimes(showTimes: boolean): void {
  try {
    localStorage.setItem(SHOW_TIMES_KEY, String(showTimes));
  } catch {
    // Storage unavailable: the choice just won't survive a reload.
  }
}

const GOA2_KEY = "bgt.goa2";

/** Whether New game starts with GOA2 mode ticked: the last choice made there, off by default. */
export function loadGoa2(): boolean {
  try {
    return localStorage.getItem(GOA2_KEY) === "true";
  } catch {
    return false;
  }
}

/** Remember the GOA2 mode choice for the next New game. */
export function saveGoa2(goa2: boolean): void {
  try {
    localStorage.setItem(GOA2_KEY, String(goa2));
  } catch {
    // Storage unavailable: the choice just won't survive a reload.
  }
}
