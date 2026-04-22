from django.db import models
from django.contrib.auth.models import User


class Product(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    image_url = models.URLField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class Foto(models.Model):
    titulo = models.CharField(max_length=255)
    descricao = models.TextField()
    imagem_url = models.URLField()
    isFavorita = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.titulo

class Favorito(models.Model):
    usuario = models.ForeignKey(User, on_delete=models.CASCADE, related_name='Favorito')
    foto = models.ForeignKey(Foto, on_delete=models.CASCADE, related_name='favoritada_por_usuario')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('usuario', 'foto')

    def __str__(self):
        return self.usuario.username