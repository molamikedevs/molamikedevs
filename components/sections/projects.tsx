import StationHeading from '@/components/common/station-heading';
import ProjectLine from '@/components/sections/project-line';
import { projects } from '@/constants/index';
import { lineStyle } from '@/lib/line-style';

export default function Projects() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      style={lineStyle('ink')}
      className="scroll-mt-24 pt-[clamp(4.5rem,9vw,7.5rem)]"
    >
      <StationHeading
        id="work-title"
        kicker="Selected work"
        title="Three lines I built, end to end."
      />

      {projects.map((project) => (
        <ProjectLine key={project.id} project={project} />
      ))}
    </section>
  );
}
