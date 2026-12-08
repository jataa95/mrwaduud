import { Nav } from "@/components/Nav";
import { Hero, Intro, Discerning, Works, Statements, Murals, Exhibitions, About, Commission, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Discerning />
        <Works />
        <Statements />
        <Murals />
        <Exhibitions />
        <About />
        <Commission />
      </main>
      <Footer />
    </>
  );
}
