import { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { useAuth } from "../lib/context/AuthContext";

// Lazy Loading das páginas
const LoginPage = lazy(() => import("../pages/LoginPage"));
const DashboardPageGaleria = lazy(() => import("../pages/DashboardPageGaleria"));
const ImageFormPage = lazy(() => import("../pages/ImagemFormPage"));
const ImageDetailPage = lazy(() => import("../pages/ImagemDetailPage"));


function PrivateRoute({ children }: { children: JSX.Element }) {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated === null) {
    // Ainda validando, bloqueia tudo!
    return <div>Verificando sessão...</div>;
  }

  if (isAuthenticated === false) {
    // Sessão inválida, redireciona sem renderizar nada
    window.location.href = "/login";
    return null;
  }

  return children;
}

export function AppRoutes() {
  return (
    <Suspense fallback={<p>Carregando...</p>}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <DashboardPageGaleria />
            </PrivateRoute>
          }
        />
        <Route
          path="/image/new"
          element={
            <PrivateRoute>
              <ImageFormPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/image/:id"
          element={
            <PrivateRoute>
              <ImageDetailPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/image/:id/edit"
          element={
            <PrivateRoute>
              <ImageFormPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </Suspense>
  );
}