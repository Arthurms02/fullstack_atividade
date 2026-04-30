from django.contrib import admin

from .models import Foto, Favorito


@admin.register(Foto)
class FotoAdmin(admin.ModelAdmin):
    list_display = ("titulo", "descricao", "created_at",)
    search_fields = ("titulo", "descricao", "created_at",)
    list_filter = ("titulo", "descricao", "created_at",)

@admin.register(Favorito)
class FavoritoAdmin(admin.ModelAdmin):
    list_display = ("usuario", "foto", "created_at",)
    search_fields = ("usuario", "foto", "created_at",)
    list_filter = ("usuario", "foto", "created_at",)
