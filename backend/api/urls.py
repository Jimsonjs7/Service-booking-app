from django.urls import path
from . import views

urlpatterns = [
    path('categories', views.category_list),
    path('categories/search', views.category_search),
    path('taskers/top', views.top_taskers),
    path('categories/taskers', views.taskers_by_category),
    path('taskers/<int:pk>/trips', views.tasker_trips),
    path('bookings', views.create_booking),
    path('issues/report', views.report_issue),
    path('auth/signup', views.signup),
    path('auth/signin', views.signin),
]
