from django.urls import path
from .views import RegisterCandidateView

urlpatterns = [
    path('register/', RegisterCandidateView.as_view(), name='register_candidate'),
]

