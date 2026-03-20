import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { usePortfolioData, type Project } from "@/hooks/usePortfolioData";

export default function Home() {
  const { data, loading } = usePortfolioData();
  const [displayedProjects, setDisplayedProjects] = useState<Project[]>([]);

  useEffect(() => {
    if (data?.projects) {
      setDisplayedProjects(data.projects.slice(0, 6));
    }
  }, [data]);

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

      {/* Hero Section */}
      <section className="section-padding flex flex-col items-center justify-center text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6 tracking-widest fade-in-up">
            Fotografia Artística
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 font-lato leading-relaxed fade-in-up" style={{ animationDelay: "0.1s" }}>
            Transformando narrativas visuais em metáforas poéticas através da lente
          </p>
          <div className="flex gap-4 justify-center fade-in-up" style={{ animationDelay: "0.2s" }}>
            <Link href="/#portfolio">
              <Button className="btn-primary">
                Explorar Portefólio
              </Button>
            </Link>
            <Link href="/contact">
              <Button className="btn-secondary">
                Solicitar Sessão
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-border my-12 md:my-16"></div>

      {/* Portfolio Grid */}
      <section id="portfolio" className="section-padding">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold tracking-widest mb-4">
              PROJETOS DESTACADOS
            </h2>
            <p className="text-muted-foreground font-lato">
              Uma seleção dos meus trabalhos mais recentes
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-16">
              <div className="animate-spin w-8 h-8 border-2 border-border border-t-foreground rounded-full"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayedProjects.map((project) => (
                <Link key={project.id} href={`/project/${project.slug}`}>
                  <div className="group cursor-pointer overflow-hidden rounded-lg bg-card hover:shadow-lg transition-all duration-300">
                    <div className="aspect-square overflow-hidden bg-muted">
                      {project.images[0] && (
                        <img
                          src={project.images[0].url}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      )}
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-lato tracking-widest text-secondary mb-2 uppercase">
                        {project.category}
                      </p>
                      <h3 className="text-xl font-playfair font-bold mb-2 group-hover:text-secondary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground font-lato line-clamp-2 mb-4">
                        {project.description}
                      </p>
                      <div className="flex items-center gap-2 text-sm font-lato text-secondary group-hover:gap-3 transition-all">
                        Ver Projeto <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-card border-t border-border">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 tracking-widest">
            Pronto para Criar?
          </h2>
          <p className="text-lg text-muted-foreground font-lato mb-8 max-w-2xl mx-auto">
            Vamos transformar a sua visão em arte. Contacte-me para discutir o seu projeto.
          </p>
          <Link href="/contact">
            <Button className="btn-primary">
              Entrar em Contacto
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-background/50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-playfair font-bold text-lg mb-4">DAN RAMMIREZ</h3>
              <p className="text-sm text-muted-foreground font-lato">
                Fotógrafo artístico transformando narrativas visuais em metáforas poéticas.
              </p>
            </div>
            <div>
              <h4 className="font-playfair font-bold mb-4">Navegação</h4>
              <ul className="space-y-2 text-sm font-lato">
                <li><Link href="/" className="hover:text-secondary transition-colors">Início</Link></li>
                <li><Link href="/about" className="hover:text-secondary transition-colors">Sobre</Link></li>
                <li><Link href="/services" className="hover:text-secondary transition-colors">Serviços</Link></li>
                <li><Link href="/contact" className="hover:text-secondary transition-colors">Contacto</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-playfair font-bold mb-4">Redes Sociais</h4>
              <ul className="space-y-2 text-sm font-lato">
                <li><a href={data?.artist.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">Instagram</a></li>
                <li><a href={data?.artist.behance} target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">Behance</a></li>
                <li><a href={`mailto:${data?.artist.email}`} className="hover:text-secondary transition-colors">Email</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground font-lato">
            <p>&copy; 2026 Dan Rammirez. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
