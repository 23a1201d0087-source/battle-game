import random
from game.team import Team

class BattleSystem:
    """
    Hệ thống chiến đấu theo lượt
    OOP: Composition (BattleSystem chứa 2 Team)
    """

    def __init__(self, team_a: Team, team_b: Team):
        self.team_a = team_a
        self.team_b = team_b
        self.turn = 1
        self.log = []
        self.winner = None
        self.active_team = team_a  # Bên đi trước

    def _switch_turn(self):
        if self.active_team == self.team_a:
            self.active_team = self.team_b
        else:
            self.active_team = self.team_a
            self.turn += 1

    def _get_enemy_team(self) -> Team:
        return self.team_b if self.active_team == self.team_a else self.team_a

    def execute_action(self, actor_index: int, action: str, target_index: int = 0) -> dict:
        """
        Thực thi một hành động trong lượt
        action: "basic_attack" | "skill"
        """
        actors = self.active_team.alive_members
        enemies = self._get_enemy_team().alive_members

        if not actors or not enemies:
            return {"error": "Không còn nhân vật hợp lệ"}

        actor_index = min(actor_index, len(actors) - 1)
        actor = actors[actor_index]

        if action == "basic_attack":
            target = enemies[min(target_index, len(enemies) - 1)]
            result = actor.basic_attack(target)
        elif action == "skill":
            result = actor.use_skill(enemies)
        else:
            return {"error": "Hành động không hợp lệ"}

        self.log.append(result.get("message", ""))
        self._check_winner()
        self._switch_turn()

        return {
            "result": result,
            "turn": self.turn,
            "winner": self.winner,
            "team_a": self.team_a.to_dict(),
            "team_b": self.team_b.to_dict(),
            "active_team": self.active_team.name,
            "log": self.log[-5:]  # 5 dòng log gần nhất
        }

    def _check_winner(self):
        if self.team_a.is_defeated:
            self.winner = self.team_b.name
        elif self.team_b.is_defeated:
            self.winner = self.team_a.name

    def to_dict(self) -> dict:
        return {
            "turn": self.turn,
            "team_a": self.team_a.to_dict(),
            "team_b": self.team_b.to_dict(),
            "active_team": self.active_team.name,
            "winner": self.winner,
            "log": self.log
        }