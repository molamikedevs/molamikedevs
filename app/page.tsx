import ScrollMotion from '@/components/common/scroll-motion';
import Activity from '@/components/sections/activity';
import Ask from '@/components/sections/ask';
import Contact from '@/components/sections/contact';
import Footer from '@/components/sections/footer';
import Header from '@/components/sections/header';
import Hero from '@/components/sections/hero';
import Projects from '@/components/sections/projects';
import Stack from '@/components/sections/stack';

export default function Home() {
  return (
    <>
      <Header />

      <main id="main" className="flex-1 text-[1.0625rem] leading-[1.55]">
        <Hero />
        <Projects />
        <Stack />
        <Activity />
        <Ask />
        <Contact />
      </main>

      <Footer />

      <ScrollMotion />
    </>
  );
}
