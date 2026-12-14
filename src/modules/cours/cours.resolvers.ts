import * as service from "./cours.service.js";
import type { CoursInput } from "./cours.service.js";

export const coursResolvers = {
  Query: {
    listeCours: () => service.listerCours(),
    cours: (_: unknown, args: { id: string }) => service.trouverCours(Number(args.id)),
  },
  Mutation: {
    creerCours: (_: unknown, args: { input: CoursInput }) =>
      service.creerCours(args.input),
    modifierCours: (_: unknown, args: { id: string; input: CoursInput }) =>
      service.modifierCours(Number(args.id), args.input),
    supprimerCours: (_: unknown, args: { id: string }) =>
      service.supprimerCours(Number(args.id)),
  },
};