from models.character import Character
import random

class Mage(Character):
    SKILL_COST = 40

    def __init__(self, name: str):
        super().__init__(name=name, hp=90, energy=120, attack=12, char_type="mage")

    def use_skill(self, targets) -> dict:
        if not self.use_energy(self.SKILL_COST):
            return {"success": False, "message": f"{self._name} không đủ năng lượng!"}
        if not targets:
            return {"success": False, "message": "Không có mục tiêu!"}
        results = []
        total = 0
        for t in targets:
            if t.is_alive:
                dmg = int(self._attack * 2.2) + random.randint(5, 15)
                dealt = t.take_damage(dmg)
                total += dealt
                results.append({"target": t.name, "damage": dealt})
        return {
            "success": True,
            "action": "fireball",
            "attacker": self._name,
            "hits": results,
            "total_damage": total,
            "message": f"🔥 {self._name} tung FIREBALL! Tổng {total} sát thương lên {len(results)} kẻ thù!"
        }