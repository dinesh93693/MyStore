from rest_framework.response import Response
from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import IsAuthenticated,AllowAny
from django.contrib.auth.models import User
from rest_framework import status
from .models import Product,Category,Cart,CartItem,Order,OrderItem
from .serializers import ProductSerializer,CategorySerializer,RegisterSerializer,UserSerializer,CartItemSerializer,CartSerializer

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
@permission_classes([IsAuthenticated])
def get_cart(request):
    cart,created=Cart.objects.get_or_create(user=request.user)
    serializer=CartSerializer(cart)
    return Response(serializer.data)

@api_view(["POST"])  
@permission_classes([IsAuthenticated])
def add_to_cart(request):
    print("Content-Type:", request.content_type)
    print("Headers:", request.headers)
    print("Data:", request.data)
    product_id=request.data.get('product_id')
    product=Product.objects.get(id=product_id)
    cart,created=Cart.objects.get_or_create(user=request.user)
    item,created=CartItem.objects.get_or_create(cart=cart,product=product)
    if not created:
        item.quantity+=1
        item.save()
    return Response({'Message':'Product added to cart',"Cart":CartSerializer(cart).data})

@api_view(["POST"])  
@permission_classes([IsAuthenticated])
def remove_from_cart(request):
    item_id=request.data.get('item_id')
    CartItem.objects.filter(id=item_id).delete()
    return Response({'Message':'Item removed from cart'})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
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

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_order(request):
    try:
        data=request.data
        name=data.get('name')
        address=data.get('address')
        phone=data.get('phone')
        payment_method=data.get('payment_method','COD')

        #validate Phone
        if not phone.isdigit() or  len(phone)<10:
            return Response({'error':'invalid phone number'},status=400)

        #get users cart
        cart,created=Cart.objects.get_or_create(user=request.user)
        if not cart.items.exists():
            return Response({"error":"Cart is empty"},status=400)

        total=sum([item.product.price* item.quantity for item in cart.items.all()])
        order=Order.objects.create(user=request.user,total_amount=total)
        for item in cart.items.all():
            OrderItem.objects.create(
                order=order,
                Product=item.product,
                quantity=item.quantity,
                price=item.product.price,
            )
        
        #clear the cart
        cart.items.all().delete()
        return Response({'message':"order created succesfully","order_id":order.id})
    except Exception as e:
        return Response({"error":str(e)},status=500)

@api_view(['POST'])
@permission_classes([AllowAny])
def register_view(request):
    serializer=RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user=serializer.save()
        return Response({"message":"User created successfully","user":UserSerializer(user).data},status=status.HTTP_201_CREATED)
    return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)


