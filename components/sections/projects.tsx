import Dersly from '@/components/sections/dersly';
import Estatly from '@/components/sections/estatly';
import TinyMoviez from '@/components/sections/tinymoviez';

export default function Projects() {
  return (
    <>
      {/* The projects are sticky, so the link target has to sit outside them. */}
      <h2 id="work" className="sr-only">
        Selected work
      </h2>
      <Dersly />
      <Estatly />
      <TinyMoviez />
    </>
  );
}
