import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { pool } from "./db.js";
import { parametreTypeDefs } from "./modules/parametre/parametre.schema.js";
import { parametreResolvers } from "./modules/parametre/parametre.resolvers.js";
import { professeurTypeDefs } from "./modules/professeur/professeur.schema.js";
import { professeurResolvers } from "./modules/professeur/professeur.resolvers.js";

// Schéma de base : chaque module vient ensuite "étendre" Query et Mutation.
const baseTypeDefs = `#graphql
  type Query {
    ping: String!
  }
  type Mutation {
    _vide: Boolean
  }
`;

const baseResolvers = {
  Query: {
    ping: async () => {
      const res = await pool.query("SELECT NOW() AS maintenant");
      return "pong, la base répond : " + res.rows[0].maintenant;
    },
  },
};

const server = new ApolloServer({
  typeDefs: [baseTypeDefs, parametreTypeDefs, professeurTypeDefs],
  resolvers: [baseResolvers, parametreResolvers, professeurResolvers],
});

const { url } = await startStandaloneServer(server, {
  listen: { port: Number(process.env.PORT) || 4000 },
});
console.log("API prête : " + url);