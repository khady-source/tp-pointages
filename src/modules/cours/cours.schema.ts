export const coursTypeDefs = `#graphql
  type Cours {
    id: ID!
    code: String!
    intitule: String!
  }

  input CoursInput {
    code: String
    intitule: String
  }

  extend type Query {
    listeCours: [Cours!]!
    cours(id: ID!): Cours
  }

  extend type Mutation {
    creerCours(input: CoursInput!): Cours!
    modifierCours(id: ID!, input: CoursInput!): Cours!
    supprimerCours(id: ID!): Boolean!
  }
`;