import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Snow } from "@/components/ui/Snow";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { GithubActivity } from "@/components/sections/GithubActivity";
import { TechStack } from "@/components/sections/TechStack";
import { About } from "@/components/sections/About";
import { Contacts } from "@/components/sections/Contacts";

export default function Home() {
  return (
    <>
      <Header />
      <Snow />
      <main className="relative">
        <Hero />
        <Projects />
        <GithubActivity />
        <TechStack />
        <About />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}
