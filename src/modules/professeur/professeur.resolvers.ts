import * as service from "./professeur.service.js";
import type { ProfesseurInput } from "./professeur.service.js";

export const professeurResolvers = {
  Query: {
    professeurs: () => service.listerProfesseurs(),
    professeur: (_: unknown, args: { id: string }) =>
      service.trouverProfesseur(Number(args.id)),
    professeurParMatricule: (_: unknown, args: { matricule: string }) =>
      service.trouverProfesseurParMatricule(args.matricule),
  },
  Mutation: {
    creerProfesseur: (_: unknown, args: { input: ProfesseurInput }) =>
      service.creerProfesseur(args.input),
    modifierProfesseur: (_: unknown, args: { id: string; input: ProfesseurInput }) =>
      service.modifierProfesseur(Number(args.id), args.input),
    supprimerProfesseur: (_: unknown, args: { id: string }) =>
      service.supprimerProfesseur(Number(args.id)),
  },
};