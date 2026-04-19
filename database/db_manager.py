import sqlite3
import json
import os

DB_PATH = "game_saves.db"

class DatabaseManager:
    """Quản lý CSDL SQLite để lưu/tải game"""

    def __init__(self):
        self._init_db()

    def _init_db(self):
        with sqlite3.connect(DB_PATH) as conn:
            conn.execute("""
                CREATE TABLE IF NOT EXISTS saves (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    save_name TEXT UNIQUE NOT NULL,
                    game_data TEXT NOT NULL,
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            """)
            conn.commit()

    def save_game(self, save_name: str, game_data: dict) -> bool:
        try:
            with sqlite3.connect(DB_PATH) as conn:
                conn.execute("""
                    INSERT OR REPLACE INTO saves (save_name, game_data)
                    VALUES (?, ?)
                """, (save_name, json.dumps(game_data, ensure_ascii=False)))
                conn.commit()
            return True
        except Exception as e:
            print(f"Lỗi lưu game: {e}")
            return False

    def load_game(self, save_name: str) -> dict | None:
        with sqlite3.connect(DB_PATH) as conn:
            row = conn.execute(
                "SELECT game_data FROM saves WHERE save_name = ?", (save_name,)
            ).fetchone()
        return json.loads(row[0]) if row else None

    def list_saves(self) -> list:
        with sqlite3.connect(DB_PATH) as conn:
            rows = conn.execute(
                "SELECT save_name, created_at FROM saves ORDER BY created_at DESC"
            ).fetchall()
        return [{"name": r[0], "date": r[1]} for r in rows]

    def delete_save(self, save_name: str) -> bool:
        with sqlite3.connect(DB_PATH) as conn:
            conn.execute("DELETE FROM saves WHERE save_name = ?", (save_name,))
            conn.commit()
        return True

db = DatabaseManager()