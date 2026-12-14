import * as service from "./classe.service.js";
import type { ClasseInput } from "./classe.service.js";

export const classeResolvers = {
  Query: {
    classes: () => service.listerClasses(),
    classe: (_: unknown, args: { id: string }) => service.trouverClasse(Number(args.id)),
  },
  Mutation: {
    creerClasse: (_: unknown, args: { input: ClasseInput }) =>
      service.creerClasse(args.input),
    modifierClasse: (_: unknown, args: { id: string; input: ClasseInput }) =>
      service.modifierClasse(Number(args.id), args.input),
    supprimerClasse: (_: unknown, args: { id: string }) =>
      service.supprimerClasse(Number(args.id)),
  },
};