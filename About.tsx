import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { usePortfolioData } from "@/hooks/usePortfolioData";

export default function About() {
  const { data } = usePortfolioData();
  const artist = data?.artist;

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

      {/* About Section */}
      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6 tracking-widest">
                Sobre Mim
              </h1>
              <p className="text-lg text-muted-foreground font-lato leading-relaxed mb-6">
                {artist?.bio}
              </p>
              <p className="text-lg text-muted-foreground font-lato leading-relaxed mb-8">
                A minha jornada como fotógrafo começou com uma simples questão: como posso capturar o invisível? Como posso transformar emoções em imagens?
              </p>
              <Link href="/contact">
                <Button className="btn-primary">
                  Vamos Trabalhar Juntos
                </Button>
              </Link>
            </div>
            <div className="aspect-square rounded-lg overflow-hidden bg-muted">
              <img
                src={artist?.profileImage}
                alt={artist?.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-border my-12 md:my-16"></div>

      {/* Contact Info */}
      <section className="section-padding bg-card">
        <div className="container">
          <h2 className="text-4xl font-playfair font-bold mb-12 tracking-widest text-center">
            Contacte-me
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="font-playfair font-bold text-xl mb-4">Email</h3>
              <a href={`mailto:${artist?.email}`} className="text-secondary hover:text-foreground transition-colors font-lato">
                {artist?.email}
              </a>
            </div>
            <div className="text-center">
              <h3 className="font-playfair font-bold text-xl mb-4">Telefone</h3>
              <a href={`tel:${artist?.phone}`} className="text-secondary hover:text-foreground transition-colors font-lato">
                {artist?.phone}
              </a>
            </div>
            <div className="text-center">
              <h3 className="font-playfair font-bold text-xl mb-4">Redes Sociais</h3>
              <div className="flex justify-center gap-6">
                <a href={artist?.instagram} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-foreground transition-colors font-lato">
                  Instagram
                </a>
                <a href={artist?.behance} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-foreground transition-colors font-lato">
                  Behance
                </a>
              </div>
            </div>
          </div>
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
