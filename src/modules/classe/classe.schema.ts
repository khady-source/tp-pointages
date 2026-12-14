export const classeTypeDefs = `#graphql
  type Classe {
    id: ID!
    nom: String!
    niveau: String
  }

  input ClasseInput {
    nom: String
    niveau: String
  }

  extend type Query {
    classes: [Classe!]!
    classe(id: ID!): Classe
  }

  extend type Mutation {
    creerClasse(input: ClasseInput!): Classe!
    modifierClasse(id: ID!, input: ClasseInput!): Classe!
    supprimerClasse(id: ID!): Boolean!
  }
`;