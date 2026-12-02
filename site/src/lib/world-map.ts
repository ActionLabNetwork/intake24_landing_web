/**
 * World outline for the usage map, projected at build time. The page receives plain SVG
 * paths; no map library or script reaches the browser.
 *
 * The view runs from the Atlantic to New Zealand, where every listed database is; countries
 * wholly outside it are left out. Countries are merged into one shape per colour and borders
 * are drawn once as a separate mesh, which keeps the inline SVG small.
 *
 * Geometry: Natural Earth 1:110m countries (public domain) from the `world-atlas` package.
 */
import { geoNaturalEarth1, geoPath, type GeoPermissibleObjects } from 'd3-geo';
import { feature, merge, mesh } from 'topojson-client';
import type { GeometryCollection, GeometryObject, MultiPolygon, Polygon, Topology } from 'topojson-specification';
import world from 'world-atlas/countries-110m.json';

type Countries = GeometryCollection<{ name: string }>;
type CountryGeometry = Countries['geometries'][number];

export interface WorldMap {
	width: number;
	height: number;
	/** One path for every country in view whose ISO 3166-1 numeric code passes `include`. */
	shape: (include: (id: string) => boolean) => string;
	/** Borders between countries in view, each drawn once. */
	borders: string;
	/** Projected area (square viewBox units) and centroid of one country. */
	country: (id: string) => { area: number; centroid: [number, number] };
	project: (lonLat: [number, number]) => [number, number];
}

const WIDTH = 1000;
const ANTARCTICA = '010';
/** West and east longitude, south and north latitude of the view. */
const LON: [number, number] = [-26, 180];
const LAT: [number, number] = [-48, 76];

let cached: WorldMap | undefined;

export function worldMap(): WorldMap {
	if (cached) return cached;
	const topology = world as unknown as Topology<{ countries: Countries }>;
	const view = {
		type: 'MultiPoint',
		coordinates: [LON[0], (LON[0] + LON[1]) / 2, LON[1]].flatMap((lon) => [
			[lon, LAT[0]],
			[lon, 0],
			[lon, LAT[1]],
		]),
	} as GeoPermissibleObjects;

	const projection = geoNaturalEarth1()
		.rotate([-(LON[0] + LON[1]) / 2, 0])
		.fitWidth(WIDTH, view);
	const path = geoPath(projection).digits(0);
	const [[, y0], [, y1]] = path.bounds(view);
	projection.translate([projection.translate()[0], projection.translate()[1] - y0]);
	const height = Math.ceil(y1 - y0);

	const inView = new Map<string, CountryGeometry>();
	for (const g of topology.objects.countries.geometries) {
		if (g.id === undefined || g.id === ANTARCTICA) continue;
		const [[x0, fy0], [x1, fy1]] = path.bounds(feature(topology, g as GeometryObject));
		if (x1 > 0 && x0 < WIDTH && fy1 > 0 && fy0 < height) inView.set(String(g.id), g);
	}

	cached = {
		width: WIDTH,
		height,
		shape: (include) =>
			path(merge(topology, [...inView].filter(([id]) => include(id)).map(([, g]) => g as Polygon | MultiPolygon))) ?? '',
		borders:
			path(
				mesh(topology, topology.objects.countries, (a, b) => a !== b && inView.has(String(a.id)) && inView.has(String(b.id))),
			) ?? '',
		country: (id) => {
			const f = feature(topology, inView.get(id) as GeometryObject);
			const [cx, cy] = path.centroid(f);
			return { area: path.area(f), centroid: [Math.round(cx), Math.round(cy)] };
		},
		project: (lonLat) => projection(lonLat) as [number, number],
	};
	return cached;
}
