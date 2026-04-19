from abc import ABC, abstractmethod
import random

class Character(ABC):
    def __init__(self, name: str, hp: int, energy: int, attack: int, char_type: str):
        self._name = name
        self._max_hp = hp
        self._hp = hp
        self._max_energy = energy
        self._energy = energy
        self._attack = attack
        self._char_type = char_type
        self._is_alive = True

    @property
    def name(self): return self._name
    @property
    def hp(self): return self._hp
    @property
    def max_hp(self): return self._max_hp
    @property
    def energy(self): return self._energy
    @property
    def max_energy(self): return self._max_energy
    @property
    def attack(self): return self._attack
    @property
    def char_type(self): return self._char_type
    @property
    def is_alive(self): return self._is_alive

    def take_damage(self, damage: int) -> int:
        actual = min(damage, self._hp)
        self._hp = max(0, self._hp - damage)
        if self._hp == 0:
            self._is_alive = False
        return actual

    def heal(self, amount: int) -> int:
        healed = min(amount, self._max_hp - self._hp)
        self._hp += healed
        return healed

    def restore_energy(self, amount: int):
        self._energy = min(self._max_energy, self._energy + amount)

    def use_energy(self, cost: int) -> bool:
        if self._energy >= cost:
            self._energy -= cost
            return True
        return False

    def basic_attack(self, target: 'Character') -> dict:
        damage = self._attack + random.randint(-2, 5)
        dealt = target.take_damage(damage)
        self.restore_energy(10)
        return {
            "attacker": self._name,
            "target": target.name,
            "damage": dealt,
            "action": "basic_attack",
            "message": f"{self._name} tấn công {target.name} gây {dealt} sát thương!"
        }

    @abstractmethod
    def use_skill(self, targets) -> dict:
        pass

    def to_dict(self) -> dict:
        return {
            "name": self._name,
            "char_type": self._char_type,
            "hp": self._hp,
            "max_hp": self._max_hp,
            "energy": self._energy,
            "max_energy": self._max_energy,
            "attack": self._attack,
            "is_alive": self._is_alive
        }