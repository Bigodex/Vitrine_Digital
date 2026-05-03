const footerLinks = [
  { label: "Privacidade", href: "#" },
  { label: "Termos de Uso", href: "#" },
  { label: "Suporte", href: "#" },
  { label: "Contato", href: "#contato" },
]

export function Footer() {
  return (
    <footer className="py-12 bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center gap-6">
          {/* Logo & Tagline */}
          <div>
            <h3 className="text-xl font-bold text-primary mb-2 tracking-tight">Vitrine Digital</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              Sites simples para pequenos negócios venderem mais pelo WhatsApp.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © 2024 Vitrine Digital
          </p>
        </div>
      </div>
    </footer>
  )
}
