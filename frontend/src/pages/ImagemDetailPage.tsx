import {useQuery} from "@tanstack/react-query";
import {useNavigate, useParams} from "react-router-dom";
import api from "../services/api";

function ImagemDetailPage() {
  const {id} = useParams();
  const navigate = useNavigate();

  const {data: foto, isLoading, error} = useQuery({
    queryKey: ["foto", id],
    queryFn: () => api.get(`/api/v1/fotos/${id}/`).then((res) => res.data),
    enabled: !!id,
  });

  const handleDelete = async () => {
    if (confirm("Tem certeza que deseja excluir esta foto?")) {
      try {
        await api.delete(`/api/v1/fotos/${id}/`);
        navigate("/");
      } catch (error) {
        alert(`Erro ao excluir foto: ${error}.`);
      }
    }
  };

  if (isLoading)
    return <p className="text-center mt-10">Carregando foto...</p>;

  if (error)
    return (
      <p className="text-center mt-10 text-red-500">
        Erro ao carregar a foto.
      </p>
    );

  return (
    <div className="flex justify-center items-center min-h-screen p-4 bg-gray-100">
      <div className="w-full max-w-3xl bg-white shadow-md rounded p-8 space-y-6 text-center">
        <h1 className="text-3xl font-bold text-black">Detalhes da Foto</h1>
        {foto.imagem_url && (
          <div className="flex justify-center">
            <img
              src={foto.imagem_url}
              alt={foto.titulo}
              className="w-full max-w-lg h-auto object-contain rounded"
            />
          </div>
        )}
        <h2 className="text-2xl font-semibold text-black">{foto.titulo}</h2>
        <p className="text-gray-700">{foto.descricao}</p>

        <div className="flex flex-col md:flex-row gap-4 justify-center mt-6">
          <button
            onClick={() => navigate(`/image/${foto.id}/edit/`)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full md:w-auto"
          >
            Editar Foto
          </button>
          <button
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded w-full md:w-auto"
          >
            Excluir Foto
          </button>
          <button
            onClick={() => navigate("/")}
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded w-full md:w-auto"
          >
            Voltar
          </button>
        </div>
        </div>
    </div>
  );
}

export default ImagemDetailPage;