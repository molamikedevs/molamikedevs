type TallyMarksProps = {
  count: number;
  label: string;
  className?: string;
};

const GROUPS_PER_ROW = 7;
const GROUP_WIDTH = 47;
const ROW_HEIGHT = 62;

// One stroke per item: four uprights, then a slash through them. The small
// offsets are fixed, so it looks hand drawn but renders the same every time.
function strokePath(index: number) {
  const group = Math.floor(index / 5);
  const stroke = index % 5;
  const x = (group % GROUPS_PER_ROW) * GROUP_WIDTH + 4;
  const y = Math.floor(group / GROUPS_PER_ROW) * ROW_HEIGHT + 6;

  if (stroke === 4) {
    return `M${x - 4} ${y + 33 - (group % 3)}L${x + 32} ${y + 9 + (group % 4)}`;
  }

  const top = x + stroke * 9 + ((group * 3 + stroke) % 3) - 1;
  const bottom = x + stroke * 9 + ((group + stroke * 2) % 3) - 1;
  return `M${top} ${y + ((group + stroke) % 3)}L${bottom} ${y + 42 - ((group * 2 + stroke) % 4)}`;
}

export default function TallyMarks({
  count,
  label,
  className,
}: TallyMarksProps) {
  const rows = Math.ceil(count / 5 / GROUPS_PER_ROW);

  return (
    <svg
      viewBox={`0 0 ${GROUPS_PER_ROW * GROUP_WIDTH} ${rows * ROW_HEIGHT - 6}`}
      role="img"
      aria-label={label}
      data-motion="tally"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={3.4}
      strokeLinecap="round"
    >
      {Array.from({ length: count }, (_, index) => (
        <path
          key={index}
          pathLength={1}
          strokeDasharray="1 1.2"
          d={strokePath(index)}
        />
      ))}
    </svg>
  );
}
