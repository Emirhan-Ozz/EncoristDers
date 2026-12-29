CREATE TABLE IF NOT EXISTS bildirim (
  id TEXT PRIMARY KEY,
  zaman INTEGER NOT NULL,
  tur TEXT NOT NULL,
  ders TEXT NOT NULL,
  anahtar TEXT NOT NULL,
  veri TEXT NOT NULL,
  bakildi INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS bildirim_sira ON bildirim(tur, zaman DESC);
