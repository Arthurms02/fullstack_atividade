export type Favorito = {
  id: number;
  usuario: number; // ID do usuário
  foto: Foto; // Foto favorita
};

export type Foto = {
  id: number;
  titulo: string;
  descricao: string;
  imagem_url: string;
  favorito_id?: number | null; // ID do favorito, se a foto for favoritada pelo usuário
};

export type FotoFormData = {
  titulo: string;
  descricao: string;
  imagem_url: string;
};


// Tipo de resposta de paginação da API (usado com React Query)
export type PaginatedResponse<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

// Tipo para autenticação
export type AuthContextType = {
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

export type LoginFormInputs = {
  username: string;
  password: string;
};