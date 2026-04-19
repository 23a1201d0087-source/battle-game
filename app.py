from flask import Flask, render_template, request, jsonify, session
from flask_cors import CORS
from game.team import Team
from game.battle import BattleSystem
from database.db_manager import db
import json

app = Flask(__name__)
app.secret_key = "battle_game_secret_2024"
CORS(app)

# Lưu battle session trong memory
battles: dict[str, BattleSystem] = {}

# ── Routes ────────────────────────────────────────────────────────────

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/api/new-game", methods=["POST"])
def new_game():
    """Tạo trận đấu mới"""
    data = request.json
    session_id = data.get("session_id", "default")

    # Tạo team A (người chơi)
    team_a = Team(data.get("team_a_name", "Đội Anh Hùng"))
    for char in data.get("team_a", []):
        team_a.add_member(char["type"], char["name"])

    # Tạo team B (đối thủ tự động)
    team_b = Team(data.get("team_b_name", "Đội Quỷ"))
    for char in data.get("team_b", []):
        team_b.add_member(char["type"], char["name"])

    battle = BattleSystem(team_a, team_b)
    battles[session_id] = battle

    return jsonify({"success": True, "battle": battle.to_dict()})

@app.route("/api/action", methods=["POST"])
def do_action():
    """Thực hiện hành động trong lượt"""
    data = request.json
    session_id = data.get("session_id", "default")
    battle = battles.get(session_id)

    if not battle:
        return jsonify({"error": "Chưa có trận đấu"}), 404

    result = battle.execute_action(
        actor_index=data.get("actor_index", 0),
        action=data.get("action", "basic_attack"),
        target_index=data.get("target_index", 0)
    )
    return jsonify(result)

@app.route("/api/save", methods=["POST"])
def save_game():
    data = request.json
    session_id = data.get("session_id", "default")
    save_name = data.get("save_name", "save_1")
    battle = battles.get(session_id)

    if not battle:
        return jsonify({"error": "Không có game để lưu"}), 404

    ok = db.save_game(save_name, battle.to_dict())
    return jsonify({"success": ok})

@app.route("/api/saves", methods=["GET"])
def list_saves():
    return jsonify(db.list_saves())

@app.route("/api/load/<save_name>", methods=["GET"])
def load_game(save_name):
    data = db.load_game(save_name)
    if data:
        return jsonify({"success": True, "data": data})
    return jsonify({"error": "Không tìm thấy save"}), 404

@app.route("/api/delete/<save_name>", methods=["DELETE"])
def delete_save(save_name):
    db.delete_save(save_name)
    return jsonify({"success": True})

import os

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(debug=False, host="0.0.0.0", port=port)