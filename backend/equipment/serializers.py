
from rest_framework import serializers
from .models import Equipment


class EquipmentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Equipment
        fields = [
            "id",
            "name",
            "equipment_type",
            "status",
            "created_at",
            "updated_at",
        ]
