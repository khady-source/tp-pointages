-- ============================================================
-- Paramétrage
-- ============================================================
CREATE TABLE IF NOT EXISTS parametre (
  id          SERIAL PRIMARY KEY,
  cle         VARCHAR(50)  NOT NULL,
  valeur      VARCHAR(255) NOT NULL,
  description TEXT,
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  deleted_at  TIMESTAMPTZ           -- NULL = actif, sinon date de suppression
);

-- Une clé est unique… parmi les paramètres NON supprimés.
CREATE UNIQUE INDEX IF NOT EXISTS parametre_cle_unique
  ON parametre (cle) WHERE deleted_at IS NULL;

-- Valeurs de départ
INSERT INTO parametre (cle, valeur, description) VALUES
  ('TAUX_HORAIRE', '5000', 'Montant payé pour une heure de cours'),
  ('FENETRE_POINTAGE_MIN', '30', 'Minutes avant/après le début du cours pour pointer')
ON CONFLICT DO NOTHING;

-- ============================================================
-- Professeurs
-- ============================================================
-- Compteur qui sert à fabriquer les matricules : PROF-0001, PROF-0002…
CREATE SEQUENCE IF NOT EXISTS professeur_matricule_seq;

CREATE TABLE IF NOT EXISTS professeur (
  id         SERIAL PRIMARY KEY,
  matricule  VARCHAR(20) NOT NULL UNIQUE
             DEFAULT ('PROF-' || LPAD(nextval('professeur_matricule_seq')::text, 4, '0')),
  nom        VARCHAR(100) NOT NULL,
  prenom     VARCHAR(100) NOT NULL,
  email      VARCHAR(150),
  telephone  VARCHAR(30),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- ============================================================
-- Classes
-- ============================================================
CREATE TABLE IF NOT EXISTS classe (
  id         SERIAL PRIMARY KEY,
  nom        VARCHAR(100) NOT NULL,   -- ex. "L2 Informatique A"
  niveau     VARCHAR(50),             -- ex. "Licence 2"
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- ============================================================
-- Cours (la matière)
-- ============================================================
CREATE TABLE IF NOT EXISTS cours (
  id         SERIAL PRIMARY KEY,
  code       VARCHAR(20)  NOT NULL,   -- ex. "BD101"
  intitule   VARCHAR(150) NOT NULL,   -- ex. "Bases de données"
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- Le code d'un cours est unique parmi les cours non supprimés
CREATE UNIQUE INDEX IF NOT EXISTS cours_code_unique
  ON cours (code) WHERE deleted_at IS NULL;