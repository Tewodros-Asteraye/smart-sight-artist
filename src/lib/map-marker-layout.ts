export type MarkerPoint = { x: number; y: number };

// Separate numbered pins visually without changing their geographic coordinates.
export function spaceMapMarkers(points: MarkerPoint[], gap = 38): MarkerPoint[] {
  const placed: MarkerPoint[] = [];
  for (const point of points) {
    let candidate = { ...point };
    let step = 0;
    while (placed.some((other) => Math.hypot(candidate.x - other.x, candidate.y - other.y) < gap)) {
      step += 1;
      const angle = step * 2.399963;
      const radius = gap * Math.sqrt(step);
      candidate = { x: point.x + Math.cos(angle) * radius, y: point.y + Math.sin(angle) * radius };
    }
    placed.push(candidate);
  }
  return placed;
}