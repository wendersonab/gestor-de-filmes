export interface Movie {
  id: number;
  nome: string;
  genero: string;
  nota: number;
  assistido: boolean;
  created_at: string;
}

export type MovieInput = Omit<Movie, 'id' | 'created_at'>;
