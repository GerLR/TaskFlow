from django.urls import path
from .views import TareaListView

urlpatterns = [
    path("tareas/", TareaListView.as_view()),
]
