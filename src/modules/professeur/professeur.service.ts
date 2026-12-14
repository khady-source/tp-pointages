import { GraphQLError } from "graphql";
import { pool } from "../../db.js";

export type ProfesseurInput = {
  nom?: string;
  prenom?: string;
  email?: string;
  telephone?: string;
};

export async function listerProfesseurs() {
  const res = await pool.query(
    "SELECT * FROM professeur WHERE deleted_at IS NULL ORDER BY nom, prenom"
  );
  return res.rows;
}

export async function trouverProfesseur(id: number) {
  const res = await pool.query(
    "SELECT * FROM professeur WHERE id = $1 AND deleted_at IS NULL",
    [id]
  );
  return res.rows[0] ?? null;
}

export async function trouverProfesseurParMatricule(matricule: string) {
  const res = await pool.query(
    "SELECT * FROM professeur WHERE matricule = $1 AND deleted_at IS NULL",
    [matricule]
  );
  return res.rows[0] ?? null;
}

export async function creerProfesseur(input: ProfesseurInput) {
  // Pas de matricule dans l'INSERT : la base le génère (DEFAULT).
  const res = await pool.query(
    `INSERT INTO professeur (nom, prenom, email, telephone)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [input.nom, input.prenom, input.email ?? null, input.telephone ?? null]
  );
  return res.rows[0];
}

export async function modifierProfesseur(id: number, input: ProfesseurInput) {
  // COALESCE(nouvelle valeur, ancienne valeur) : si un champ n'est pas envoyé
  // (null), on garde l'ancienne valeur.
  const res = await pool.query(
    `UPDATE professeur SET
       nom       = COALESCE($2, nom),
       prenom    = COALESCE($3, prenom),
       email     = COALESCE($4, email),
       telephone = COALESCE($5, telephone),
       updated_at = NOW()
     WHERE id = $1 AND deleted_at IS NULL
     RETURNING *`,
    [id, input.nom ?? null, input.prenom ?? null, input.email ?? null, input.telephone ?? null]
  );
  if (res.rowCount === 0) throw new GraphQLError(`Professeur ${id} introuvable`);
  return res.rows[0];
}

// Suppression soft
export async function supprimerProfesseur(id: number) {
  const res = await pool.query(
    "UPDATE professeur SET deleted_at = NOW() WHERE id = $1 AND deleted_at IS NULL",
    [id]
  );
  if (res.rowCount === 0) throw new GraphQLError(`Professeur ${id} introuvable`);
  return true;
}