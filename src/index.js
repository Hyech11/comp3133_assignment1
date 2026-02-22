require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { ApolloServer } = require("apollo-server-express");

const connectDB = require("./db");
const typeDefs = require("./graphql/typeDefs");
const resolvers = require("./graphql/resolvers");

async function startServer() {
    await connectDB();

    const app = express();
    app.use(cors());
    app.use(express.json());

    const apollo = new ApolloServer({
        typeDefs,
        resolvers,
    });

    await apollo.start();
    apollo.applyMiddleware({ app, path: "/graphql" });

    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => {
        console.log(`GraphQL ready at http://localhost:${PORT}/graphql`);
    });
}

startServer().catch((err) => {
    console.error("Server failed to start:", err);
});