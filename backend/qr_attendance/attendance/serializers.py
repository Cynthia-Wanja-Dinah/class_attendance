from rest_framework import serializers
from .models import Unit, Attendance

class UnitSerializer(serializers.ModelSerializer):
    class Meta:
        model = Unit
        fields = ['id', 'code', 'name']

class AttendanceSerializer(serializers.ModelSerializer):
    student = serializers.StringRelatedField()
    unit = serializers.StringRelatedField()
    
    class Meta:
        model = Attendance
        fields = ['id', 'student', 'unit', 'timestamp']
