import { GraphQLError } from "graphql";
import { pool } from "../../db.js";

export type CoursInput = { code?: string; intitule?: string };

export async function listerCours() {
  const res = await pool.query(
    "SELECT * FROM cours WHERE deleted_at IS NULL ORDER BY code"
  );
  return res.rows;
}

export async function trouverCours(id: number) {
  const res = await pool.query(
    "SELECT * FROM cours WHERE id = $1 AND deleted_at IS NULL",
    [id]
  );
  return res.rows[0] ?? null;
}

// Vérifie qu'aucun AUTRE cours actif n'utilise déjà ce code
async function verifierCodeLibre(code: string, idActuel?: number) {
  const res = await pool.query(
    "SELECT id FROM cours WHERE code = $1 AND deleted_at IS NULL AND id <> $2",
    [code, idActuel ?? 0]
  );
  if (res.rowCount! > 0) throw new GraphQLError(`Le code ${code} est déjà utilisé`);
}

export async function creerCours(input: CoursInput) {
  if (!input.code || !input.intitule) {
    throw new GraphQLError("Le code et l'intitulé sont obligatoires");
  }
  await verifierCodeLibre(input.code);
  const res = await pool.query(
    "INSERT INTO cours (code, intitule) VALUES ($1, $2) RETURNING *",
    [input.code, input.intitule]
  );
  return res.rows[0];
}

export async function modifierCours(id: number, input: CoursInput) {
  if (input.code) await verifierCodeLibre(input.code, id);
  const res = await pool.query(
    `UPDATE cours SET
       code     = COALESCE($2, code),
       intitule = COALESCE($3, intitule),
       updated_at = NOW()
     WHERE id = $1 AND deleted_at IS NULL
     RETURNING *`,
    [id, input.code ?? null, input.intitule ?? null]
  );
  if (res.rowCount === 0) throw new GraphQLError(`Cours ${id} introuvable`);
  return res.rows[0];
}

export async function supprimerCours(id: number) {
  const res = await pool.query(
    "UPDATE cours SET deleted_at = NOW() WHERE id = $1 AND deleted_at IS NULL",
    [id]
  );
  if (res.rowCount === 0) throw new GraphQLError(`Cours ${id} introuvable`);
  return true;
}