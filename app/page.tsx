import { HeroSection } from "@/components/hero-section"
import { ProgramsSection } from "@/components/programs-section"
import { TestimonialsSection } from "@/components/testimonials-section"

export default function Home() {
  return (
    <>
      <h1 className="gradient-text text-5xl font-bold text-center my-10">
        Building Leaders. One Black Belt at a Time.
      </h1>

      <HeroSection />
      <ProgramsSection />
      <TestimonialsSection />
    </>
  )
}
