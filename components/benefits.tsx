import { Zap, BadgePercent, Smartphone } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const benefits = [
  {
    icon: Zap,
    iconColor: "text-primary",
    iconBg: "bg-secondary",
    title: "Sem Enrolação",
    description:
      "Seu cliente abre, entende o que você vende e chama no WhatsApp. Sem cadastro, sem app e sem dificuldade.",
  },
  {
    icon: BadgePercent,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
    title: "Zero Taxas de Venda",
    description:
      "Você vende direto pelo WhatsApp, sem dividir seu lucro com aplicativos ou marketplaces.",
  },
  {
    icon: Smartphone,
    iconColor: "text-purple-600",
    iconBg: "bg-purple-50",
    title: "Perfeito no Celular",
    description:
      "Sua vitrine fica bonita, rápida e fácil de usar no aparelho que seu cliente mais usa.",
  },
]

export function Benefits() {
  return (
    <section id="beneficios" className="py-16 lg:py-24 bg-background scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance tracking-tight">
            Por que ter uma Vitrine Digital?
          </h2>
          <p className="text-lg text-muted-foreground">
            Seu cliente encontra o que você vende, entende sua oferta e chama você direto no WhatsApp.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="border border-border/50 shadow-md shadow-foreground/[0.04] hover:shadow-lg hover:shadow-foreground/[0.06] transition-shadow py-8">
              <CardContent className="text-center space-y-5">
                <div className={`w-14 h-14 ${benefit.iconBg} rounded-xl flex items-center justify-center mx-auto`}>
                  <benefit.icon className={`w-7 h-7 ${benefit.iconColor}`} />
                </div>
                <h3 className="text-xl font-semibold text-foreground tracking-tight">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-[15px]">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
