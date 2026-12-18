type Point = [number, number];

// Clip to the half-plane closer to the current site than to its neighbour.
function clip(polygon: Point[], [x, y]: Point, [u, v]: Point) {
  const side = ([a, b]: Point) => (a - (x + u) / 2) * (u - x) + (b - (y + v) / 2) * (v - y);
  const result: Point[] = [];
  let start = polygon[polygon.length - 1];
  for (const end of polygon) {
    const from = side(start), to = side(end);
    if ((from > 0) !== (to > 0)) {
      const t = from / (from - to);
      result.push([start[0] + t * (end[0] - start[0]), start[1] + t * (end[1] - start[1])]);
    }
    if (to <= 0) result.push(end);
    start = end;
  }
  return result;
}

export function GET() {
  // Use the same field on every page and across builds.
  let seed = 287;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const sites: Point[] = Array.from({ length: 96 }, () => [random() * 1800, random() * 1200]);
  const bounds: Point[] = [[-5, -5], [1805, -5], [1805, 1205], [-5, 1205]];
  const cells = sites.map(site => {
    const vertices = sites.reduce<Point[]>((shape, other) => clip(shape, site, other), bounds);
    const points = vertices.map(([x, y]) => x.toFixed(1) + ',' + y.toFixed(1)).join(' ');
    const shade = (random() ** 4 * .26).toFixed(2);
    return `<polygon points="${points}" fill-opacity="${shade}"/><circle cx="${site[0].toFixed(1)}" cy="${site[1].toFixed(1)}" r="1.8"/>`;
  });
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 1200" fill="#86a3ff" stroke="#86a3ff" stroke-width=".85">${cells.join('')}</svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
}
