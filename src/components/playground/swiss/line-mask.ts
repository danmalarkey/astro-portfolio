export function lineMaskBands(target: HTMLElement, sources: readonly Element[] = [target]) {
  const bounds = target.getBoundingClientRect();
  const range = document.createRange();
  const lines = sources.flatMap(source => {
    range.selectNodeContents(source);
    return Array.from(range.getClientRects()).filter(line => line.width > 0);
  });
  if (!lines.length) return [];

  // Split at the middle of adjoining line boxes, with room for the first and last glyphs.
  const inset = bounds.height / lines.length / 4;
  const edges = [
    lines[0].top - inset,
    ...lines.slice(1).map((line, index) => (lines[index].bottom + line.top) / 2),
    lines[lines.length - 1].bottom + inset,
  ];

  return lines.map((_, index) => {
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', String(-inset));
    rect.setAttribute('y', String(edges[index] - bounds.top));
    rect.setAttribute('width', String(bounds.width + inset * 2));
    rect.setAttribute('height', String(edges[index + 1] - edges[index]));
    return rect;
  });
}
