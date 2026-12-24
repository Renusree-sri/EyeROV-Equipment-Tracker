
from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from rest_framework import viewsets

from .models import Equipment
from .serializers import EquipmentSerializer


class EquipmentViewSet(viewsets.ModelViewSet):
    queryset = Equipment.objects.all().order_by("-created_at")
    serializer_class = EquipmentSerializer

    def broadcast_update(self, action, equipment_id):
        channel_layer = get_channel_layer()

        async_to_sync(channel_layer.group_send)(
            "equipment_updates",
            {
                "type": "equipment.update",
                "data": {
                    "action": action,
                    "id": equipment_id,
                },
            },
        )

    def perform_create(self, serializer):
        equipment = serializer.save()
        self.broadcast_update("created", equipment.id)

    def perform_update(self, serializer):
        equipment = serializer.save()
        self.broadcast_update("updated", equipment.id)

    def perform_destroy(self, instance):
        equipment_id = instance.id
        instance.delete()
        self.broadcast_update("deleted", equipment_id)
