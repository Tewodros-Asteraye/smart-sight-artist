import { describe, expect, it } from 'vitest';
import { spaceMapMarkers } from './map-marker-layout';

describe('project map pin spacing', () => {
  it('keeps nearby project pins at least 38 pixels apart', () => {
    const points = [{ x: 100, y: 100 }, { x: 105, y: 103 }, { x: 100, y: 100 }];
    const placed = spaceMapMarkers(points);
    for (let i = 0; i < placed.length; i++) {
      for (let j = i + 1; j < placed.length; j++) {
        expect(Math.hypot(placed[i]!.x - placed[j]!.x, placed[i]!.y - placed[j]!.y)).toBeGreaterThanOrEqual(38);
      }
    }
    expect(points[1]).toEqual({ x: 105, y: 103 });
  });
  it('leaves well-separated pins at their true locations', () => {
    const points = [{ x: 0, y: 0 }, { x: 150, y: 200 }];
    expect(spaceMapMarkers(points)).toEqual(points);
  });
});