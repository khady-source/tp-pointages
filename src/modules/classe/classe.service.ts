import { GraphQLError } from "graphql";
import { pool } from "../../db.js";

export type ClasseInput = { nom?: string; niveau?: string };

export async function listerClasses() {
  const res = await pool.query(
    "SELECT * FROM classe WHERE deleted_at IS NULL ORDER BY nom"
  );
  return res.rows;
}

export async function trouverClasse(id: number) {
  const res = await pool.query(
    "SELECT * FROM classe WHERE id = $1 AND deleted_at IS NULL",
    [id]
  );
  return res.rows[0] ?? null;
}

export async function creerClasse(input: ClasseInput) {
  if (!input.nom) throw new GraphQLError("Le nom de la classe est obligatoire");
  const res = await pool.query(
    "INSERT INTO classe (nom, niveau) VALUES ($1, $2) RETURNING *",
    [input.nom, input.niveau ?? null]
  );
  return res.rows[0];
}

export async function modifierClasse(id: number, input: ClasseInput) {
  const res = await pool.query(
    `UPDATE classe SET
       nom    = COALESCE($2, nom),
       niveau = COALESCE($3, niveau),
       updated_at = NOW()
     WHERE id = $1 AND deleted_at IS NULL
     RETURNING *`,
    [id, input.nom ?? null, input.niveau ?? null]
  );
  if (res.rowCount === 0) throw new GraphQLError(`Classe ${id} introuvable`);
  return res.rows[0];
}

export async function supprimerClasse(id: number) {
  const res = await pool.query(
    "UPDATE classe SET deleted_at = NOW() WHERE id = $1 AND deleted_at IS NULL",
    [id]
  );
  if (res.rowCount === 0) throw new GraphQLError(`Classe ${id} introuvable`);
  return true;
}