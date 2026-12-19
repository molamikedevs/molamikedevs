import { projects } from '@/constants/index';
import { LOCATION } from '@/lib/location';

const [dersly, estatly, tinymoviez] = projects;

const stations = [
  { x: 40, y: 70, label: 'PostgreSQL', lx: 40, ly: 44, anchor: 'start' },
  { x: 200, y: 70, label: 'Next.js', lx: 186, ly: 44, anchor: 'start' },
  {
    x: 560,
    y: 380,
    label: `${dersly.name} · ${dersly.mapNote}`,
    lx: 556,
    ly: 414,
    anchor: 'end',
  },
  { x: 40, y: 300, label: 'RLS', lx: 40, ly: 334, anchor: 'start' },
  {
    x: 560,
    y: 180,
    label: `${estatly.name} · ${estatly.mapNote}`,
    lx: 556,
    ly: 214,
    anchor: 'end',
  },
  { x: 150, y: 470, label: 'Vanilla JS', lx: 104, ly: 504, anchor: 'start' },
  { x: 560, y: 90, label: tinymoviez.name, lx: 556, ly: 64, anchor: 'end' },
] as const;

export default function TransitMap() {
  return (
    <svg
      viewBox="0 0 600 520"
      role="img"
      aria-label={`Transit map of my projects. ${dersly.name}, ${estatly.name} and ${tinymoviez.name} meet at ${LOCATION.here}, with a line on to ${LOCATION.next}.`}
      className="h-auto w-full text-[15px] font-bold"
    >
      <path
        className="map-line"
        pathLength={1}
        stroke="var(--line-red)"
        d="M40 70 H200 L300 170 V300 L380 380 H560"
        style={{ animationDelay: '100ms' }}
      />
      <path
        className="map-line"
        pathLength={1}
        stroke="var(--line-blue)"
        d="M40 300 H300 L420 180 H560"
        style={{ animationDelay: '350ms' }}
      />
      <path
        className="map-line"
        pathLength={1}
        stroke="var(--line-amber)"
        d="M150 470 L300 320 V160 L370 90 H560"
        style={{ animationDelay: '600ms' }}
      />

      <g className="map-labels" fill="var(--foreground)">
        <path
          d="M300 300 V470 H560"
          fill="none"
          stroke="var(--foreground)"
          strokeWidth={8}
          strokeDasharray="12 12"
          strokeLinecap="round"
        />

        {stations.map((station) => (
          <g key={station.label}>
            <circle
              cx={station.x}
              cy={station.y}
              r={11}
              fill="var(--background)"
              stroke="var(--foreground)"
              strokeWidth={5}
            />
            <text x={station.lx} y={station.ly} textAnchor={station.anchor}>
              {station.label}
            </text>
          </g>
        ))}

        <rect
          x={276}
          y={226}
          width={48}
          height={96}
          rx={24}
          fill="var(--background)"
          stroke="var(--foreground)"
          strokeWidth={6}
        />
        <text x={262} y={250} textAnchor="end">
          {LOCATION.here}
        </text>
        <text
          x={262}
          y={270}
          textAnchor="end"
          fill="var(--muted-foreground)"
          fontWeight={500}
        >
          you are here
        </text>

        <circle cx={560} cy={470} r={16} fill="var(--foreground)" />
        <text x={530} y={446} textAnchor="end">
          {LOCATION.next}
        </text>
      </g>
    </svg>
  );
}
