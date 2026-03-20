import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { usePortfolioData } from "@/hooks/usePortfolioData";

export default function Services() {
  const { data } = usePortfolioData();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur">
        <div className="container flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="text-2xl md:text-3xl font-playfair font-bold tracking-widest hover:opacity-75 transition-opacity">
            DAN RAMMIREZ
          </Link>
          <div className="flex items-center gap-8">
            <Link href="/#portfolio" className="text-sm font-lato tracking-wide hover:text-secondary transition-colors">
              PORTEFÓLIO
            </Link>
            <Link href="/about" className="text-sm font-lato tracking-wide hover:text-secondary transition-colors">
              SOBRE
            </Link>
            <Link href="/services" className="text-sm font-lato tracking-wide hover:text-secondary transition-colors">
              SERVIÇOS
            </Link>
            <Link href="/contact" className="text-sm font-lato tracking-wide hover:text-secondary transition-colors">
              CONTACTO
            </Link>
          </div>
        </div>
      </nav>

      {/* Services Section */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6 tracking-widest">
              Serviços de Estúdio
            </h1>
            <p className="text-lg text-muted-foreground font-lato max-w-2xl mx-auto">
              Transformando visões em realidade através de fotografia profissional
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data?.services.map((service) => (
              <div key={service.id} className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-all">
                <h3 className="text-2xl font-playfair font-bold mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground font-lato mb-6 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-playfair font-bold text-secondary">
                    {service.price}
                  </span>
                  <Link href="/contact">
                    <Button className="btn-secondary">
                      Solicitar
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-card border-t border-border">
        <div className="container text-center">
          <h2 className="text-4xl font-playfair font-bold mb-6 tracking-widest">
            Não encontrou o que procura?
          </h2>
          <p className="text-lg text-muted-foreground font-lato mb-8 max-w-2xl mx-auto">
            Posso personalizar um serviço específico para as suas necessidades.
          </p>
          <Link href="/contact">
            <Button className="btn-primary">
              Contacte-me
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-background/50">
        <div className="container text-center text-sm text-muted-foreground font-lato">
          <p>&copy; 2026 Dan Rammirez. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
