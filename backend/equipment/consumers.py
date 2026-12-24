
from channels.generic.websocket import AsyncJsonWebsocketConsumer


class EquipmentConsumer(AsyncJsonWebsocketConsumer):

    async def connect(self):

        user = self.scope["user"]

        # Allow only authenticated users
        if not user.is_authenticated:
            await self.close(code=4401)
            return

        self.group_name = "equipment_updates"

        await self.channel_layer.group_add(
            self.group_name,
            self.channel_name
        )

        await self.accept()

    async def disconnect(self, close_code):

        if hasattr(self, "group_name"):
            await self.channel_layer.group_discard(
                self.group_name,
                self.channel_name
            )

    async def equipment_update(self, event):

        await self.send_json(event["data"])
