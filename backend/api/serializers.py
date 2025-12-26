from rest_framework import serializers
from .models import Category, Tasker, Trip, Booking, Issue
from django.contrib.auth.models import User

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'iconUrl', 'description']

class TaskerSerializer(serializers.ModelSerializer):
    categoryName = serializers.ReadOnlyField()

    class Meta:
        model = Tasker
        fields = ['id', 'name', 'profilePicUrl', 'rating', 'bio', 'categoryName', 
                  'asset_type', 'asset_model', 'asset_color', 'asset_identifier', 'asset_summary']

class BookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = '__all__'

class IssueSerializer(serializers.ModelSerializer):
    class Meta:
        model = Issue
        fields = '__all__'

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']
