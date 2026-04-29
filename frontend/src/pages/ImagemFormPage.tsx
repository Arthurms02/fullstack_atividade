import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import * as yup from "yup";
import api from "../services/api";
import type { FotoFormData } from "../lib/types/types";


const schema = yup.object().shape({
    titulo: yup.string().required("Título obrigatório"),
    descricao: yup.string().required("Descrição obrigatória"),
    imagem_url: yup.string().url("URL inválida").required("Imagem obrigatória"),
});

function ImagemFormPage() {
    const navigate = useNavigate();
    const { id } = useParams();

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<FotoFormData>({
        resolver: yupResolver(schema),
    });

    useEffect(() => {
        if (id) {
            api.get(`/api/v1/fotos/${id}/`).then((res) => {
                const foto = res.data;
                setValue("titulo", foto.titulo);
                setValue("descricao", foto.descricao);
                setValue("imagem_url", foto.imagem_url);
            });
        }
    }, [id, setValue]);

    const onSubmit = async (data: FotoFormData) => {
        try {
            if (id) {
                await api.put(`/api/v1/fotos/${id}/`, data);
            } else {
                await api.post("/api/v1/fotos/", data);
            }
            navigate("/");
        } catch (error) {
            alert(`Erro ao salvar foto: ${error}.`);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen p-4">
            <div className="w-full max-w-3xl bg-white shadow-md rounded p-8 space-y-6">
                <h1 className="text-3xl font-bold text-center text-gray-800">
                    {id ? "Editar Foto" : "Adicionar Nova Foto"}
                </h1>
                <button
                    onClick={() => navigate("/")}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
                >
                    Voltar
                </button>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Título
                        </label>
                        <input
                            type="text"
                            {...register("titulo")}
                            className={`mt-1 block w-full border ${
                                errors.titulo ? "border-red-500" : "border-gray-300"
                            } rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-500`}
                            placeholder="Título da foto"
                        />
                        <p className="text-red-500 text-sm mt-1">
                            {errors.titulo?.message}
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Descrição
                        </label>
                        <textarea
                            {...register("descricao")}
                            className={`mt-1 block w-full border ${
                                errors.descricao ? "border-red-500" : "border-gray-300"
                            } rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-500`}
                            placeholder="Descrição da foto"
                        />
                        <p className="text-red-500 text-sm mt-1">
                            {errors.descricao?.message}
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            URL da Imagem
                        </label>
                        <input
                            type="text"
                            {...register("imagem_url")}
                            className={`mt-1 block w-full border ${
                                errors.imagem_url ? "border-red-500" : "border-gray-300"
                            } rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-500`}
                            placeholder="URL da imagem"
                        />
                        <p className="text-red-500 text-sm mt-1">
                            {errors.imagem_url?.message}
                        </p>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                        {id ? "Salvar Alterações" : "Adicionar Foto"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ImagemFormPage;