import ScrollMotion from '@/components/common/scroll-motion';
import Spine from '@/components/common/spine';
import Contact from '@/components/sections/contact';
import Footer from '@/components/sections/footer';
import Header from '@/components/sections/header';
import Hero from '@/components/sections/hero';
import Network from '@/components/sections/network';
import Projects from '@/components/sections/projects';
import ServiceRecord from '@/components/sections/service-record';

export default function Home() {
  return (
    <>
      <Header />

      <main id="main" className="mx-auto w-full max-w-310 flex-1 px-5 sm:px-8">
        <Hero />

        {/* --spine-x, --line-pad and --ring place the spine and every station ring on it. */}
        <div
          data-motion="line"
          className="relative pl-(--line-pad) [--line-pad:3.5rem] [--ring:1.625rem] [--spine-x:1.375rem] sm:[--line-pad:6rem] sm:[--ring:2.25rem] sm:[--spine-x:2.25rem]"
        >
          <Spine />
          <Projects />
          <Network />
          <ServiceRecord />
          <Contact />
        </div>
      </main>

      <Footer />

      <ScrollMotion />
    </>
  );
}
