import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
    en: {
        translation: {
            welcome: "Welcome to the Photo Gallery",
            searchPlaceholder: "Search photos...",
            photosFound: "{{count}} photos found",
            loadingPhotos: "Loading photos...",
            loadingFilteredPhotos: "Loading filtered photos...",
            errorLoadingPhotos: "Error loading photos.",
            errorLoadingFilteredPhotos: "Error loading filtered photos.",
            next: "Next",
            previous: "Previous",
            newPhoto: "New Photo"
        }
    },
    pt: {
        translation: {
            welcome: "Bem-vindo à Galeria de Fotos",
            searchPlaceholder: "Pesquisar fotos...",
            photosFound: "{{count}} fotos encontradas",
            loadingPhotos: "Carregando fotos...",
            loadingFilteredPhotos: "Carregando fotos filtradas...",
            errorLoadingPhotos: "Erro ao carregar as fotos.",
            errorLoadingFilteredPhotos: "Erro ao carregar as fotos filtradas.",
            next: "Próxima",
            previous: "Anterior",
            newPhoto: "Nova Foto"
        }
    }
};

i18n.use(initReactI18next).init({
    resources,
    lng: "pt",
    fallbackLng: "en",
    interpolation: {
        escapeValue: false
    }
});

export default i18n;