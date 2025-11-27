import qrcode
from io import BytesIO
from django.http import HttpResponse
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from .models import Student, Unit, Attendance, Enrollment
from .serializers import UnitSerializer, AttendanceSerializer
from rest_framework.response import Response
from django.contrib.auth.models import User
from rest_framework import status

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_units(request):
    student = Student.objects.get(user=request.user)
    enrollments = Enrollment.objects.filter(student=student)
    units = [en.unit for en in enrollments]
    serializer = UnitSerializer(units, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def generate_qr(request, unit_id):
    data = f"http://localhost:5173/scan/{unit_id}"  # Frontend scan page
    img = qrcode.make(data)
    buf = BytesIO()
    img.save(buf, format='PNG')
    return HttpResponse(buf.getvalue(), content_type='image/png')

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def mark_attendance(request, unit_id):
    student = Student.objects.get(user=request.user)
    unit = Unit.objects.get(id=unit_id)
    Attendance.objects.create(student=student, unit=unit)
    return HttpResponse(f"Attendance marked for {student.user.username} in {unit.name}")

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def attendance_records(request):
    attendance = Attendance.objects.all()
    serializer = AttendanceSerializer(attendance, many=True)
    return Response(serializer.data)




@api_view(['POST'])
def register(request):
    username = request.data.get('username')
    password = request.data.get('password')
    admission_no = request.data.get('admission_no')

    # Validate input
    if not username or not password or not admission_no:
        return Response({"error": "All fields are required"}, status=status.HTTP_400_BAD_REQUEST)

    if User.objects.filter(username=username).exists():
        return Response({"error": "Username already exists"}, status=status.HTTP_400_BAD_REQUEST)

    if Student.objects.filter(admission_no=admission_no).exists():
        return Response({"error": "Admission number already registered"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        user = User.objects.create_user(username=username, password=password)
        Student.objects.create(user=user, admission_no=admission_no)
        return Response({"message": "Registration successful"}, status=status.HTTP_201_CREATED)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
