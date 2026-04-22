import { useState } from "react";
import type { Foto } from "../lib/types/types";
import { favoritarFoto, desfavoritarFoto } from "../services/api";

const CardImage = ({ foto }: { foto: Foto }) => {
  const [favoritoId, setFavoritoId] = useState<number | null>(foto.favorito_id || null);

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


  return (
    <div className="md:col-span-4 group">
      <div  className="bg-surface-container-lowest rounded-xl p-4 transition-all hover:bg-surface-container-low">
        <div className="relative overflow-hidden rounded-lg aspect-[4/3] mb-4">
          <img
            alt={foto.titulo}
            className="w-100 h-full object-cover transition-transform duration-700 group-hover:scale-105"
            data-alt={foto.descricao}
            src={foto.imagem_url}
          />
        </div>
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-manrope font-bold text-on-surface">{foto.titulo}</h3>
            <p className="text-on-surface-variant font-body body-md">{foto.descricao}</p>
          </div>
          <button
            onClick={handleFavorite}
            className={`p-2 transition-colors ${
              favoritoId ? "text-red-500" : "text-gray-500"
            }`}
          >
            <span className="material-symbols-outlined">
              {favoritoId ? "favorite" : "favorite_border"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardImage;