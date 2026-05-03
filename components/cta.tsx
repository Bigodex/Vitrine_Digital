import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section id="contato" className="py-16 lg:py-24 bg-background scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary rounded-2xl p-8 sm:p-12 lg:p-16 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-foreground mb-4 text-balance tracking-tight">
            Quer colocar seu negócio no digital sem complicação?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Fale comigo e peça um orçamento para criar sua Vitrine Digital.
          </p>
          <Button 
            size="lg" 
            variant="secondary" 
            className="shadow-md shadow-black/10 hover:shadow-lg hover:shadow-black/15 text-base transition-all"
            asChild
          >
            <a href="https://wa.me/5500000000000" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5 mr-2" />
              Falar no WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
