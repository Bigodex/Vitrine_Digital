import { Scissors, UtensilsCrossed, ShoppingBag, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const examples = [
  {
    icon: Scissors,
    title: "Barbearia",
    description: "Apresente seus serviços, preços e horários de atendimento.",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    icon: UtensilsCrossed,
    title: "Marmitaria",
    description: "Mostre seu cardápio do dia com fotos e preços atualizados.",
    gradient: "from-red-400 to-rose-500",
  },
  {
    icon: ShoppingBag,
    title: "Loja de Acessórios",
    description: "Exiba seus produtos com fotos, descrições e valores.",
    gradient: "from-sky-400 to-blue-500",
  },
  {
    icon: Sparkles,
    title: "Clínica de Estética",
    description: "Divulgue procedimentos, promoções e facilite agendamentos.",
    gradient: "from-pink-400 to-fuchsia-500",
  },
]

export function Examples() {
  return (
    <section id="exemplos" className="py-16 lg:py-24 bg-background scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance tracking-tight">
            Exemplos de vitrines que podemos criar
          </h2>
          <p className="text-lg text-muted-foreground">
            Modelos pensados para negócios locais que querem apresentar melhor seus produtos e serviços.
          </p>
        </div>

        {/* Examples Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {examples.map((example) => (
            <Card key={example.title} className="border border-border/50 shadow-md shadow-foreground/[0.04] overflow-hidden group hover:shadow-lg hover:shadow-foreground/[0.06] transition-all">
              <CardContent className="p-0">
                {/* Visual Area */}
                <div className={`h-40 bg-gradient-to-br ${example.gradient} flex items-center justify-center`}>
                  <example.icon className="w-16 h-16 text-white/90" />
                </div>
                
                {/* Content */}
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-semibold text-foreground tracking-tight">{example.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{example.description}</p>
                  <Button variant="outline" size="sm" className="w-full shadow-sm hover:shadow-md transition-shadow">
                    Ver modelo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
