import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import CardImage from "../components/CardImage";
import type { Foto } from "../lib/types/types";

function DashboardPageGaleria() {
    const navigate = useNavigate();
    const [page, setPage] = useState(1);

    const { data, isLoading, error } = useQuery({
        queryKey: ["fotos", page],
        queryFn: () => api.get(`/api/v1/fotos/?page=${page}`).then(res => res.data),
    });


    if (isLoading) return <p className="text-center mt-10">Carregando fotos...</p>;
    if (error) return <p className="text-center mt-10 text-red-500">Erro ao carregar as fotos.</p>;
    console.log("Meus itens da galeria:", data.results);
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Fotos</h1>
            <button
                onClick={() => navigate("/products/new")}
                className="mb-6 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
            >
                Novo Produto
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {data.results.map((foto: Foto) => (
                    <CardImage key={foto.id} foto={foto} />
                ))}
            </div>

            <div className="flex justify-center mt-8 space-x-4">
                <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                    className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
                >
                    Anterior
                </button>
                <button
                    onClick={() => setPage(page + 1)}
                    disabled={!data.next}
                    className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
                >
                    Próximo
                </button>
            </div>
        </div>
    );
}

export default DashboardPageGaleria;
