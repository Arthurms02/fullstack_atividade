import { useState } from "react";
import type { Foto } from "../lib/types/types";
import { favoritarFoto, desfavoritarFoto } from "../services/api";
import { useNavigate } from "react-router-dom";

const CardImage = ({ foto }: { foto: Foto }) => {
  const [favoritoId, setFavoritoId] = useState<number | null>(foto.favorito_id || null);
  const navigate = useNavigate();

  const handleFavorite = async () => {
    try {
      if (favoritoId) {
        // Desfavoritar
        await desfavoritarFoto(favoritoId);
        setFavoritoId(null); // Remove o ID do favorito
      } else {
        // Favoritar
        const favorito = await favoritarFoto(foto.id);
        setFavoritoId(favorito.id); // Salva o ID do favorito retornado pelo backend
      }
    } catch (error) {
      console.error("Erro ao alterar o estado do favorito:", error);
    }
  };

  const handleCardClick = () => {
    navigate(`/image/${foto.id}/`);
  };


  return (
    <div>
      <div className="group relative block rounded-lg border border-default-medium p-4">
        <div className="bg-surface-container-lowest rounded-xl p-4 transition-all hover:bg-surface-container-low">
          <button onClick={handleCardClick} className="relative overflow-hidden rounded-lg mb-4">
            <img src={foto.imagem_url} alt={foto.titulo} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </button>
        </div>
        <h5 className="mt-6 mb-2 text-2xl font-semibold tracking-tight text-heading">{foto.titulo}</h5>
        <p className="mb-6 text-body">{foto.descricao}</p>
        <button onClick={handleFavorite} className="inline-flex items-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
          {favoritoId ? (
            <>
              <svg className="w-6 h-6 text-red-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12.01 6.001C6.5 1 1 8 5.782 13.001L12.011 20l6.23-7C23 8 17.5 1 12.01 6.002Z" />
              </svg>
              <span>Desfavoritar</span>
            </>
          ) : (<>
              <svg className="w-6 h-6 text-red-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12.01 6.001C6.5 1 1 8 5.782 13.001L12.011 20l6.23-7C23 8 17.5 1 12.01 6.002Z" />
              </svg>

            <span>Favoritar</span>
          </>
          )}
        </button>
      </div>
    </div>
  );
};

export default CardImage;