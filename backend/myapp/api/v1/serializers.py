from requests import request

from myapp.models import Product, Foto, Favorito
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenRefreshSerializer


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = '__all__'

class FotoSerializer(serializers.ModelSerializer):
    favorito_id = serializers.SerializerMethodField()
    class Meta:
        model = Foto
        fields = ['id', 'titulo', 'descricao', 'imagem_url', 'created_at', 'favorito_id']


    def get_favorito_id(self, obj):
        user = self.context['request'].user
        if user.is_authenticated:
            favorito = Favorito.objects.filter(usuario=user, foto=obj).first()
            return favorito.id if favorito else None
        return None

class FavoritoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Favorito
        fields = ['id', 'usuario', 'foto', 'created_at']
        read_only_fields = ['usuario']

class CookieTokenRefreshSerializer(TokenRefreshSerializer):
    def validate(self, attrs):
        if not attrs.get("refresh"):
            attrs["refresh"] = self.context["request"].COOKIES.get("refresh_token")
        return super().validate(attrs)