from django.urls import path
from . import views

urlpatterns = [
    path('', views.getProducts, name='products'),
    path('categories/', views.getCategories, name='categories'),
    path('<str:slug>/', views.getProduct, name='product'),
    path('<str:slug>/reviews/', views.createProductReview, name='create-review'),
]
