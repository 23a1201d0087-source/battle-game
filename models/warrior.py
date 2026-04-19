from models.character import Character
import random

class Warrior(Character):
    SKILL_COST = 25

    def __init__(self, name: str):
        super().__init__(name=name, hp=150, energy=80, attack=20, char_type="warrior")
        self._shield = 0

    def take_damage(self, damage: int) -> int:
        if self._shield > 0:
            blocked = min(self._shield, damage)
            self._shield -= blocked
            damage -= blocked
        return super().take_damage(damage)

    def use_skill(self, targets) -> dict:
        if not self.use_energy(self.SKILL_COST):
            return {"success": False, "message": f"{self._name} không đủ năng lượng!"}
        target = targets[0] if targets else None
        if not target:
            return {"success": False, "message": "Không có mục tiêu!"}
        self._shield = 30
        damage = int(self._attack * 1.5) + random.randint(0, 8)
        dealt = target.take_damage(damage)
        return {
            "success": True,
            "action": "shield_bash",
            "attacker": self._name,
            "target": target.name,
            "damage": dealt,
            "message": f"⚔️ {self._name} dùng SHIELD BASH! Gây {dealt} sát thương và dựng khiên 30!"
        }

    def to_dict(self) -> dict:
        d = super().to_dict()
        d["shield"] = self._shield
        return d