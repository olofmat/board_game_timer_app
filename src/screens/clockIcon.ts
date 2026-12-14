const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * The clock symbol marking what is gaining time right now. An inline SVG
 * (not an emoji) so it looks the same on every phone; it is drawn in
 * `currentColor` and is decorative, hidden from screen readers.
 */
export function clockIcon(): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "clock-icon");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.5");
  svg.setAttribute("stroke-linecap", "round");
  const face = document.createElementNS(SVG_NS, "circle");
  face.setAttribute("cx", "12");
  face.setAttribute("cy", "12");
  face.setAttribute("r", "9.5");
  const hands = document.createElementNS(SVG_NS, "path");
  hands.setAttribute("d", "M12 6.5V12l3.5 2.5");
  svg.append(face, hands);
  return svg;
}
