import { colorStyle } from "../game/colors";
import type { Snapshot } from "../game/engine";
import { clockIcon } from "./clockIcon";
import { el } from "./dom";
import { formatTotalAndPart } from "./format";

/** How long a Tile must be held before it lifts and can be dragged onto another Tile. */
const HOLD_MS = 500;
/** Maximum travel (px) before the hold for a tap or a lift is given up. */
const TAP_MAX_PX = 12;

/** How a Tile looks: lit while its Player's Turn runs or is paused, outlined while a Shared timer will return to them. */
type TileLook = "lit" | "returns-here" | "dim";

function tileLook(snap: Snapshot, index: number): TileLook {
  if (index !== snap.currentIndex) return "dim";
  if (snap.sharedTimerInPlay !== null) return "returns-here";
  if (snap.state === "running" || snap.currentHasTurn) return "lit";
  return "dim";
}

/**
 * The Player area in GOA2 mode: one Tile per Player, in Turn order, that
 * never move by themselves. A tap on a Tile is reported with `onTap`;
 * holding a Tile for half a second lifts it, and dropping it on another
 * Tile reports `onSwap` so the two trade places. Holds no game rules.
 */
export function playerGrid(
  count: number,
  handlers: { onTap: (index: number) => void; onSwap: (a: number, b: number) => void },
) {
  const grid = el("div", "player-grid");
  grid.dataset.count = String(count);
  const tiles = Array.from({ length: count }, (_, index) => {
    const tile = el("div", "player-tile");
    tile.dataset.index = String(index);
    // In two columns, an odd last Tile spans both.
    if (count >= 4 && count % 2 === 1 && index === count - 1) tile.classList.add("player-tile--wide");
    const name = el("span");
    const nameRow = el("span", "player-tile__name");
    nameRow.append(clockIcon(), name);
    const times = el("span", "player-tile__times");
    const pausedBadge = el("span", "player-tile__paused", "PAUSED");
    tile.append(nameRow, times, pausedBadge);
    return { tile, name, times };
  });
  // Paused with nobody lit (before the first tap): a hint in the middle of the grid.
  const paused = el("div", "paused-overlay player-grid__start-hint", "Tap who starts");
  grid.append(...tiles.map((t) => t.tile), paused);

  let press: {
    id: number;
    x: number;
    y: number;
    index: number;
    lifted: boolean;
    moved: boolean;
    timer: ReturnType<typeof setTimeout>;
  } | null = null;
  let dropTarget: HTMLElement | null = null;

  function tileAt(x: number, y: number): HTMLElement | null {
    const hit = document.elementFromPoint(x, y);
    return hit instanceof Element ? hit.closest<HTMLElement>(".player-tile") : null;
  }

  function setDropTarget(target: HTMLElement | null) {
    dropTarget?.classList.remove("player-tile--drop-target");
    dropTarget = target;
    dropTarget?.classList.add("player-tile--drop-target");
  }

  function endPress() {
    if (!press) return;
    clearTimeout(press.timer);
    const tile = tiles[press.index].tile;
    tile.classList.remove("player-tile--lifted");
    tile.style.transform = "";
    setDropTarget(null);
    press = null;
  }

  grid.addEventListener("pointerdown", (e) => {
    if (press) return;
    const tile = e.target instanceof Element ? e.target.closest<HTMLElement>(".player-tile") : null;
    if (!tile) return;
    const index = Number(tile.dataset.index);
    grid.setPointerCapture?.(e.pointerId);
    press = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      index,
      lifted: false,
      moved: false,
      timer: setTimeout(() => {
        if (!press || press.moved) return;
        press.lifted = true;
        tiles[press.index].tile.classList.add("player-tile--lifted");
        navigator.vibrate?.(20);
      }, HOLD_MS),
    };
  });

  grid.addEventListener("pointermove", (e) => {
    if (!press || press.id !== e.pointerId) return;
    const dx = e.clientX - press.x;
    const dy = e.clientY - press.y;
    if (!press.lifted) {
      if (Math.hypot(dx, dy) > TAP_MAX_PX) press.moved = true;
      return;
    }
    tiles[press.index].tile.style.transform = `translate(${dx}px, ${dy}px)`;
    const target = tileAt(e.clientX, e.clientY);
    setDropTarget(target && target !== tiles[press.index].tile ? target : null);
  });

  grid.addEventListener("pointerup", (e) => {
    if (!press || press.id !== e.pointerId) return;
    const { index, lifted, moved } = press;
    const target = dropTarget ? Number(dropTarget.dataset.index) : null;
    endPress();
    if (lifted) {
      if (target !== null) handlers.onSwap(index, target);
    } else if (!moved) {
      handlers.onTap(index);
    }
  });

  grid.addEventListener("pointercancel", endPress);
  // A long press must not open the phone's context menu.
  grid.addEventListener("contextmenu", (e) => e.preventDefault());

  function render(snap: Snapshot, showTimes: boolean) {
    grid.dataset.state = snap.state;
    const looks = tiles.map((_, i) => tileLook(snap, i));
    grid.classList.toggle("player-grid--none-lit", looks.every((look) => look === "dim"));
    tiles.forEach(({ tile, name, times }, i) => {
      const player = snap.players[i];
      const color = colorStyle(player.color);
      tile.style.setProperty("--player-fill", color.fill);
      tile.style.setProperty("--player-text", color.text);
      tile.dataset.look = looks[i];
      tile.classList.toggle("player-tile--running", snap.state === "running" && i === snap.currentIndex);
      name.textContent = player.name;
      times.hidden = !showTimes;
      const ownTurn = i === snap.currentIndex && snap.currentHasTurn;
      const { total, part } = formatTotalAndPart(player.timeMs, ownTurn ? snap.currentTurnMs : 0);
      times.textContent = ownTurn ? `Total ${total} · Turn ${part}` : total;
    });
  }

  return { element: grid, render };
}
