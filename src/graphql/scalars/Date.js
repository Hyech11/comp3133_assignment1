const { GraphQLScalarType, Kind } = require("graphql");

const DateScalar = new GraphQLScalarType({
    name: "Date",
    description: "ISO date scalar",
    serialize(value) {
        // DB -> client
        return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
    },
    parseValue(value) {
        // client variables -> server
        return new Date(value);
    },
    parseLiteral(ast) {
        // hardcoded in query -> server
        if (ast.kind === Kind.STRING) return new Date(ast.value);
        return null;
    },
});

module.exports = DateScalar;