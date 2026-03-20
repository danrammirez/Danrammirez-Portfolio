import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import { useState } from "react";

export default function Contact() {
  const { data } = usePortfolioData();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simular envio de formulário
    console.log("Formulário enviado:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 3000);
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

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container max-w-2xl">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6 tracking-widest">
              Contacte-me
            </h1>
            <p className="text-lg text-muted-foreground font-lato">
              Vamos discutir o seu próximo projeto
            </p>
          </div>

          {submitted && (
            <div className="mb-8 p-6 bg-green-900/20 border border-green-700 rounded-lg text-center">
              <p className="text-green-400 font-lato">
                Obrigado! A sua mensagem foi enviada com sucesso. Responderei em breve.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-lato font-semibold mb-2">
                Nome
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-card border border-border rounded-lg font-lato focus:outline-none focus:ring-2 focus:ring-secondary"
                placeholder="O seu nome"
              />
            </div>

            <div>
              <label className="block text-sm font-lato font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-card border border-border rounded-lg font-lato focus:outline-none focus:ring-2 focus:ring-secondary"
                placeholder="seu.email@exemplo.com"
              />
            </div>

            <div>
              <label className="block text-sm font-lato font-semibold mb-2">
                Telefone
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg font-lato focus:outline-none focus:ring-2 focus:ring-secondary"
                placeholder="+351 XXX XXX XXX"
              />
            </div>

            <div>
              <label className="block text-sm font-lato font-semibold mb-2">
                Mensagem
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg font-lato focus:outline-none focus:ring-2 focus:ring-secondary resize-none"
                placeholder="Descreva o seu projeto..."
              />
            </div>

            <Button type="submit" className="btn-primary w-full">
              Enviar Mensagem
            </Button>
          </form>

          {/* Contact Info */}
          <div className="mt-16 pt-12 border-t border-border">
            <h2 className="text-2xl font-playfair font-bold mb-8 text-center">
              Outras Formas de Contacto
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <h3 className="font-playfair font-bold mb-2">Email</h3>
                <a href={`mailto:${data?.artist.email}`} className="text-secondary hover:text-foreground transition-colors font-lato">
                  {data?.artist.email}
                </a>
              </div>
              <div className="text-center">
                <h3 className="font-playfair font-bold mb-2">Telefone</h3>
                <a href={`tel:${data?.artist.phone}`} className="text-secondary hover:text-foreground transition-colors font-lato">
                  {data?.artist.phone}
                </a>
              </div>
              <div className="text-center">
                <h3 className="font-playfair font-bold mb-2">Redes Sociais</h3>
                <div className="flex justify-center gap-6">
                  <a href={data?.artist.instagram} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-foreground transition-colors font-lato">
                    Instagram
                  </a>
                  <a href={data?.artist.behance} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-foreground transition-colors font-lato">
                    Behance
                  </a>
                </div>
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
