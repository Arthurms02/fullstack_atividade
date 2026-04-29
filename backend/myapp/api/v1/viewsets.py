from urllib import request

from django.conf import settings
from myapp.models import Product, Foto, Favorito
from rest_framework import status, viewsets
from rest_framework.response import Response
from rest_framework_simplejwt.serializers import TokenRefreshSerializer
from rest_framework_simplejwt.views import (TokenObtainPairView,
                                            TokenRefreshView)
from rest_framework import permissions

from .serializers import CookieTokenRefreshSerializer, FotoSerializer, ProductSerializer, FavoritoSerializer


class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

class FavoritoViewSet(viewsets.ModelViewSet):
    queryset = Favorito.objects.all()
    serializer_class = FavoritoSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_context(self):
        return {"request": self.request}

    def get_queryset(self):
        # retornar somente os Favorito do usuário autenticado
        return Favorito.objects.filter(usuario=self.request.user)

    def perform_create(self, serializer):
        # associar o Favorito ao usuário autenticado
        serializer.save(usuario=self.request.user)

    def create(self, request, *args, **kwargs):
        foto_id = request.data.get('foto')
        user = request.user

        # Verifica se já existe antes de tentar criar
        existe = Favorito.objects.filter(usuario=user, foto_id=foto_id).exists()

        if existe:
            return Response(
                {"detail": "Você já favoritou esta foto."},
                status=status.HTTP_400_BAD_REQUEST
            )

        return super().create(request, *args, **kwargs)

class FotoViewSet(viewsets.ModelViewSet):
    queryset = Foto.objects.all()
    serializer_class = FotoSerializer
    search_fields = ['titulo']
    filterset_fields = ['titulo']

    def get_serializer_context(self):
        return {"request": self.request}

class CustomTokenObtainPairView(TokenObtainPairView):
    def post(self, request, *args, **kwargs):
        response = super().post(request, *args, **kwargs)
        if response.status_code == 200:
            access_token = response.data.get("access")
            refresh_token = response.data.get("refresh")

            # Configura o cookie httpOnly
            response.set_cookie(
                key="access_token",
                value=access_token,
                httponly=True,
                secure=settings.SECURE_COOKIE,
                samesite="Lax",  # ou 'Strict' conforme necessidade
                max_age=3600,
                path="/"
            )

            response.set_cookie(
                key="refresh_token",
                value=refresh_token,
                httponly=True,
                secure=settings.SECURE_COOKIE,
                samesite="Lax",
                max_age=30 * 24 * 60 * 60,  # 30 dias
            )
        return response


class CustomTokenRefreshView(TokenRefreshView):
    serializer_class = CookieTokenRefreshSerializer
