import { useEffect, useState } from "react";

export interface ProjectImage {
  id: number;
  url: string;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  images: ProjectImage[];
}

export interface Service {
  id: number;
  title: string;
  description: string;
  price: string;
}

export interface Artist {
  name: string;
  bio: string;
  profileImage: string;
  email: string;
  phone: string;
  instagram: string;
  behance: string;
}

export interface PortfolioData {
  artist: Artist;
  projects: Project[];
  services: Service[];
}

export function usePortfolioData() {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/data.json");
        if (!response.ok) {
          throw new Error("Falha ao carregar dados");
        }
        const jsonData = await response.json();
        setData(jsonData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erro desconhecido");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
}
