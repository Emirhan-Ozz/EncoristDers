CREATE TABLE ziyaretci (
  id TEXT PRIMARY KEY, ad TEXT NOT NULL DEFAULT '', ilk INTEGER NOT NULL, son INTEGER NOT NULL,
  cihaz TEXT, tarayici TEXT, sehir TEXT, ulke TEXT
);
CREATE TABLE olay (
  id TEXT PRIMARY KEY, z TEXT NOT NULL, oturum TEXT NOT NULL, zaman INTEGER NOT NULL,
  tur TEXT NOT NULL, ders TEXT NOT NULL, sayfa TEXT, veri TEXT NOT NULL DEFAULT '{}'
);
CREATE INDEX olay_zaman ON olay (zaman);
CREATE INDEX olay_kisi ON olay (z, zaman);
