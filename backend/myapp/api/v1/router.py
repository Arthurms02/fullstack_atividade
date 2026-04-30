from rest_framework.routers import DefaultRouter

from .viewsets import  FotoViewSet, FavoritoViewSet

router = DefaultRouter()
router.register(r'favoritos', FavoritoViewSet, basename='Favorito')
router.register(r'fotos', FotoViewSet, basename='fotos')


urlpatterns = router.urls
