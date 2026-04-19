from models.warrior import Warrior
from models.mage import Mage
from models.archer import Archer

CHARACTER_CLASSES = {
    "warrior": Warrior,
    "mage": Mage,
    "archer": Archer
}

class Team:
    """Quản lý một đội hình chiến đấu"""

    def __init__(self, name: str):
        self.name = name
        self.members: list = []

    def add_member(self, char_type: str, char_name: str) -> bool:
        if len(self.members) >= 4:
            return False
        cls = CHARACTER_CLASSES.get(char_type)
        if cls:
            self.members.append(cls(char_name))
            return True
        return False

    @property
    def alive_members(self):
        return [m for m in self.members if m.is_alive]

    @property
    def is_defeated(self) -> bool:
        return len(self.alive_members) == 0

    def to_dict(self) -> dict:
        return {
            "name": self.name,
            "members": [m.to_dict() for m in self.members]
        }