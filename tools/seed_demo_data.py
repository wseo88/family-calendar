import os
from datetime import date, timedelta

import httpx
from dotenv import load_dotenv


def main() -> None:
  """
  Seed some demo calendar_items into Supabase using its REST API.

  Run with: uv run seed-demo-data
  """
  load_dotenv()

  supabase_url = os.getenv("SUPABASE_URL")
  supabase_service_key = os.getenv("SUPABASE_SERVICE_ROLE_KEY")

  if not supabase_url or not supabase_service_key:
    raise SystemExit(
      "SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set in your environment (.env)."
    )

  client = httpx.Client(
    base_url=f"{supabase_url}/rest/v1",
    headers={
      "apikey": supabase_service_key,
      "Authorization": f"Bearer {supabase_service_key}",
      "Content-Type": "application/json",
      "Prefer": "return=minimal",
    },
    timeout=10,
  )

  today = date.today()

  items = [
    {
      "title": "Soccer practice",
      "date": today.isoformat(),
      "time": "17:30",
      "type": "event",
      "notes": "Field 3, bring water.",
    },
    {
      "title": "Family dinner",
      "date": today.isoformat(),
      "time": "19:00",
      "type": "meal",
      "notes": "Taco night 🌮",
    },
    {
      "title": "Pediatrician appointment",
      "date": (today + timedelta(days=1)).isoformat(),
      "time": "09:00",
      "type": "event",
      "notes": "Arrive 15 minutes early.",
    },
  ]

  resp = client.post("/calendar_items", json=items)
  resp.raise_for_status()
  print("Seeded demo calendar_items.")


if __name__ == "__main__":
  main()

