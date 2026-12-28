-- Takipten önce tarayıcılarda birikmiş sonuçlar (bir kez alınır). tur: puan, gorev, yanlis, cevap
CREATE TABLE eski (
  id TEXT PRIMARY KEY, z TEXT NOT NULL, ders TEXT NOT NULL, tur TEXT NOT NULL,
  n INTEGER NOT NULL, toplam INTEGER NOT NULL, veri TEXT NOT NULL, zaman INTEGER NOT NULL
);
CREATE INDEX eski_kisi ON eski (z);
