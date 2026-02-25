from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json


# Base de datos simulada
lista_novelas = [
    {"id":1, "titulo":"Don Quijote", "autor":"Cervantes"},
    {"id":2, "titulo":"Cien Años de Soledad", "autor":"Garcia Marquez"},
    {"id":3, "titulo":"La Sombra del Viento", "autor":"Carlos Ruiz Zafón"},
    {"id":4, "titulo":"El Amor en los Tiempos del Cólera", "autor":"Garcia Marquez"},
    {"id":5, "titulo":"Rayuela", "autor":"Julio Cortázar"},
    {"id":6, "titulo":"La Casa de los Espíritus", "autor":"Isabel Allende"},
    {"id":7, "titulo":"Al final mueren los dos", "autor":"Adam Silvera"},
]


@csrf_exempt
def novelas(request):

    # GET → Consultar
    if request.method == "GET":

        return JsonResponse(lista_novelas, safe=False, status=200)



    # POST → Crear
    elif request.method == "POST":

        if not request.body:
            return JsonResponse({
                "mensaje":"No se enviaron datos"
            }, status=400)

        data = json.loads(request.body)

        nueva_novela = {
            "id": len(lista_novelas)+1,
            "titulo": data["titulo"],
            "autor": data["autor"]
        }

        lista_novelas.append(nueva_novela)

        return JsonResponse({
            "mensaje":"Novela creada",
            "data":nueva_novela
        }, status=201)



    # PUT → Actualizar
    elif request.method == "PUT":

        if not request.body:
            return JsonResponse({
                "mensaje":"No se enviaron datos"
            }, status=400)

        data = json.loads(request.body)

        for novela in lista_novelas:

            if novela["id"] == data["id"]:

                novela["titulo"] = data["titulo"]
                novela["autor"] = data["autor"]

                return JsonResponse({
                    "mensaje":"Novela actualizada",
                    "data":novela
                }, status=200)

        return JsonResponse({
            "mensaje":"Novela no encontrada"
        }, status=404)



    # DELETE → Eliminar
    elif request.method == "DELETE":

        if not request.body:
            return JsonResponse({
                "mensaje":"No se enviaron datos"
            }, status=400)

        data = json.loads(request.body)

        for novela in lista_novelas:

            if novela["id"] == data["id"]:

                lista_novelas.remove(novela)

                return JsonResponse({
                    "mensaje":"Novela eliminada"
                }, status=200)

        return JsonResponse({
            "mensaje":"Novela no encontrada"
        }, status=404)



    # Método no permitido
    else:

        return JsonResponse({
            "mensaje":"Método no permitido"
        }, status=405)