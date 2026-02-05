from django.http import HttpResponse

def home(request):
    return HttpResponse("Página Home del Parcial 1")

def about(request):
    return HttpResponse("Página About del Parcial 1")
