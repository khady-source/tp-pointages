export const parametreTypeDefs = `#graphql
  type Parametre {
    id: ID!
    cle: String!
    valeur: String!
    description: String
  }

  extend type Query {
    parametres: [Parametre!]!
    parametre(cle: String!): Parametre
  }

  extend type Mutation {
    creerParametre(cle: String!, valeur: String!, description: String): Parametre!
    modifierParametre(cle: String!, valeur: String!): Parametre!
    supprimerParametre(cle: String!): Boolean!
  }
`;
