import * as service from "./parametre.service.js";

export const parametreResolvers = {
  Query: {
    parametres: () => service.listerParametres(),
    parametre: (_: unknown, args: { cle: string }) => service.trouverParametre(args.cle),
  },
  Mutation: {
    creerParametre: (_: unknown, args: { cle: string; valeur: string; description?: string }) =>
      service.creerParametre(args.cle, args.valeur, args.description),
    modifierParametre: (_: unknown, args: { cle: string; valeur: string }) =>
      service.modifierParametre(args.cle, args.valeur),
    supprimerParametre: (_: unknown, args: { cle: string }) =>
      service.supprimerParametre(args.cle),
  },
};