from rest_framework.routers import DefaultRouter

from .viewsets import ProductViewSet, FotoViewSet, FavoritoViewSet, CustomTokenObtainPairView, CustomTokenRefreshView

router = DefaultRouter()
router.register(r'products', ProductViewSet)
router.register(r'favoritos', FavoritoViewSet, basename='Favorito')
router.register(r'fotos', FotoViewSet, basename='fotos')


urlpatterns = router.urls
