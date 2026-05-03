import { Check, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="pt-24 lg:pt-32 pb-16 lg:pb-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground text-xs font-semibold rounded-lg uppercase tracking-wide">
              Feito para Negócios Locais
            </span>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance tracking-tight">
              O seu comércio a um toque do seu cliente.
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Tenha uma página profissional, fácil de acessar e focada em vender pelo WhatsApp. 
              Ideal para cardápios, serviços, produtos e atendimento local.
            </p>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Button size="lg" className="shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/25 transition-all" asChild>
                <a href="#pacote">Quero minha vitrine agora</a>
              </Button>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="w-4 h-4 text-primary" />
                Pronto em até 5 dias úteis
              </span>
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Phone Device */}
            <div className="relative">
            <div className="w-64 sm:w-72 h-[500px] sm:h-[560px] bg-foreground rounded-[2rem] p-3 shadow-2xl rotate-2 transform">
              <div className="w-full h-full bg-card rounded-[1.75rem] overflow-hidden">
                  {/* Phone Screen Content - Mockup Vitrine */}
                  <div className="h-full flex flex-col">
                    {/* Mockup Header */}
                    <div className="bg-primary p-4">
                      <div className="w-20 h-2 bg-primary-foreground/30 rounded-full mb-2" />
                      <div className="w-32 h-3 bg-primary-foreground/80 rounded-full" />
                    </div>
                    
                    {/* Mockup Content */}
                    <div className="flex-1 p-4 space-y-4">
                      {/* Mockup Product Cards */}
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex gap-3 p-3 bg-muted rounded-lg">
                          <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/40 rounded-lg flex-shrink-0" />
                          <div className="flex-1 space-y-2">
                            <div className="w-24 h-2.5 bg-foreground/20 rounded-full" />
                            <div className="w-16 h-2 bg-foreground/10 rounded-full" />
                            <div className="w-12 h-3 bg-primary/30 rounded-full" />
                          </div>
                        </div>
                      ))}
                      
                      {/* WhatsApp Button Mockup */}
                      <div className="absolute bottom-6 left-4 right-4">
                        <div className="bg-primary py-3 rounded-full flex items-center justify-center gap-2">
                          <MessageSquare className="w-4 h-4 text-primary-foreground" />
                          <span className="text-xs font-medium text-primary-foreground">Chamar no WhatsApp</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Notification Card */}
              <div className="absolute -left-4 sm:-left-8 top-1/3 bg-card rounded-xl p-4 shadow-lg shadow-foreground/[0.08] border border-border/50 animate-pulse">
                <p className="text-[10px] font-semibold text-primary uppercase tracking-wide mb-1">Novo Contato</p>
                <p className="text-sm font-medium text-foreground">Cliente chamou no WhatsApp</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
