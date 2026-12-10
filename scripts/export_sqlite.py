import sqlite3
import json
import os

db_path = os.path.join(os.path.dirname(__file__), "..", "prisma", "dev.db")
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
cursor = conn.cursor()

tables = [
    "User", "Brand", "Category", "PriceBand", "Laptop",
    "LaptopImage", "LaptopUnit", "Blog", "Faq",
    "ComparisonRow", "ServiceArea", "SiteCounter", "SiteSetting"
]

data = {}
for table in tables:
    try:
        cursor.execute(f"SELECT * FROM {table}")
        rows = [dict(row) for row in cursor.fetchall()]
        data[table] = rows
        print(f"Read {len(rows)} rows from {table}")
    except Exception as e:
        print(f"Error on {table}: {e}")

out_path = os.path.join(os.path.dirname(__file__), "..", "scratch", "sqlite_dump.json")
os.makedirs(os.path.dirname(out_path), exist_ok=True)
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2, default=str)

print(f"Successfully dumped to {out_path}")
conn.close()
