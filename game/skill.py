import random

class Skill:
    def __init__(self, name: str, damage: int, description: str):
        self.name = name
        self.damage = damage
        self.description = description

    def use(self, caster, targets: list):
        if not targets:
            return {"message": "Không có mục tiêu"}

        target = random.choice(targets)
        target.hp -= self.damage

        return {
            "message": f"{caster.name} dùng {self.name} gây {self.damage} damage lên {target.name}"
        }
