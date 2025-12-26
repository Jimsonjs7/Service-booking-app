from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Category, Tasker, Trip, Booking
from .serializers import CategorySerializer, TaskerSerializer, BookingSerializer
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from django.db.models import Q

@api_view(['GET'])
def category_list(request):
    categories = Category.objects.all()
    serializer = CategorySerializer(categories, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def category_search(request):
    query = request.GET.get('query', '')
    categories = Category.objects.filter(name__icontains=query)
    serializer = CategorySerializer(categories, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def top_taskers(request):
    taskers = Tasker.objects.all().order_by('-rating')[:5]
    serializer = TaskerSerializer(taskers, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def taskers_by_category(request):
    category_name = request.GET.get('category', '')
    if category_name:
        taskers = Tasker.objects.filter(category__name__iexact=category_name)
    else:
        taskers = Tasker.objects.all()
    serializer = TaskerSerializer(taskers, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def tasker_trips(request, pk):
    try:
        tasker = Tasker.objects.get(pk=pk)
    except Tasker.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    trips = Trip.objects.filter(tasker=tasker)
    # Frontend expects string array
    trip_data = [t.description for t in trips]
    return Response(trip_data)

@api_view(['POST'])
def create_booking(request):
    serializer = BookingSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def report_issue(request):
    # Minimal implementation
    return Response({'message': 'Issue reported successfully'}, status=status.HTTP_200_OK)

@api_view(['POST'])
def signup(request):
    name = request.data.get('name')
    email = request.data.get('email')
    password = request.data.get('password')
    
    if User.objects.filter(username=email).exists():
        return Response({'message': 'User already exists'}, status=status.HTTP_400_BAD_REQUEST)
    
    user = User.objects.create_user(username=email, email=email, password=password, first_name=name)
    return Response({'message': 'User created successfully', 'userId': user.id}, status=status.HTTP_201_CREATED)

@api_view(['POST'])
def signin(request):
    email = request.data.get('email') # Frontend sends email as identifier
    password = request.data.get('password')
    
    user = authenticate(username=email, password=password)
    if user:
        return Response({'message': 'Login successful', 'userId': user.id, 'token': 'mock-token-123'}, status=status.HTTP_200_OK)
    return Response({'message': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
