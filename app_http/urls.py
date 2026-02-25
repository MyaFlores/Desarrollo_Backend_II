from django.urls import path
from .views import novelas

urlpatterns = [
    path('novelas/', novelas),
]