import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Benefits } from "@/components/benefits"
import { Pricing } from "@/components/pricing"
import { Examples } from "@/components/examples"
import { Steps } from "@/components/steps"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Pricing />
        <Examples />
        <Steps />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
