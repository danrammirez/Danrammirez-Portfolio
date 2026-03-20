import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { usePortfolioData } from "@/hooks/usePortfolioData";

export default function ProjectDetail() {
  const [match, params] = useRoute("/project/:slug");
  const { data, loading } = usePortfolioData();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!match) return null;

  const project = data?.projects.find((p) => p.slug === params?.slug);

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-border border-t-foreground rounded-full"></div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center">
        <h1 className="text-4xl font-playfair font-bold mb-4">Projeto não encontrado</h1>
        <Link href="/">
          <Button className="btn-primary">Voltar ao Início</Button>
        </Link>
      </div>
    );
  }

  const currentImage = project.images[currentImageIndex];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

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

      {/* Back Button */}
      <div className="border-b border-border">
        <div className="container py-4">
          <Link href="/" className="flex items-center gap-2 text-sm font-lato text-secondary hover:text-foreground transition-colors">
            <ChevronLeft className="w-4 h-4" /> Voltar
          </Link>
        </div>
      </div>

      {/* Project Header */}
      <section className="section-padding border-b border-border">
        <div className="container">
          <p className="text-xs font-lato tracking-widest text-secondary mb-4 uppercase">
            {project.category}
          </p>
          <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6 tracking-widest">
            {project.title}
          </h1>
          <p className="text-lg text-muted-foreground font-lato max-w-3xl">
            {project.description}
          </p>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="section-padding">
        <div className="container">
          <div className="mb-8">
            <div className="aspect-video bg-muted rounded-lg overflow-hidden mb-6">
              <img
                src={currentImage.url}
                alt={currentImage.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Image Info */}
            <div className="mb-8">
              <h3 className="text-2xl font-playfair font-bold mb-2">
                {currentImage.title}
              </h3>
              <p className="text-muted-foreground font-lato">
                {currentImage.description}
              </p>
            </div>

            {/* Navigation */}
            {project.images.length > 1 && (
              <div className="flex items-center justify-between">
                <button
                  onClick={prevImage}
                  className="flex items-center gap-2 text-sm font-lato text-secondary hover:text-foreground transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" /> Anterior
                </button>

                <div className="text-sm text-muted-foreground font-lato">
                  {currentImageIndex + 1} de {project.images.length}
                </div>

                <button
                  onClick={nextImage}
                  className="flex items-center gap-2 text-sm font-lato text-secondary hover:text-foreground transition-colors"
                >
                  Próxima <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {project.images.length > 1 && (
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {project.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`aspect-square rounded-lg overflow-hidden transition-all ${
                    idx === currentImageIndex ? "ring-2 ring-secondary" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={img.url} alt={img.title} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-card border-t border-border">
        <div className="container text-center">
          <h2 className="text-4xl font-playfair font-bold mb-6 tracking-widest">
            Gostou deste projeto?
          </h2>
          <p className="text-lg text-muted-foreground font-lato mb-8 max-w-2xl mx-auto">
            Vamos criar algo extraordinário juntos.
          </p>
          <Link href="/contact">
            <Button className="btn-primary">
              Solicitar Sessão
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
