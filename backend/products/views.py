from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.core.paginator import Paginator, EmptyPage, PageNotAnInteger
from django.db.models import Q
from .models import Product, Category, Review
from .serializers import ProductSerializer, CategorySerializer

@api_view(['GET'])
def getCategories(request):
    categories = Category.objects.all()
    serializer = CategorySerializer(categories, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def getProducts(request):
    query = request.query_params.get('keyword')
    if query == None:
        query = ''

    # Base Queryset
    products = Product.objects.filter(
        Q(name__icontains=query) | Q(description__icontains=query),
        is_active=True
    )
    
    # Advanced Filtering
    category_slug = request.query_params.get('category')
    if category_slug:
        products = products.filter(category__slug=category_slug)
        
    brand = request.query_params.get('brand')
    if brand:
        products = products.filter(brand__icontains=brand)

    min_price = request.query_params.get('min_price')
    max_price = request.query_params.get('max_price')
    if min_price:
        products = products.filter(price__gte=min_price)
    if max_price:
        products = products.filter(price__lte=max_price)
        
    rating_filter = request.query_params.get('rating')
    if rating_filter:
        products = products.filter(rating__gte=rating_filter)

    # Sorting
    sort_by = request.query_params.get('sort')
    if sort_by == 'price_low':
        products = products.order_by('price')
    elif sort_by == 'price_high':
        products = products.order_by('-price')
    elif sort_by == 'top_rated':
        products = products.order_by('-rating', '-num_reviews')
    elif sort_by == 'newest':
        products = products.order_by('-created_at')
    else:
        products = products.order_by('-created_at') # default sort

    # Pagination
    page = request.query_params.get('page')
    paginator = Paginator(products, 8) # 8 items per page
    try:
        products = paginator.page(page)
    except PageNotAnInteger:
        products = paginator.page(1)
    except EmptyPage:
        products = paginator.page(paginator.num_pages)

    if page == None:
        page = 1

    page = int(page)
    serializer = ProductSerializer(products, many=True)
    return Response({
        'products': serializer.data, 
        'page': page, 
        'pages': paginator.num_pages,
        'total': paginator.count
    })

@api_view(['GET'])
def getProduct(request, slug):
    try:
        product = Product.objects.get(slug=slug, is_active=True)
        serializer = ProductSerializer(product, many=False)
        return Response(serializer.data)
    except Product.DoesNotExist:
        return Response({'detail': 'Product not found'}, status=404)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def createProductReview(request, slug):
    user = request.user
    product = Product.objects.get(slug=slug)
    data = request.data

    # 1 - Review already exists
    alreadyExists = product.review_set.filter(user=user).exists()
    if alreadyExists:
        content = {'detail': 'Product already reviewed'}
        return Response(content, status=400)

    # 2 - No Rating or 0
    elif data.get('rating') == 0 or not data.get('rating'):
        content = {'detail': 'Please select a rating'}
        return Response(content, status=400)

    # 3 - Create review
    else:
        review = Review.objects.create(
            user=user,
            product=product,
            name=user.first_name or user.username,
            rating=data['rating'],
            comment=data.get('comment', '')
        )

        reviews = product.review_set.all()
        product.num_reviews = len(reviews)

        total = 0
        for i in reviews:
            total += i.rating

        product.rating = total / len(reviews)
        product.save()

        return Response('Review Added')
