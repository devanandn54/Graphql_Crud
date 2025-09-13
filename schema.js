const { gql } = require('graphql-tag')

const typeDefs = gql `
type Post {
id: ID!
title: String!
content: String!
author: String!
createdAt: String!
updatedAt: String!
}

input PostInput {
title: String!
content: String!
author: String!
}

type DeleteResponse {
success: Boolean!
message: String!
}

type Query {
posts: [Post!]!
post(id: ID!): Post
}

type Mutation {
createPost(input: PostInput!): Post!
updatePost(id: ID!, input: PostInput!): Post!
deletePost(id: ID!): DeleteResponse!
}
`;

module.exports = {typeDefs}