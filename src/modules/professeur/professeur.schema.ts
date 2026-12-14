export const professeurTypeDefs = `#graphql
  type Professeur {
    id: ID!
    matricule: String!
    nom: String!
    prenom: String!
    email: String
    telephone: String
  }

  # Données pour créer un prof (le matricule est généré par la base)
  input CreerProfesseurInput {
    nom: String!
    prenom: String!
    email: String
    telephone: String
  }

  # Pour modifier : tous les champs sont facultatifs
  input ModifierProfesseurInput {
    nom: String
    prenom: String
    email: String
    telephone: String
  }

  extend type Query {
    professeurs: [Professeur!]!
    professeur(id: ID!): Professeur
    professeurParMatricule(matricule: String!): Professeur
  }

  extend type Mutation {
    creerProfesseur(input: CreerProfesseurInput!): Professeur!
    modifierProfesseur(id: ID!, input: ModifierProfesseurInput!): Professeur!
    supprimerProfesseur(id: ID!): Boolean!
  }
`;