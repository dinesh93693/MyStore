from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import Product,Category,Cart,CartItem
from .serializers import ProductSerializer,CategorySerializer,CartItemSerializer,CartSerializer

@api_view(["GET"])
def get_products(request):
    products=Product.objects.all()
    serializer=ProductSerializer(products,many=True)
    return Response(serializer.data)
@api_view(["GET"])
def get_product(request,pk):
    try:
        products=Product.objects.get(id=pk)
        serializer=ProductSerializer(products,context={"request":request})
        return Response(serializer.data)
    except products.DoesNotExist:
        return Response({'error':'Product not found'},status =404)
@api_view(["GET"])
def get_category(request):
    categories=Category.objects.all()
    serializer=CategorySerializer(categories,many=True)
    return Response(serializer.data)

@api_view(["GET"])
def get_cart(request):
    cart,created=Cart.objects.get_or_create(user=None)
    serializer=CartSerializer(cart)
    return Response(serializer.data)

@api_view(["POST"])  
def add_to_cart(request):
    product_id=request.data.get('product_id')
    product=Product.objects.get(id=product_id)
    cart,created=Cart.objects.get_or_create(user=None)
    item,created=CartItem.objects.get_or_create(cart=cart,product=product)
    if not created:
        item.quantity+=1
        item.save()
    return Response({'Message':'Product added to cart',"Cart":CartSerializer(cart).data})

@api_view(["POST"])  
def remove_from_cart(request):
    item_id=request.data.get('item_id')
    CartItem.objects.filter(id=item_id).delete()
    return Response({'Message':'Item removed from cart'})


@api_view(['POST'])
def update_cart_quantity(request):
    item_id=request.data.get('item_id')
    quantity=request.data.get('quantity')

    if item_id and quantity is None:
        return Response({'error':'item id and quantity is required'},status=400)
    try:
        item=CartItem.objects.get(id=item_id)
        
        # return Response({'message':'Cart item updated succesfully'})
        if int(quantity)<1:
            item.delete()
            return Response({'Error':'quantity must be atleast 1'},status=400)
        item.quantity=quantity
        item.save()
        serializer=CartItemSerializer(item)
        return Response(serializer.data)
    except CartItem.DoesNotExist:
        return Response({'error':'Cart item not found'},status=400)