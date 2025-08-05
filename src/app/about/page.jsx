import Hero from "../../components/about/Hero";
import Story from "../../components/about/Story.jsx";
import Features from "../../components/about/Features";
import Team from "../../components/about/Team";

export default function AboutPage() {
  return (
    <main className="bg-white text-black">
      <Hero />
      <Story />
      <Features />
      <Team />
    </main>
  );
}
