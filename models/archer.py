from models.character import Character
import random

class Archer(Character):
    SKILL_COST = 30

    def __init__(self, name: str):
        super().__init__(name=name, hp=110, energy=100, attack=18, char_type="archer")

    def use_skill(self, targets) -> dict:
        if not self.use_energy(self.SKILL_COST):
            return {"success": False, "message": f"{self._name} không đủ năng lượng!"}
        alive = [t for t in targets if t.is_alive]
        if not alive:
            return {"success": False, "message": "Không có mục tiêu!"}
        hits = []
        for _ in range(3):
            t = random.choice(alive)
            dmg = int(self._attack * 0.9) + random.randint(3, 10)
            dealt = t.take_damage(dmg)
            hits.append({"target": t.name, "damage": dealt})
        total = sum(h["damage"] for h in hits)
        return {
            "success": True,
            "action": "multi_shot",
            "attacker": self._name,
            "hits": hits,
            "total_damage": total,
            "message": f"🏹 {self._name} bắn MULTI SHOT! 3 phát tên, tổng {total} sát thương!"
        }