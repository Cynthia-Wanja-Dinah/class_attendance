from django.urls import path
from . import views

urlpatterns = [
    path('my-units/', views.my_units),
    path('qr/<int:unit_id>/', views.generate_qr),
    path('scan/<int:unit_id>/', views.mark_attendance),
    path('admin/attendance/', views.attendance_records),
    path('register/', views.register),  # <-- registration endpoint
]
