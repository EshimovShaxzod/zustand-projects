import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero";
import { ProjectsGrid } from "@/components/works";

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <ProjectsGrid />
      <Footer />
    </>
  );
}
