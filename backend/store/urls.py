from django.urls import path
from . import views

urlpatterns = [
    path('product/',views.get_products),
    path('product/<int:pk>/',views.get_product),
    path('category/',views.get_category),
    path('cart/',views.get_cart),
    path('cart/add/',views.add_to_cart),
    path('cart/remove/',views.remove_from_cart),
    path('cart/update/',views.update_cart_quantity),
]
