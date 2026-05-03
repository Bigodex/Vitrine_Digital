import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  "Criação de página personalizada",
  "Integração com WhatsApp",
  "Até 10 produtos ou serviços",
  "Publicação online inclusa",
  "Versão perfeita para celular",
  "1 rodada de ajustes",
]

export function Pricing() {
  return (
    <section id="pacote" className="py-16 lg:py-24 bg-muted/50 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border border-border/50 shadow-xl shadow-foreground/[0.06] overflow-hidden">
          <CardContent className="p-0">
            <div className="grid lg:grid-cols-2">
              {/* Left Side - Info */}
              <div className="p-8 lg:p-12 space-y-7">
                <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground text-xs font-semibold rounded-lg uppercase tracking-wide">
                  Pagamento Único
                </span>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 tracking-tight">
                    Site Express para WhatsApp
                  </h2>
                  <p className="text-muted-foreground">
                    Tudo que seu negócio precisa para aparecer melhor e receber clientes pela internet.
                  </p>
                </div>

                <ul className="space-y-4">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-foreground text-[15px]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Side - Pricing */}
              <div className="bg-muted/80 p-8 lg:p-12 flex flex-col justify-center">
                <div className="text-center space-y-6">
                  <div>
                    <p className="text-muted-foreground line-through mb-1">De R$ 890</p>
                    <p className="text-5xl sm:text-6xl font-bold text-foreground">
                      R$ 497
                    </p>
                    <p className="text-muted-foreground mt-2">
                      à vista ou parcelado no cartão
                    </p>
                  </div>

                  <Button size="lg" className="w-full shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/25 text-base transition-all" asChild>
                    <a href="#contato">Contratar Agora</a>
                  </Button>

                  <p className="text-sm text-muted-foreground">
                    1 rodada de ajustes inclusa
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
