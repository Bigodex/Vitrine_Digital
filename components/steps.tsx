import { MessageSquare, Users, ImagePlus, Laptop, ClipboardCheck, Globe } from "lucide-react"

const steps = [
  {
    number: 1,
    icon: MessageSquare,
    title: "Você chama no WhatsApp",
    description: "Entre em contato para iniciar o processo.",
  },
  {
    number: 2,
    icon: Users,
    title: "Eu entendo seu negócio",
    description: "Conversamos sobre o que você vende e precisa.",
  },
  {
    number: 3,
    icon: ImagePlus,
    title: "Você envia fotos e informações",
    description: "Me envie as imagens e textos do seu negócio.",
  },
  {
    number: 4,
    icon: Laptop,
    title: "A página é criada",
    description: "Desenvolvo sua vitrine digital personalizada.",
  },
  {
    number: 5,
    icon: ClipboardCheck,
    title: "Você revisa",
    description: "Confira se está tudo certo e peça ajustes.",
  },
  {
    number: 6,
    icon: Globe,
    title: "Publicamos online",
    description: "Sua vitrine vai ao ar para seus clientes acessarem.",
  },
]

export function Steps() {
  return (
    <section id="passo-a-passo" className="py-16 lg:py-24 bg-muted/50 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance tracking-tight">
            Como funciona
          </h2>
          <p className="text-lg text-muted-foreground">
            Do primeiro contato até sua página no ar, sem complicação.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step) => (
            <div key={step.number} className="relative bg-card rounded-xl border border-border/50 p-6 shadow-md shadow-foreground/[0.04] hover:shadow-lg hover:shadow-foreground/[0.06] transition-shadow">
              {/* Step Number Badge */}
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary text-primary-foreground rounded-lg flex items-center justify-center text-sm font-bold shadow-md shadow-primary/20">
                {step.number}
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1 tracking-tight">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
