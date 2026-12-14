import { GraphQLError } from "graphql";
import { pool } from "../../db.js";

// Liste des paramètres actifs (pas supprimés)
export async function listerParametres() {
  const res = await pool.query(
    "SELECT * FROM parametre WHERE deleted_at IS NULL ORDER BY cle"
  );
  return res.rows;
}

// Un paramètre par sa clé, ou null s'il n'existe pas
export async function trouverParametre(cle: string) {
  const res = await pool.query(
    "SELECT * FROM parametre WHERE cle = $1 AND deleted_at IS NULL",
    [cle]
  );
  return res.rows[0] ?? null;
}

// Valeur numérique d'un paramètre (servira au pointage et à la facturation)
export async function lireParametreNombre(cle: string): Promise<number> {
  const p = await trouverParametre(cle);
  if (!p) throw new GraphQLError(`Paramètre ${cle} introuvable`);
  return Number(p.valeur);
}

export async function creerParametre(cle: string, valeur: string, description?: string) {
  if (await trouverParametre(cle)) {
    throw new GraphQLError(`Le paramètre ${cle} existe déjà`);
  }
  const res = await pool.query(
    "INSERT INTO parametre (cle, valeur, description) VALUES ($1, $2, $3) RETURNING *",
    [cle, valeur, description ?? null]
  );
  return res.rows[0];
}

export async function modifierParametre(cle: string, valeur: string) {
  const res = await pool.query(
    `UPDATE parametre SET valeur = $2, updated_at = NOW()
     WHERE cle = $1 AND deleted_at IS NULL
     RETURNING *`,
    [cle, valeur]
  );
  if (res.rowCount === 0) throw new GraphQLError(`Paramètre ${cle} introuvable`);
  return res.rows[0];
}

// Suppression SOFT : on ne fait pas de DELETE, on remplit deleted_at.
export async function supprimerParametre(cle: string) {
  const res = await pool.query(
    "UPDATE parametre SET deleted_at = NOW() WHERE cle = $1 AND deleted_at IS NULL",
    [cle]
  );
  if (res.rowCount === 0) throw new GraphQLError(`Paramètre ${cle} introuvable`);
  return true;
}