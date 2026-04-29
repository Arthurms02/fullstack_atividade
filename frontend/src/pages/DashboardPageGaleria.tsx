import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import api from "../services/api";
import CardImage from "../components/CardImage";
import type { Foto } from "../lib/types/types";



function DashboardPageGaleria() {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();

    const [page, setPage] = useState(1);
    const [filtro, setFiltro] = useState("");

    const { data, isLoading, error } = useQuery({
        queryKey: ["fotos", page],
        queryFn: () => api.get(`/api/v1/fotos/?page=${page}`).then(res => res.data),
    });

    const {data: fotosFiltradas, isLoading: isLoadingFiltro, error: errorFiltro } = useQuery({
        queryKey: ["fotos", filtro],
        queryFn: () => api.get(`/api/v1/fotos/?search=${filtro}`).then(res => res.data),
        enabled: !!filtro, // A consulta só será executada se houver um filtro
    });

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFiltro(e.target.value);
    }


    if (isLoading) return <p className="text-center mt-10">{t("loadingPhotos")}</p>;
    if (isLoadingFiltro) return <p className="text-center mt-10">{t("loadingFilteredPhotos")}</p>;

    if (error) return <p className="text-center mt-10 text-red-500">{t("errorLoadingPhotos")}</p>;
    if (errorFiltro) return <p className="text-center mt-10 text-red-500">{t("errorLoadingFilteredPhotos")}</p>;
    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold mb-6">{t("welcome")}</h1>
                <div className="flex items-center space-x-4">
                    <input
                        type="text"
                        placeholder={t("searchPlaceholder")}
                        value={filtro}
                        onChange={handleSearchChange}
                        className="border rounded-md p-2"
                    />
                    <p>{t("photosFound", { count: fotosFiltradas?.count || data?.count })}</p>
                </div>
                <button
                    onClick={() => navigate("/image/new")}
                    className="mb-6 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
                >
                    {t("newPhoto")}
                </button>
                <button className="mb-6 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded" onClick={() => i18n.changeLanguage("en")} >
                    English
                </button>
                <button className="mb-6 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded" onClick={() => i18n.changeLanguage("pt")} >
                    Português
                </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
                {(filtro ? fotosFiltradas?.results : data.results)?.map((foto: Foto) => (
                    <CardImage key={foto.id} foto={foto} />
                ))}
            </div>

            <div className="flex justify-center mt-8 space-x-4">
                <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                    className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
                >
                    {t("previous")}
                </button>
                <button
                    onClick={() => setPage(page + 1)}
                    disabled={!data.next}
                    className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
                >
                    {t("next")}
                </button>
            </div>
        </div>
    );
}

export default DashboardPageGaleria;
